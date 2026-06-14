import { Router } from "express";
import { protect } from "../middleware/auth.js";
import {
  getNotifications,
  markRead,
  markAllRead,
  deleteNotification,
  clearAll,
} from "../controllers/notificationController.js";

const router = Router();
router.use(protect);

router.get("/", getNotifications);
router.patch("/read-all", markAllRead);
router.patch("/:id/read", markRead);
router.delete("/clear-all", clearAll);
router.delete("/:id", deleteNotification);

export default router;
