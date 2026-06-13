import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { getAllReminders } from "../controllers/reminderController.js";

const router = Router();
router.use(protect);
router.get("/", getAllReminders);

export default router;
