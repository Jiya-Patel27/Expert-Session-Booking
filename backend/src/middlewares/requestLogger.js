const pinoHttp = require("pino-http");
const logger = require("../utils/logger");

module.exports = pinoHttp({
  logger,
  customSuccessMessage(req, res) {
    return `${req.method} ${req.url} -> ${res.statusCode}`;
  }
});
