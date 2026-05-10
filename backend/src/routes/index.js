const express = require("express");
const path = require("path");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");
const authRoutes = require("./authRoutes");
const expertRoutes = require("./expertRoutes");
const bookingRoutes = require("./bookingRoutes");
const healthRoutes = require("./healthRoutes");

const swaggerDocument = YAML.load(path.join(__dirname, "../../docs/openapi.yaml"));
const router = express.Router();

router.use("/health", healthRoutes);
router.use("/auth", authRoutes);
router.use("/experts", expertRoutes);
router.use("/bookings", bookingRoutes);
router.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

module.exports = router;
