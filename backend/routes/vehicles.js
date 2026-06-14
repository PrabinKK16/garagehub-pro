import { Router } from "express";
import { protect } from "../middleware/auth.js";
import {
  uploadVehicleImage,
  uploadDocument as uploadDoc,
} from "../config/cloudinary.js";
import { uploadLimiter } from "../middleware/rateLimiter.js";

import {
  getVehicles,
  createVehicle,
  getVehicle,
  updateVehicle,
  deleteVehicle,
  toggleFavorite,
  getHealthScore,
  getTimeline,
} from "../controllers/vehicleController.js";
import {
  getServiceRecords,
  createServiceRecord,
  updateServiceRecord,
  deleteServiceRecord,
} from "../controllers/serviceController.js";
import {
  getFuelLogs,
  getFuelAnalytics,
  createFuelLog,
  updateFuelLog,
  deleteFuelLog,
} from "../controllers/fuelController.js";
import {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from "../controllers/expenseController.js";
import {
  getReminders,
  createReminder,
  updateReminder,
  markComplete,
  deleteReminder,
} from "../controllers/reminderController.js";
import {
  getInsurance,
  createInsurance,
  updateInsurance,
  deleteInsurance,
} from "../controllers/insuranceController.js";
import {
  getDocuments,
  uploadDocument,
  deleteDocument,
} from "../controllers/documentController.js";

const router = Router();
router.use(protect);

router.get("/", getVehicles);
router.post(
  "/",
  uploadLimiter,
  uploadVehicleImage.single("coverImage"),
  createVehicle,
);
router.get("/:id", getVehicle);
router.put(
  "/:id",
  uploadLimiter,
  uploadVehicleImage.single("coverImage"),
  updateVehicle,
);
router.delete("/:id", deleteVehicle);
router.patch("/:id/favorite", toggleFavorite);
router.get("/:id/health", getHealthScore);
router.get("/:id/timeline", getTimeline);

router.get("/:vehicleId/services", getServiceRecords);
router.post("/:vehicleId/services", createServiceRecord);
router.put("/:vehicleId/services/:id", updateServiceRecord);
router.delete("/:vehicleId/services/:id", deleteServiceRecord);

router.get("/:vehicleId/fuel", getFuelLogs);
router.get("/:vehicleId/fuel/analytics", getFuelAnalytics);
router.post("/:vehicleId/fuel", createFuelLog);
router.put("/:vehicleId/fuel/:id", updateFuelLog);
router.delete("/:vehicleId/fuel/:id", deleteFuelLog);

router.get("/:vehicleId/expenses", getExpenses);
router.post("/:vehicleId/expenses", createExpense);
router.put("/:vehicleId/expenses/:id", updateExpense);
router.delete("/:vehicleId/expenses/:id", deleteExpense);

router.get("/:vehicleId/reminders", getReminders);
router.post("/:vehicleId/reminders", createReminder);
router.put("/:vehicleId/reminders/:id", updateReminder);
router.patch("/:vehicleId/reminders/:id/complete", markComplete);
router.delete("/:vehicleId/reminders/:id", deleteReminder);

router.get("/:vehicleId/insurance", getInsurance);
router.post("/:vehicleId/insurance", createInsurance);
router.put("/:vehicleId/insurance/:id", updateInsurance);
router.delete("/:vehicleId/insurance/:id", deleteInsurance);

router.get("/:vehicleId/documents", getDocuments);
router.post(
  "/:vehicleId/documents",
  uploadLimiter,
  uploadDoc.single("file"),
  uploadDocument,
);
router.delete("/:vehicleId/documents/:docId", deleteDocument);

export default router;
