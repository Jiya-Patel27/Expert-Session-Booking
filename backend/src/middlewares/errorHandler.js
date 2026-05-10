const ApiError = require("../utils/ApiError");
const logger = require("../utils/logger");

function notFoundHandler(req, _res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

function errorHandler(error, _req, res, _next) {
  const statusCode = error.statusCode || 500;
  const message = error.message || "Internal server error";

  if (statusCode >= 500) {
    logger.error({ err: error }, "Unhandled server error");
  }

  res.status(statusCode).json({
    success: false,
    message,
    details: error.details || null
  });
}

module.exports = {
  notFoundHandler,
  errorHandler
};
