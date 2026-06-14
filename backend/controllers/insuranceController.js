import { Insurance } from "../models/index.js";
import { asyncHandler } from "../utils/apiResponse.js";
import Vehicle from "../models/Vehicle.js";

const checkOwnership = async (vehicleId, userId) => {
  const v = await Vehicle.findOne({ _id: vehicleId, user: userId });
  if (!v)
    throw Object.assign(new Error("Vehicle not found"), { statusCode: 404 });
  return v;
};

export const getInsurance = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const policies = await Insurance.find({ vehicle: req.params.vehicleId }).sort(
    { expiryDate: 1 },
  );
  res.json({ success: true, policies });
});

export const createInsurance = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const policy = await Insurance.create({
    ...req.body,
    vehicle: req.params.vehicleId,
    user: req.user._id,
  });
  res
    .status(201)
    .json({ success: true, message: "Insurance policy added", policy });
});

export const updateInsurance = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const policy = await Insurance.findOneAndUpdate(
    { _id: req.params.id, vehicle: req.params.vehicleId },
    req.body,
    { new: true },
  );
  if (!policy)
    return res
      .status(404)
      .json({ success: false, message: "Policy not found" });
  res.json({ success: true, message: "Policy updated", policy });
});

export const deleteInsurance = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const policy = await Insurance.findOneAndDelete({
    _id: req.params.id,
    vehicle: req.params.vehicleId,
  });
  if (!policy)
    return res
      .status(404)
      .json({ success: false, message: "Policy not found" });
  res.json({ success: true, message: "Policy deleted" });
});
