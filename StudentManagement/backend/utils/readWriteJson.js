
const fs = require("fs");
const path = require("path");

/**
 * Small helper around fs to read/write the JSON files we use
 * as a lightweight "database" for this project.
 */

const dataDir = path.join(__dirname, "..", "data");

function resolvePath(fileName) {
  return path.join(dataDir, fileName);
}

function readJson(fileName) {
  const filePath = resolvePath(fileName);

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]", "utf-8");
  }

  const raw = fs.readFileSync(filePath, "utf-8");

  try {
    return raw.trim() === "" ? [] : JSON.parse(raw);
  } catch (err) {
    console.error(`Failed to parse ${fileName}:`, err.message);
    return [];
  }
}

function writeJson(fileName, data) {
  const filePath = resolvePath(fileName);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
  return data;
}

module.exports = { readJson, writeJson };
