import User from "../models/User.js";
import { cloudinary } from "../config/cloudinary.js";
import { asyncHandler } from "../utils/apiResponse.js";

export const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  res.json({ success: true, user });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const allowed = [
    "firstName",
    "lastName",
    "phone",
    "address",
    "garageLocation",
    "preferences",
  ];
  const updates = {};
  allowed.forEach((k) => {
    if (req.body[k] !== undefined) updates[k] = req.body[k];
  });
  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  });
  res.json({ success: true, message: "Profile updated", user });
});

export const uploadAvatar = asyncHandler(async (req, res) => {
  if (!req.file)
    return res
      .status(400)
      .json({ success: false, message: "No image uploaded" });
  const user = await User.findById(req.user._id);
  if (user.avatar) {
    const publicId = user.avatar.split("/").slice(-1)[0].split(".")[0];
    await cloudinary.uploader
      .destroy(`garagehub/avatars/${publicId}`)
      .catch(() => {});
  }
  user.avatar = req.file.path;
  await user.save({ validateBeforeSave: false });
  res.json({ success: true, message: "Avatar updated", avatar: req.file.path });
});

export const deleteAccount = asyncHandler(async (req, res) => {
  const { password } = req.body;
  const user = await User.findById(req.user._id).select("+password");
  if (!(await user.matchPassword(password)))
    return res
      .status(401)
      .json({ success: false, message: "Password is incorrect" });
  user.isActive = false;
  user.email = `deleted_${Date.now()}_${user.email}`;
  await user.save({ validateBeforeSave: false });
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");
  res.json({ success: true, message: "Account deleted" });
});
