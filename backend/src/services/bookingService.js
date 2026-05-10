const Booking = require("../models/Booking");
const Expert = require("../models/Expert");
const ApiError = require("../utils/ApiError");

async function createBooking(payload, emitSlotUpdate) {
  try {
    const expert = await Expert.findOneAndUpdate(
      {
        _id: payload.expertId,
        availableSlots: {
          $elemMatch: {
            date: payload.date,
            time: payload.timeSlot,
            isBooked: false
          }
        }
      },
      {
        $set: {
          "availableSlots.$.isBooked": true
        }
      },
      { returnDocument: "after" }
    );

    if (!expert) {
      const existingExpert = await Expert.findById(payload.expertId).lean();
      if (!existingExpert) {
        throw new ApiError(404, "Expert not found");
      }
      const existingSlot = (existingExpert.availableSlots || []).find(
        (item) => item.date === payload.date && item.time === payload.timeSlot
      );
      if (!existingSlot) {
        throw new ApiError(400, "Selected slot does not exist");
      }
      throw new ApiError(409, "This slot is already booked");
    }

    const booking = await Booking.create({
      expertId: expert._id,
      expertName: expert.name,
      name: payload.name,
      email: payload.email.toLowerCase(),
      phone: payload.phone,
      date: payload.date,
      timeSlot: payload.timeSlot,
      notes: payload.notes || "",
      status: "Pending"
    });

    if (typeof emitSlotUpdate === "function") {
      emitSlotUpdate(expert._id.toString(), {
        expertId: expert._id.toString(),
        date: payload.date,
        timeSlot: payload.timeSlot
      });
    }

    return booking;
  } catch (error) {
    if (error?.code === 11000) {
      await Expert.updateOne(
        {
          _id: payload.expertId,
          "availableSlots.date": payload.date,
          "availableSlots.time": payload.timeSlot
        },
        {
          $set: { "availableSlots.$.isBooked": false }
        }
      );
      throw new ApiError(409, "Slot already booked");
    }

    throw error;
  }
}

async function getBookingsByEmail(email) {
  return Booking.find({ email: email.toLowerCase() }).sort({ createdAt: -1 }).lean();
}

async function updateBookingStatus(bookingId, status) {
  const booking = await Booking.findByIdAndUpdate(
    bookingId,
    { status },
    { returnDocument: "after" }
  ).lean();
  if (!booking) {
    throw new ApiError(404, "Booking not found");
  }
  return booking;
}

module.exports = {
  createBooking,
  getBookingsByEmail,
  updateBookingStatus
};
