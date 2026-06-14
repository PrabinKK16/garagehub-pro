import { Notification } from "../models/index.js";
import { asyncHandler, paginate } from "../utils/apiResponse.js";

export const getNotifications = asyncHandler(async (req, res) => {
  const { docs, pagination } = await paginate(
    Notification,
    { user: req.user._id },
    {
      page: req.query.page || 1,
      limit: req.query.limit || 30,
      sort: { createdAt: -1 },
    },
  );
  const unreadCount = await Notification.countDocuments({
    user: req.user._id,
    isRead: false,
  });
  res.json({ success: true, notifications: docs, unreadCount, pagination });
});

export const markRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { isRead: true, readAt: new Date() },
    { new: true },
  );
  if (!notification)
    return res
      .status(404)
      .json({ success: false, message: "Notification not found" });
  res.json({ success: true, notification });
});

export const markAllRead = asyncHandler(async (req, res) => {
  await Notification.updateMany(
    { user: req.user._id, isRead: false },
    { isRead: true, readAt: new Date() },
  );
  res.json({ success: true, message: "All notifications marked as read" });
});

export const deleteNotification = asyncHandler(async (req, res) => {
  const notification = await Notification.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!notification)
    return res
      .status(404)
      .json({ success: false, message: "Notification not found" });
  res.json({ success: true, message: "Notification deleted" });
});

export const clearAll = asyncHandler(async (req, res) => {
  await Notification.deleteMany({ user: req.user._id });
  res.json({ success: true, message: "All notifications cleared" });
});
