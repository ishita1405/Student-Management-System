
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { readJson, writeJson } = require("../utils/readWriteJson");
const { generateUserId } = require("../utils/generateId");
const { ApiError } = require("../middleware/errorHandler");

const USERS_FILE = "users.json";

function signToken(user) {
  return jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    process.env.JWT_SECRET || "dev_secret_key",
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
}

function publicUser(user) {
  const { password, ...rest } = user;
  return rest;
}

async function register(req, res, next) {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      throw new ApiError(400, "Name, email and password are all required.");
    }
    if (password.length < 6) {
      throw new ApiError(400, "Password must be at least 6 characters long.");
    }

    const users = readJson(USERS_FILE);
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      throw new ApiError(409, "An account with this email already exists.");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: generateUserId(),
      name,
      email,
      password: hashedPassword,
      role: role === "admin" ? "admin" : "staff",
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    writeJson(USERS_FILE, users);

    const token = signToken(newUser);
    res.status(201).json({ success: true, token, user: publicUser(newUser) });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new ApiError(400, "Email and password are required.");
    }

    const users = readJson(USERS_FILE);
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      throw new ApiError(401, "Invalid email or password.");
    }

    const matches = await bcrypt.compare(password, user.password);
    if (!matches) {
      throw new ApiError(401, "Invalid email or password.");
    }

    const token = signToken(user);
    res.json({ success: true, token, user: publicUser(user) });
  } catch (err) {
    next(err);
  }
}

async function getProfile(req, res, next) {
  try {
    const users = readJson(USERS_FILE);
    const user = users.find((u) => u.id === req.user.id);
    if (!user) {
      throw new ApiError(404, "User not found.");
    }
    res.json({ success: true, user: publicUser(user) });
  } catch (err) {
    next(err);
  }
}

async function updateProfile(req, res, next) {
  try {
    const users = readJson(USERS_FILE);
    const index = users.findIndex((u) => u.id === req.user.id);
    if (index === -1) {
      throw new ApiError(404, "User not found.");
    }

    const { name, email } = req.body;
    if (name) users[index].name = name;
    if (email) users[index].email = email;

    writeJson(USERS_FILE, users);
    res.json({ success: true, user: publicUser(users[index]) });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login, getProfile, updateProfile };

