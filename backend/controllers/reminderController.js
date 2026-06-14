import { Reminder } from "../models/index.js";
import { asyncHandler, paginate } from "../utils/apiResponse.js";
import Vehicle from "../models/Vehicle.js";

const checkOwnership = async (vehicleId, userId) => {
  const v = await Vehicle.findOne({ _id: vehicleId, user: userId });
  if (!v)
    throw Object.assign(new Error("Vehicle not found"), { statusCode: 404 });
  return v;
};

export const getAllReminders = asyncHandler(async (req, res) => {
  const query = { user: req.user._id };
  if (req.query.status === "pending") query.isCompleted = false;
  if (req.query.status === "completed") query.isCompleted = true;
  const { docs, pagination } = await paginate(Reminder, query, {
    page: req.query.page || 1,
    limit: req.query.limit || 50,
    sort: { dueDate: 1 },
    populate: { path: "vehicle", select: "name make model year" },
  });
  res.json({ success: true, reminders: docs, pagination });
});

export const getReminders = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const query = { vehicle: req.params.vehicleId };
  if (req.query.status === "pending") query.isCompleted = false;
  const { docs, pagination } = await paginate(Reminder, query, {
    page: 1,
    limit: 50,
    sort: { dueDate: 1 },
  });
  res.json({ success: true, reminders: docs, pagination });
});

export const createReminder = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const reminder = await Reminder.create({
    ...req.body,
    vehicle: req.params.vehicleId,
    user: req.user._id,
  });
  res.status(201).json({ success: true, message: "Reminder set", reminder });
});

export const updateReminder = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const reminder = await Reminder.findOneAndUpdate(
    { _id: req.params.id, vehicle: req.params.vehicleId },
    req.body,
    { new: true },
  );
  if (!reminder)
    return res
      .status(404)
      .json({ success: false, message: "Reminder not found" });
  res.json({ success: true, message: "Reminder updated", reminder });
});

export const markComplete = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const reminder = await Reminder.findOneAndUpdate(
    { _id: req.params.id, vehicle: req.params.vehicleId },
    { isCompleted: true, completedAt: new Date() },
    { new: true },
  );
  if (!reminder)
    return res
      .status(404)
      .json({ success: false, message: "Reminder not found" });
  res.json({ success: true, message: "Marked as complete", reminder });
});

export const deleteReminder = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const reminder = await Reminder.findOneAndDelete({
    _id: req.params.id,
    vehicle: req.params.vehicleId,
  });
  if (!reminder)
    return res
      .status(404)
      .json({ success: false, message: "Reminder not found" });
  res.json({ success: true, message: "Reminder deleted" });
});
