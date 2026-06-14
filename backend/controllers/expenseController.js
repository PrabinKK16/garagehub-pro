import { Expense } from "../models/index.js";
import { asyncHandler, paginate } from "../utils/apiResponse.js";
import Vehicle from "../models/Vehicle.js";

const checkOwnership = async (vehicleId, userId) => {
  const v = await Vehicle.findOne({ _id: vehicleId, user: userId });
  if (!v)
    throw Object.assign(new Error("Vehicle not found"), { statusCode: 404 });
  return v;
};

export const getExpenses = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const query = { vehicle: req.params.vehicleId };
  if (req.query.category) query.category = req.query.category;
  const { docs, pagination } = await paginate(Expense, query, {
    page: req.query.page || 1,
    limit: req.query.limit || 50,
    sort: { date: -1 },
  });
  res.json({ success: true, expenses: docs, pagination });
});

export const createExpense = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const expense = await Expense.create({
    ...req.body,
    vehicle: req.params.vehicleId,
    user: req.user._id,
  });
  res.status(201).json({ success: true, message: "Expense logged", expense });
});

export const updateExpense = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const expense = await Expense.findOneAndUpdate(
    { _id: req.params.id, vehicle: req.params.vehicleId },
    req.body,
    { new: true },
  );
  if (!expense)
    return res
      .status(404)
      .json({ success: false, message: "Expense not found" });
  res.json({ success: true, message: "Expense updated", expense });
});

export const deleteExpense = asyncHandler(async (req, res) => {
  await checkOwnership(req.params.vehicleId, req.user._id);
  const expense = await Expense.findOneAndDelete({
    _id: req.params.id,
    vehicle: req.params.vehicleId,
  });
  if (!expense)
    return res
      .status(404)
      .json({ success: false, message: "Expense not found" });
  res.json({ success: true, message: "Expense deleted" });
});
