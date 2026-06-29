const { readJson, writeJson } = require("../utils/readWriteJson");
const { generateStudentId } = require("../utils/generateId");
const { ApiError } = require("../middleware/errorHandler");

const STUDENTS_FILE = "students.json";

/**
 * GET /api/students
 * Supports query params: search, department, status, year, sortBy, order, page, limit
 */
function getAllStudents(req, res, next) {
  try {
    let students = readJson(STUDENTS_FILE);

    const { search, department, status, year, sortBy, order, page, limit } = req.query;

    if (search) {
      const term = search.toLowerCase();
      students = students.filter((s) =>
        `${s.firstName} ${s.lastName} ${s.email} ${s.id} ${s.course}`
          .toLowerCase()
          .includes(term)
      );
    }

    if (department && department !== "All") {
      students = students.filter((s) => s.department === department);
    }

    if (status && status !== "All") {
      students = students.filter((s) => s.status === status);
    }

    if (year && year !== "All") {
      students = students.filter((s) => String(s.year) === String(year));
    }

    if (sortBy) {
      const dir = order === "desc" ? -1 : 1;
      students = [...students].sort((a, b) => {
        if (typeof a[sortBy] === "number") return (a[sortBy] - b[sortBy]) * dir;
        return String(a[sortBy]).localeCompare(String(b[sortBy])) * dir;
      });
    }

    const total = students.length;
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 8;
    const start = (pageNum - 1) * limitNum;
    const paginated = students.slice(start, start + limitNum);

    res.json({
      success: true,
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.max(1, Math.ceil(total / limitNum)),
      data: paginated,
    });
  } catch (err) {
    next(err);
  }
}

function getStudentById(req, res, next) {
  try {
    const students = readJson(STUDENTS_FILE);
    const student = students.find((s) => s.id === req.params.id);
    if (!student) {
      throw new ApiError(404, `No student found with id ${req.params.id}`);
    }
    res.json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
}

function createStudent(req, res, next) {
  try {
    const students = readJson(STUDENTS_FILE);
    const { firstName, lastName, email, course, department } = req.body;

    if (!firstName || !lastName || !email || !course || !department) {
      throw new ApiError(
        400,
        "firstName, lastName, email, course and department are required."
      );
    }

    const emailTaken = students.some(
      (s) => s.email.toLowerCase() === email.toLowerCase()
    );
    if (emailTaken) {
      throw new ApiError(409, "A student with this email already exists.");
    }

    const palette = ["#243B6B", "#1F8A70", "#D98E04", "#C23B3B", "#6B4FA0"];
    const newStudent = {
      id: generateStudentId(students),
      firstName,
      lastName,
      email,
      phone: req.body.phone || "",
      course,
      department,
      year: Number(req.body.year) || 1,
      gpa: Number(req.body.gpa) || 0,
      status: req.body.status || "Active",
      enrollmentDate: req.body.enrollmentDate || new Date().toISOString().slice(0, 10),
      address: req.body.address || "",
      avatarColor: palette[students.length % palette.length],
    };

    students.push(newStudent);
    writeJson(STUDENTS_FILE, students);

    res.status(201).json({ success: true, data: newStudent });
  } catch (err) {
    next(err);
  }
}

function updateStudent(req, res, next) {
  try {
    const students = readJson(STUDENTS_FILE);
    const index = students.findIndex((s) => s.id === req.params.id);
    if (index === -1) {
      throw new ApiError(404, `No student found with id ${req.params.id}`);
    }

    const updated = { ...students[index], ...req.body, id: students[index].id };
    students[index] = updated;
    writeJson(STUDENTS_FILE, students);

    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
}

function deleteStudent(req, res, next) {
  try {
    const students = readJson(STUDENTS_FILE);
    const index = students.findIndex((s) => s.id === req.params.id);
    if (index === -1) {
      throw new ApiError(404, `No student found with id ${req.params.id}`);
    }

    const [removed] = students.splice(index, 1);
    writeJson(STUDENTS_FILE, students);

    res.json({ success: true, data: removed });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};

