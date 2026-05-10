const asyncHandler = require("../utils/asyncHandler");
const { getMetrics } = require("../utils/monitoring");

const startedAt = Date.now();

const getHealth = asyncHandler(async (_req, res) => {
  res.status(200).json({
    success: true,
    status: "ok",
    uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000),
    timestamp: new Date().toISOString()
  });
});

module.exports = {
  getHealth,
  getMetrics: asyncHandler(async (_req, res) => {
    res.status(200).json({
      success: true,
      metrics: getMetrics()
    });
  })
};
