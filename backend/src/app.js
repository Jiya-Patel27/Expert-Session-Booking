const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const { corsOrigin } = require("./config/env");
const requestLogger = require("./middlewares/requestLogger");
const { monitoringMiddleware } = require("./utils/monitoring");
const routes = require("./routes");
const { notFoundHandler, errorHandler } = require("./middlewares/errorHandler");

const app = express();

app.use(
  cors({
    origin: corsOrigin.split(",").map((origin) => origin.trim()),
    credentials: true,
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"]
  })
);
app.use(helmet());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(requestLogger);
app.use(monitoringMiddleware);

app.use("/api", routes);
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
