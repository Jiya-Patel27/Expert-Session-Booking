const Joi = require("joi");

const objectId = Joi.string().length(24).hex();

const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(128).required(),
  role: Joi.string().valid("user", "admin").optional()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const getExpertsQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(50).default(10),
  search: Joi.string().allow("").default(""),
  category: Joi.string().allow("").default("")
});

const expertIdParamSchema = Joi.object({
  id: objectId.required()
});

const createBookingSchema = Joi.object({
  expertId: objectId.required(),
  name: Joi.string().trim().min(2).max(120).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().trim().min(7).max(20).required(),
  date: Joi.string().required(),
  timeSlot: Joi.string().required(),
  notes: Joi.string().allow("").max(500).default("")
});

const getBookingsQuerySchema = Joi.object({
  email: Joi.string().email().required()
});

const bookingIdParamSchema = Joi.object({
  id: objectId.required()
});

const updateBookingStatusSchema = Joi.object({
  status: Joi.string().valid("Pending", "Confirmed", "Completed").required()
});

module.exports = {
  registerSchema,
  loginSchema,
  getExpertsQuerySchema,
  expertIdParamSchema,
  createBookingSchema,
  getBookingsQuerySchema,
  bookingIdParamSchema,
  updateBookingStatusSchema
};
