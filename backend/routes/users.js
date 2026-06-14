import { Router } from "express";
import {
  getProfile,
  updateProfile,
  uploadAvatar as uploadAvatarCtrl,
  deleteAccount,
} from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";
import { uploadAvatar } from "../config/cloudinary.js";
import { uploadLimiter } from "../middleware/rateLimiter.js";

const router = Router();
router.use(protect);

router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.post(
  "/avatar",
  uploadLimiter,
  uploadAvatar.single("avatar"),
  uploadAvatarCtrl,
);
router.delete("/account", deleteAccount);

export default router;
