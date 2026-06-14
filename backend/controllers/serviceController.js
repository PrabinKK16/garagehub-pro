import { ServiceRecord } from "../models/index.js";
import { asyncHandler, paginate } from "../utils/apiResponse.js";
import { notifyServiceAdded } from "../services/notificationService.js";
import Vehicle from "../models/Vehicle.js";

const checkOwnership = async (vehicleId, userId) => {
  const vehicle = await Vehicle.findOne({ _id: vehicleId, user: userId });
  if (!vehicle)
    throw Object.assign(new Error("Vehicle not found"), { statusCode: 404 });
  return vehicle;
};

export const getServiceRecords = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const { docs, pagination } = await paginate(
    ServiceRecord,
    { vehicle: req.params.vehicleId },
    {
      page: req.query.page || 1,
      limit: req.query.limit || 20,
      sort: { date: -1 },
    },
  );
  res.json({ success: true, records: docs, pagination });
});

export const createServiceRecord = asyncHandler(async (req, res) => {
  const vehicle = await checkOwnership(req.params.vehicleId, req.user._id);
  const record = await ServiceRecord.create({
    ...req.body,
    vehicle: req.params.vehicleId,
    user: req.user._id,
  });
  notifyServiceAdded(
    req.user._id,
    vehicle.displayName || `${vehicle.make} ${vehicle.model}`,
    record.serviceType,
    vehicle._id,
  ).catch(() => {});
  res
    .status(201)
    .json({ success: true, message: "Service record added", record });
});

export const updateServiceRecord = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const record = await ServiceRecord.findOneAndUpdate(
    { _id: req.params.id, vehicle: req.params.vehicleId },
    req.body,
    { new: true, runValidators: true },
  );
  if (!record)
    return res
      .status(404)
      .json({ success: false, message: "Record not found" });
  res.json({ success: true, message: "Record updated", record });
});

export const deleteServiceRecord = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const record = await ServiceRecord.findOneAndDelete({
    _id: req.params.id,
    vehicle: req.params.vehicleId,
  });
  if (!record)
    return res
      .status(404)
      .json({ success: false, message: "Record not found" });
  res.json({ success: true, message: "Record deleted" });
});
