const mongoose = require("mongoose");
const { connectDatabase } = require("../../src/config/database");
const User = require("../../src/models/User");
const Expert = require("../../src/models/Expert");

async function initDb() {
  if (mongoose.connection.readyState !== 1) {
    await connectDatabase(process.env.MONGO_URI);
  }
}

async function createAdmin() {
  const passwordHash = await User.hashPassword("Admin@1234");
  return User.create({
    name: "Admin",
    email: "admin@test.com",
    passwordHash,
    role: "admin"
  });
}

async function createExpert() {
  return Expert.create({
    name: "Expert One",
    category: "Career",
    experience: 7,
    rating: 4.5,
    bio: "Career guide",
    availableSlots: [
      { date: "2026-05-20", time: "10:00 AM", isBooked: false },
      { date: "2026-05-20", time: "11:00 AM", isBooked: false }
    ]
  });
}

module.exports = {
  initDb,
  createAdmin,
  createExpert
};
