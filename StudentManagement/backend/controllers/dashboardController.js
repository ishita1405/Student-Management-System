const { readJson } = require("../utils/readWriteJson");

const STUDENTS_FILE = "students.json";

/**
 * GET /api/dashboard/stats
 * Returns aggregate numbers used by the dashboard cards and charts.
 */
function getStats(req, res, next) {
  try {
    const students = readJson(STUDENTS_FILE);

    const totalStudents = students.length;
    const activeStudents = students.filter((s) => s.status === "Active").length;
    const onLeave = students.filter((s) => s.status === "On Leave").length;
    const graduated = students.filter((s) => s.status === "Graduated").length;

    const avgGpa =
      totalStudents === 0
        ? 0
        : Number(
            (students.reduce((sum, s) => sum + (Number(s.gpa) || 0), 0) / totalStudents).toFixed(2)
          );

    const byDepartment = students.reduce((acc, s) => {
      acc[s.department] = (acc[s.department] || 0) + 1;
      return acc;
    }, {});

    const byYear = students.reduce((acc, s) => {
      const key = `Year ${s.year}`;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

    const recent = [...students]
      .sort((a, b) => new Date(b.enrollmentDate) - new Date(a.enrollmentDate))
      .slice(0, 5);

    res.json({
      success: true,
      data: {
        totalStudents,
        activeStudents,
        onLeave,
        graduated,
        avgGpa,
        byDepartment,
        byYear,
        recent,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { getStats };
