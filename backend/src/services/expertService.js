const Expert = require("../models/Expert");
const ApiError = require("../utils/ApiError");

function groupSlotsByDate(availableSlots = []) {
  const grouped = availableSlots.reduce((accumulator, slot) => {
    if (!accumulator[slot.date]) {
      accumulator[slot.date] = [];
    }
    accumulator[slot.date].push({
      time: slot.time,
      isBooked: slot.isBooked
    });
    return accumulator;
  }, {});

  return Object.entries(grouped)
    .map(([date, slots]) => ({ date, slots }))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

async function listExperts({ page, limit, search, category }) {
  const filter = {};

  if (search) {
    filter.name = { $regex: search, $options: "i" };
  }

  if (category) {
    filter.category = { $regex: `^${category}$`, $options: "i" };
  }

  const skip = (page - 1) * limit;
  const [experts, totalItems] = await Promise.all([
    Expert.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Expert.countDocuments(filter)
  ]);

  return {
    experts,
    pagination: {
      page,
      limit,
      totalItems,
      totalPages: Math.max(1, Math.ceil(totalItems / limit))
    }
  };
}

async function getExpertById(expertId) {
  const expert = await Expert.findById(expertId).lean();
  if (!expert) {
    throw new ApiError(404, "Expert not found");
  }

  return {
    ...expert,
    availableSlots: groupSlotsByDate(expert.availableSlots || [])
  };
}

module.exports = {
  listExperts,
  getExpertById
};
