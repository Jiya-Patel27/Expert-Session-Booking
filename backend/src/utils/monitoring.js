const metrics = {
  totalRequests: 0,
  statusCounts: {}
};

function monitoringMiddleware(req, res, next) {
  metrics.totalRequests += 1;

  res.on("finish", () => {
    const statusCode = String(res.statusCode);
    metrics.statusCounts[statusCode] = (metrics.statusCounts[statusCode] || 0) + 1;
  });

  next();
}

function getMetrics() {
  return {
    totalRequests: metrics.totalRequests,
    statusCounts: metrics.statusCounts,
    timestamp: new Date().toISOString()
  };
}

module.exports = {
  monitoringMiddleware,
  getMetrics
};
