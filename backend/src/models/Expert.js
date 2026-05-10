const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema(
  {
    date: { type: String, required: true },
    time: { type: String, required: true },
    isBooked: { type: Boolean, default: false }
  },
  { _id: false }
);

const expertSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    experience: { type: Number, required: true, min: 0 },
    rating: { type: Number, required: true, min: 0, max: 5 },
    bio: { type: String, default: "" },
    availableSlots: { type: [slotSchema], default: [] }
  },
  { timestamps: true }
);

expertSchema.index({ name: "text", category: "text" });

module.exports = mongoose.model("Expert", expertSchema);
