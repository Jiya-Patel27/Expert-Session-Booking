const express = require("express");
const { register, login, me } = require("../controllers/authController");
const validateRequest = require("../middlewares/validateRequest");
const { requireAuth } = require("../middlewares/auth");
const { registerSchema, loginSchema } = require("../utils/validators");

const router = express.Router();

router.post("/register", validateRequest(registerSchema), register);
router.post("/login", validateRequest(loginSchema), login);
router.get("/me", requireAuth, me);

module.exports = router;
