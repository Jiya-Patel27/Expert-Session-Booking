const express = require("express");
const { create, listByEmail, updateStatus } = require("../controllers/bookingController");
const validateRequest = require("../middlewares/validateRequest");
const { requireAuth, requireRole } = require("../middlewares/auth");
const {
  createBookingSchema,
  getBookingsQuerySchema,
  bookingIdParamSchema,
  updateBookingStatusSchema
} = require("../utils/validators");

const router = express.Router();

router.post("/", validateRequest(createBookingSchema), create);
router.get("/", validateRequest(getBookingsQuerySchema, "query"), listByEmail);
router.patch(
  "/:id/status",
  requireAuth,
  requireRole("admin"),
  validateRequest(bookingIdParamSchema, "params"),
  validateRequest(updateBookingStatusSchema),
  updateStatus
);

module.exports = router;
