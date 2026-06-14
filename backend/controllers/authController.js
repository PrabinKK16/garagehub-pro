import crypto from "crypto";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import {
  sendTokens,
  generateAccessToken,
  generateResetToken,
} from "../utils/generateToken.js";
import {
  sendPasswordResetEmail,
  sendWelcomeEmail,
} from "../services/emailService.js";
import { asyncHandler } from "../utils/apiResponse.js";

export const register = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password } = req.body;
  if (!firstName || !lastName || !email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required" });
  }
  const existing = await User.findOne({ email });
  if (existing)
    return res
      .status(400)
      .json({ success: false, message: "Email already registered" });
  const user = await User.create({ firstName, lastName, email, password });
  sendWelcomeEmail(email, firstName).catch(console.error);
  sendTokens(res, user, 201, "Account created successfully");
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res
      .status(400)
      .json({ success: false, message: "Email and password are required" });
  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.matchPassword(password))) {
    return res
      .status(401)
      .json({ success: false, message: "Invalid email or password" });
  }
  if (!user.isActive)
    return res
      .status(401)
      .json({ success: false, message: "Account is deactivated." });
  user.lastLogin = new Date();
  await user.save({ validateBeforeSave: false });
  sendTokens(res, user, 200, "Login successful");
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");
  res.json({ success: true, message: "Logged out successfully" });
});

export const refreshToken = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken || req.body?.refreshToken;
  if (!token)
    return res
      .status(401)
      .json({ success: false, message: "No refresh token" });
  const decoded = jwt.verify(
    token,
    process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET,
  );
  const user = await User.findById(decoded.id);
  if (!user || !user.isActive)
    return res.status(401).json({ success: false, message: "Invalid token" });
  const accessToken = generateAccessToken(user._id);
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.json({ success: true, token: accessToken, user });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  if (!email)
    return res
      .status(400)
      .json({ success: false, message: "Email is required" });
  const user = await User.findOne({ email });
  if (!user)
    return res.json({
      success: true,
      message: "If that email exists, a reset link has been sent.",
    });
  const { token, hashed } = generateResetToken();
  user.passwordResetToken = hashed;
  user.passwordResetExpires = Date.now() + 10 * 60 * 1000;
  await user.save({ validateBeforeSave: false });
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${token}`;
  await sendPasswordResetEmail(user.email, user.firstName, resetUrl);
  res.json({
    success: true,
    message: "Password reset link sent to your email.",
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const hashed = crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex");
  const user = await User.findOne({
    passwordResetToken: hashed,
    passwordResetExpires: { $gt: Date.now() },
  });
  if (!user)
    return res
      .status(400)
      .json({ success: false, message: "Invalid or expired reset token" });
  user.password = req.body.password;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();
  sendTokens(res, user, 200, "Password reset successful");
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword)
    return res
      .status(400)
      .json({ success: false, message: "Both passwords are required" });
  const user = await User.findById(req.user._id).select("+password");
  if (!(await user.matchPassword(currentPassword)))
    return res
      .status(401)
      .json({ success: false, message: "Current password is incorrect" });
  if (newPassword.length < 8)
    return res
      .status(400)
      .json({
        success: false,
        message: "New password must be at least 8 characters",
      });
  user.password = newPassword;
  await user.save();
  res.json({ success: true, message: "Password changed successfully" });
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user });
});
