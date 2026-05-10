const asyncHandler = require("../utils/asyncHandler");
const { registerUser, loginUser } = require("../services/authService");

const register = asyncHandler(async (req, res) => {
  const data = await registerUser(req.body);
  res.status(201).json({
    success: true,
    message: "User registered successfully",
    ...data
  });
});

const login = asyncHandler(async (req, res) => {
  const data = await loginUser(req.body);
  res.status(200).json({
    success: true,
    message: "Login successful",
    ...data
  });
});

const me = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user
  });
});

module.exports = {
  register,
  login,
  me
};
