import { FuelLog } from "../models/index.js";
import { asyncHandler, paginate } from "../utils/apiResponse.js";
import Vehicle from "../models/Vehicle.js";

const checkOwnership = async (vehicleId, userId) => {
  const v = await Vehicle.findOne({ _id: vehicleId, user: userId });
  if (!v)
    throw Object.assign(new Error("Vehicle not found"), { statusCode: 404 });
  return v;
};

const calcEfficiency = async (vehicleId, currentOdometer, quantity) => {
  const prevLog = await FuelLog.findOne({
    vehicle: vehicleId,
    isFull: true,
  }).sort({ date: -1 });
  if (prevLog?.odometer && currentOdometer && quantity > 0) {
    const distance = currentOdometer - prevLog.odometer;
    if (distance > 0) return parseFloat((distance / quantity).toFixed(2));
  }
  return null;
};

export const getFuelLogs = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const { docs, pagination } = await paginate(
    FuelLog,
    { vehicle: req.params.vehicleId },
    {
      page: req.query.page || 1,
      limit: req.query.limit || 50,
      sort: { date: -1 },
    },
  );
  res.json({ success: true, logs: docs, pagination });
});

export const getFuelAnalytics = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const logs = await FuelLog.find({ vehicle: req.params.vehicleId }).sort({
    date: 1,
  });
  const totalCost = logs.reduce((s, l) => s + (l.cost || 0), 0);
  const totalLiters = logs.reduce((s, l) => s + (l.quantity || 0), 0);
  const avgEfficiency = logs
    .filter((l) => l.efficiency)
    .reduce((s, l, _, a) => s + l.efficiency / a.length, 0);
  res.json({
    success: true,
    analytics: {
      totalCost,
      totalLiters,
      avgEfficiency: parseFloat(avgEfficiency.toFixed(2)),
      count: logs.length,
    },
  });
});

export const createFuelLog = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const efficiency = await calcEfficiency(
    req.params.vehicleId,
    req.body.odometer,
    req.body.quantity,
  );
  const log = await FuelLog.create({
    ...req.body,
    vehicle: req.params.vehicleId,
    user: req.user._id,
    efficiency,
  });
  res.status(201).json({ success: true, message: "Fuel log added", log });
});

export const updateFuelLog = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const log = await FuelLog.findOneAndUpdate(
    { _id: req.params.id, vehicle: req.params.vehicleId },
    req.body,
    { new: true },
  );
  if (!log)
    return res.status(404).json({ success: false, message: "Log not found" });
  res.json({ success: true, message: "Fuel log updated", log });
});

export const deleteFuelLog = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const log = await FuelLog.findOneAndDelete({
    _id: req.params.id,
    vehicle: req.params.vehicleId,
  });
  if (!log)
    return res.status(404).json({ success: false, message: "Log not found" });
  res.json({ success: true, message: "Fuel log deleted" });
});
