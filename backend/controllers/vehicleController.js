import Vehicle from "../models/Vehicle.js";
import {
  ServiceRecord,
  FuelLog,
  Expense,
  Reminder,
  Insurance,
  VehicleDocument,
} from "../models/index.js";
import { cloudinary } from "../config/cloudinary.js";
import {
  asyncHandler,
  paginate,
  buildVehicleQuery,
  buildSort,
} from "../utils/apiResponse.js";
import { calculateHealthScore } from "../services/healthScoreService.js";

export const getVehicles = asyncHandler(async (req, res) => {
  const query = buildVehicleQuery(req.user._id, req.query);
  const sort = buildSort(req.query.sortBy, req.query.sortOrder);
  const { docs, pagination } = await paginate(Vehicle, query, {
    page: req.query.page || 1,
    limit: req.query.limit || 12,
    sort,
  });
  res.json({ success: true, vehicles: docs, pagination });
});

export const createVehicle = asyncHandler(async (req, res) => {
  const data = { ...req.body, user: req.user._id };
  if (req.file) {
    data.coverImage = req.file.path;
    data.coverImagePublicId = req.file.filename;
  }
  if (!data.name) data.name = `${data.make} ${data.model}`;
  const vehicle = await Vehicle.create(data);
  res
    .status(201)
    .json({ success: true, message: "Vehicle added to garage", vehicle });
});

export const getVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findOne({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!vehicle)
    return res
      .status(404)
      .json({ success: false, message: "Vehicle not found" });
  res.json({ success: true, vehicle });
});

export const updateVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findOne({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!vehicle)
    return res
      .status(404)
      .json({ success: false, message: "Vehicle not found" });
  if (req.file) {
    if (vehicle.coverImagePublicId)
      await cloudinary.uploader
        .destroy(vehicle.coverImagePublicId)
        .catch(() => {});
    req.body.coverImage = req.file.path;
    req.body.coverImagePublicId = req.file.filename;
  }
  const updated = await Vehicle.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  res.json({ success: true, message: "Vehicle updated", vehicle: updated });
});

export const deleteVehicle = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findOne({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!vehicle)
    return res
      .status(404)
      .json({ success: false, message: "Vehicle not found" });
  if (vehicle.coverImagePublicId)
    await cloudinary.uploader
      .destroy(vehicle.coverImagePublicId)
      .catch(() => {});
  await Promise.all([
    ServiceRecord.deleteMany({ vehicle: req.params.id }),
    FuelLog.deleteMany({ vehicle: req.params.id }),
    Expense.deleteMany({ vehicle: req.params.id }),
    Reminder.deleteMany({ vehicle: req.params.id }),
    Insurance.deleteMany({ vehicle: req.params.id }),
    VehicleDocument.deleteMany({ vehicle: req.params.id }),
    vehicle.deleteOne(),
  ]);
  res.json({ success: true, message: "Vehicle deleted from garage" });
});

export const toggleFavorite = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findOne({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!vehicle)
    return res
      .status(404)
      .json({ success: false, message: "Vehicle not found" });
  vehicle.isFavorite = !vehicle.isFavorite;
  await vehicle.save({ validateBeforeSave: false });
  res.json({ success: true, isFavorite: vehicle.isFavorite });
});

export const getHealthScore = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findOne({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!vehicle)
    return res
      .status(404)
      .json({ success: false, message: "Vehicle not found" });
  const health = await calculateHealthScore(req.params.id);
  vehicle.healthScore = health.score;
  vehicle.healthLastCalculated = new Date();
  await vehicle.save({ validateBeforeSave: false });
  res.json({ success: true, health });
});

export const getTimeline = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findOne({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!vehicle)
    return res
      .status(404)
      .json({ success: false, message: "Vehicle not found" });
  const [services, fuels, expenses] = await Promise.all([
    ServiceRecord.find({ vehicle: req.params.id }).sort({ date: -1 }).limit(20),
    FuelLog.find({ vehicle: req.params.id }).sort({ date: -1 }).limit(20),
    Expense.find({ vehicle: req.params.id }).sort({ date: -1 }).limit(20),
  ]);
  const timeline = [
    ...services.map((s) => ({ ...s.toObject(), eventType: "service" })),
    ...fuels.map((f) => ({ ...f.toObject(), eventType: "fuel" })),
    ...expenses.map((e) => ({ ...e.toObject(), eventType: "expense" })),
  ].sort(
    (a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt),
  );
  res.json({ success: true, timeline: timeline.slice(0, 30) });
});
