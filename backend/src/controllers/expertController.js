const asyncHandler = require("../utils/asyncHandler");
const { listExperts, getExpertById } = require("../services/expertService");

const getExperts = asyncHandler(async (req, res) => {
  const result = await listExperts(req.query);
  res.status(200).json({
    success: true,
    ...result
  });
});

const getExpert = asyncHandler(async (req, res) => {
  const expert = await getExpertById(req.params.id);
  res.status(200).json({
    success: true,
    expert
  });
});

module.exports = {
  getExperts,
  getExpert
};
