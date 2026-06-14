import { Notification } from "../models/index.js";

export const createNotification = async ({
  userId,
  title,
  message,
  type = "info",
  relatedVehicle = null,
  relatedReminder = null,
  actionUrl = null,
}) => {
  try {
    return await Notification.create({
      user: userId,
      title,
      message,
      type,
      relatedVehicle,
      relatedReminder,
      actionUrl,
    });
  } catch (err) {
    console.error("Failed to create notification:", err.message);
    return null;
  }
};

export const notifyInsuranceExpiry = async (
  userId,
  vehicleName,
  daysLeft,
  vehicleId,
) => {
  return createNotification({
    userId,
    type: daysLeft <= 7 ? "danger" : "warning",
    title: "Insurance Expiring Soon",
    message: `Insurance for ${vehicleName} expires in ${daysLeft} day${daysLeft !== 1 ? "s" : ""}.`,
    relatedVehicle: vehicleId,
    actionUrl: `/garage/${vehicleId}?tab=insurance`,
  });
};

export const notifyReminderDue = async (
  userId,
  reminderTitle,
  vehicleName,
  daysLeft,
  vehicleId,
  reminderId,
) => {
  const type = daysLeft <= 0 ? "danger" : daysLeft <= 3 ? "warning" : "info";
  const message =
    daysLeft <= 0
      ? `${reminderTitle} for ${vehicleName} is overdue!`
      : `${reminderTitle} for ${vehicleName} is due in ${daysLeft} day${daysLeft !== 1 ? "s" : ""}.`;
  return createNotification({
    userId,
    title: "Reminder Due",
    message,
    type,
    relatedVehicle: vehicleId,
    relatedReminder: reminderId,
  });
};

export const notifyServiceAdded = async (
  userId,
  vehicleName,
  serviceType,
  vehicleId,
) => {
  return createNotification({
    userId,
    title: "Service Record Added",
    message: `${serviceType} logged for ${vehicleName}.`,
    type: "success",
    relatedVehicle: vehicleId,
  });
};
