const dotenv = require("dotenv");

dotenv.config({ quiet: true });

function getEnv(key, fallback = "") {
  return process.env[key] || fallback;
}

module.exports = {
  nodeEnv: getEnv("NODE_ENV", "development"),
  port: Number(getEnv("PORT", 5000)),
  mongoUri: getEnv("MONGO_URI", "mongodb://localhost:27017/session-booking"),
  jwtSecret: getEnv("JWT_SECRET", "dev-secret"),
  jwtExpiresIn: getEnv("JWT_EXPIRES_IN", "1d"),
  corsOrigin: getEnv("CORS_ORIGIN", "http://localhost:5173"),
  logLevel: getEnv("LOG_LEVEL", "info")
};
