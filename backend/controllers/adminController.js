import User from "../models/User.js";
import Vehicle from "../models/Vehicle.js";
import { ServiceRecord, FuelLog } from "../models/index.js";
import { asyncHandler, paginate } from "../utils/apiResponse.js";

export const getStats = asyncHandler(async (req, res) => {
  const [users, vehicles, activeToday] = await Promise.all([
    User.countDocuments({ isActive: true }),
    Vehicle.countDocuments({ isActive: true }),
    User.countDocuments({
      lastLogin: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    }),
  ]);
  const recentUsers = await User.find({ isActive: true })
    .sort({ createdAt: -1 })
    .limit(5)
    .select("firstName lastName email role createdAt");
  res.json({
    success: true,
    stats: { users, vehicles, revenue: users * 15, activeToday },
    recentUsers,
  });
});

export const getUsers = asyncHandler(async (req, res) => {
  const query = { isActive: true };
  if (req.query.search) {
    const regex = new RegExp(req.query.search, "i");
    query.$or = [{ firstName: regex }, { lastName: regex }, { email: regex }];
  }
  if (req.query.role) query.role = req.query.role;
  const { docs, pagination } = await paginate(User, query, {
    page: req.query.page || 1,
    limit: req.query.limit || 20,
    sort: { createdAt: -1 },
    select: "-password -refreshToken",
  });
  const usersWithCount = await Promise.all(
    docs.map(async (user) => {
      const vehicleCount = await Vehicle.countDocuments({ user: user._id });
      return { ...user.toJSON(), vehicleCount };
    }),
  );
  res.json({
    success: true,
    users: usersWithCount,
    total: pagination.total,
    totalPages: pagination.totalPages,
    pagination,
  });
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select(
    "-password -refreshToken",
  );
  if (!user)
    return res.status(404).json({ success: false, message: "User not found" });
  const vehicles = await Vehicle.find({ user: user._id, isActive: true });
  res.json({ success: true, user, vehicles });
});

export const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  if (!["user", "admin"].includes(role))
    return res.status(400).json({ success: false, message: "Invalid role" });
  if (req.params.id === req.user._id.toString())
    return res
      .status(400)
      .json({ success: false, message: "Cannot change own role" });
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true },
  ).select("-password");
  if (!user)
    return res.status(404).json({ success: false, message: "User not found" });
  res.json({ success: true, message: "Role updated", user });
});

export const deleteUser = asyncHandler(async (req, res) => {
  if (req.params.id === req.user._id.toString())
    return res
      .status(400)
      .json({ success: false, message: "Cannot delete own account" });
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isActive: false },
    { new: true },
  );
  if (!user)
    return res.status(404).json({ success: false, message: "User not found" });
  res.json({ success: true, message: "User deactivated" });
});

export const getAdminReports = asyncHandler(async (req, res) => {
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const [newUsers, newVehicles, totalServices, totalFuelLogs] =
    await Promise.all([
      User.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
      Vehicle.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
      ServiceRecord.countDocuments(),
      FuelLog.countDocuments(),
    ]);
  const fuelDist = await Vehicle.aggregate([
    { $match: { isActive: true } },
    { $group: { _id: "$fuelType", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ]);
  res.json({
    success: true,
    report: {
      newUsers,
      newVehicles,
      totalServices,
      totalFuelLogs,
      fuelDistribution: fuelDist,
    },
  });
});
