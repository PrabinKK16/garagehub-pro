import { Router } from "express";
import { protect, adminOnly } from "../middleware/auth.js";
import {
  getStats,
  getUsers,
  getUserById,
  updateUserRole,
  deleteUser,
  getAdminReports,
} from "../controllers/adminController.js";
import { getAllReminders } from "../controllers/reminderController.js";

const router = Router();
router.use(protect, adminOnly);

router.get("/stats", getStats);
router.get("/users", getUsers);
router.get("/users/:id", getUserById);
router.patch("/users/:id/role", updateUserRole);
router.delete("/users/:id", deleteUser);
router.get("/reports", getAdminReports);
router.get("/reminders", getAllReminders);

export default router;
