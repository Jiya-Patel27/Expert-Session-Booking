const asyncHandler = require("../utils/asyncHandler");
const {
  createBooking,
  getBookingsByEmail,
  updateBookingStatus
} = require("../services/bookingService");
const { emitSlotUpdate } = require("../sockets");

const create = asyncHandler(async (req, res) => {
  const booking = await createBooking(req.body, emitSlotUpdate);
  res.status(201).json({
    success: true,
    message: "Booking created successfully",
    booking
  });
});

const listByEmail = asyncHandler(async (req, res) => {
  const bookings = await getBookingsByEmail(req.query.email);
  res.status(200).json({
    success: true,
    bookings
  });
});

const updateStatus = asyncHandler(async (req, res) => {
  const booking = await updateBookingStatus(req.params.id, req.body.status);
  res.status(200).json({
    success: true,
    message: "Booking status updated",
    booking
  });
});

module.exports = {
  create,
  listByEmail,
  updateStatus
};
