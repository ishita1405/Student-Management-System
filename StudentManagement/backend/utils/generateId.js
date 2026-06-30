const { v4: uuidv4 } = require("uuid");

/**
 * Generates a human-friendly, registry-style student ID like
 * STU-2026-0009. Falls back to a uuid fragment if no list is given.
 */
function generateStudentId(existingStudents = []) {
  const year = new Date().getFullYear();
  const prefix = `STU-${year}-`;

  const numbers = existingStudents
    .map((s) => s.id)
    .filter((id) => typeof id === "string" && id.startsWith(prefix))
    .map((id) => parseInt(id.replace(prefix, ""), 10))
    .filter((n) => !Number.isNaN(n));

  const next = numbers.length ? Math.max(...numbers) + 1 : 1;
  return `${prefix}${String(next).padStart(4, "0")}`;
}

function generateUserId() {
  return `USR-${uuidv4().split("-")[0]}`;
}

module.exports = { generateStudentId, generateUserId };
