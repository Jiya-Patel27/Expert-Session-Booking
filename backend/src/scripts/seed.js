const { connectDatabase, disconnectDatabase } = require("../config/database");
const { mongoUri } = require("../config/env");
const Expert = require("../models/Expert");
const User = require("../models/User");
const logger = require("../utils/logger");

const expertSeed = [
  {
    name: "Dr. Jane Carter",
    category: "Career",
    experience: 8,
    rating: 4.8,
    bio: "Career strategy and leadership mentoring specialist.",
    availableSlots: [
      { date: "2026-05-15", time: "10:00 AM", isBooked: false },
      { date: "2026-05-15", time: "02:00 PM", isBooked: false },
      { date: "2026-05-16", time: "11:00 AM", isBooked: false }
    ]
  },
  {
    name: "Arjun Mehta",
    category: "Fitness",
    experience: 6,
    rating: 4.7,
    bio: "Nutrition planning and training consultation expert.",
    availableSlots: [
      { date: "2026-05-15", time: "09:00 AM", isBooked: false },
      { date: "2026-05-16", time: "04:00 PM", isBooked: false }
    ]
  },
  {
  name: "Sophia Reynolds",
  category: "Mental Health",
  experience: 10,
  rating: 4.9,
  bio: "Licensed therapist focused on stress management and emotional wellness.",
  availableSlots: [
    { date: "2026-05-17", time: "09:30 AM", isBooked: false },
    { date: "2026-05-17", time: "01:00 PM", isBooked: false },
    { date: "2026-05-18", time: "03:30 PM", isBooked: false }
  ]
},
{
  name: "Rahul Verma",
  category: "Finance",
  experience: 7,
  rating: 4.6,
  bio: "Personal finance advisor specializing in investment and tax planning.",
  availableSlots: [
    { date: "2026-05-16", time: "11:00 AM", isBooked: false },
    { date: "2026-05-17", time: "05:00 PM", isBooked: false }
  ]
},
{
  name: "Emily Watson",
  category: "Education",
  experience: 5,
  rating: 4.5,
  bio: "Academic mentor helping students improve study habits and exam preparation.",
  availableSlots: [
    { date: "2026-05-18", time: "10:00 AM", isBooked: false },
    { date: "2026-05-18", time: "02:30 PM", isBooked: false },
    { date: "2026-05-19", time: "12:00 PM", isBooked: false }
  ]
},
{
  name: "Kabir Singh",
  category: "Business",
  experience: 12,
  rating: 4.9,
  bio: "Startup consultant with expertise in scaling and market strategy.",
  availableSlots: [
    { date: "2026-05-17", time: "08:00 AM", isBooked: false },
    { date: "2026-05-19", time: "06:00 PM", isBooked: false }
  ]
},
{
  name: "Natalie Brooks",
  category: "Wellness",
  experience: 4,
  rating: 4.4,
  bio: "Holistic wellness coach focusing on mindfulness and healthy living.",
  availableSlots: [
    { date: "2026-05-16", time: "07:30 AM", isBooked: false },
    { date: "2026-05-17", time: "03:00 PM", isBooked: false }
  ]
},
{
  name: "Vikram Rao",
  category: "Technology",
  experience: 9,
  rating: 4.8,
  bio: "Software architect and tech mentor for developers and IT professionals.",
  availableSlots: [
    { date: "2026-05-18", time: "11:30 AM", isBooked: false },
    { date: "2026-05-19", time: "04:30 PM", isBooked: false },
    { date: "2026-05-20", time: "01:00 PM", isBooked: false }
  ]
},
{
  name: "Olivia Bennett",
  category: "Relationships",
  experience: 6,
  rating: 4.7,
  bio: "Relationship coach helping couples improve communication and trust.",
  availableSlots: [
    { date: "2026-05-17", time: "10:30 AM", isBooked: false },
    { date: "2026-05-18", time: "05:30 PM", isBooked: false }
  ]
},
{
  name: "Daniel Kim",
  category: "Marketing",
  experience: 11,
  rating: 4.9,
  bio: "Digital marketing strategist specializing in branding and growth campaigns.",
  availableSlots: [
    { date: "2026-05-19", time: "09:00 AM", isBooked: false },
    { date: "2026-05-19", time: "01:30 PM", isBooked: false }
  ]
}
];

async function seed() {
  await connectDatabase(mongoUri);

  await Expert.deleteMany({});
  await User.deleteMany({});
  await Expert.insertMany(expertSeed);

  const adminPassword = await User.hashPassword("Admin@1234");
  await User.create({
    name: "System Admin",
    email: "admin@example.com",
    passwordHash: adminPassword,
    role: "admin"
  });

  logger.info("Seed complete: experts + admin user");
  await disconnectDatabase();
}

seed().catch(async (error) => {
  logger.error({ err: error }, "Seed failed");
  await disconnectDatabase();
  process.exit(1);
});
