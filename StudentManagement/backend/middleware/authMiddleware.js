const jwt = require("jsonwebtoken");
const { ApiError } = require("./errorHandler");

/**
 * Verifies the Bearer token sent in the Authorization header and
 * attaches the decoded payload to req.user.
 */
function authMiddleware(req, res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    return next(new ApiError(401, "Authentication required. Please log in."));
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "dev_secret_key");
    req.user = payload;
    next();
  } catch (err) {
    next(new ApiError(401, "Your session has expired. Please log in again."));
  }
}

module.exports = authMiddleware;

