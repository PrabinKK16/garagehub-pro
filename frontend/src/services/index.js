import api from "./api";

export const serviceService = {
  getServiceRecords: (vehicleId, params) => api.get(`/vehicles/${vehicleId}/services`, { params }),
  getServiceRecordById: (vehicleId, id) => api.get(`/vehicles/${vehicleId}/services/${id}`),
  createServiceRecord: (vehicleId, data) => api.post(`/vehicles/${vehicleId}/services`, data),
  updateServiceRecord: (vehicleId, id, data) => api.put(`/vehicles/${vehicleId}/services/${id}`, data),
  deleteServiceRecord: (vehicleId, id) => api.delete(`/vehicles/${vehicleId}/services/${id}`),
};

export const fuelService = {
  getFuelLogs: (vehicleId, params) => api.get(`/vehicles/${vehicleId}/fuel`, { params }),
  createFuelLog: (vehicleId, data) => api.post(`/vehicles/${vehicleId}/fuel`, data),
  updateFuelLog: (vehicleId, id, data) => api.put(`/vehicles/${vehicleId}/fuel/${id}`, data),
  deleteFuelLog: (vehicleId, id) => api.delete(`/vehicles/${vehicleId}/fuel/${id}`),
  getFuelAnalytics: (vehicleId, params) => api.get(`/vehicles/${vehicleId}/fuel/analytics`, { params }),
};

export const expenseService = {
  getExpenses: (vehicleId, params) => api.get(`/vehicles/${vehicleId}/expenses`, { params }),
  createExpense: (vehicleId, data) => api.post(`/vehicles/${vehicleId}/expenses`, data),
  updateExpense: (vehicleId, id, data) => api.put(`/vehicles/${vehicleId}/expenses/${id}`, data),
  deleteExpense: (vehicleId, id) => api.delete(`/vehicles/${vehicleId}/expenses/${id}`),
  getExpenseAnalytics: (vehicleId, params) => api.get(`/vehicles/${vehicleId}/expenses/analytics`, { params }),
};

export const reminderService = {
  getReminders: (vehicleId, params) => api.get(`/vehicles/${vehicleId}/reminders`, { params }),
  getAllReminders: (params) => api.get("/reminders", { params }),
  createReminder: (vehicleId, data) => api.post(`/vehicles/${vehicleId}/reminders`, data),
  updateReminder: (vehicleId, id, data) => api.put(`/vehicles/${vehicleId}/reminders/${id}`, data),
  deleteReminder: (vehicleId, id) => api.delete(`/vehicles/${vehicleId}/reminders/${id}`),
  markComplete: (vehicleId, id) => api.patch(`/vehicles/${vehicleId}/reminders/${id}/complete`),
};

export const insuranceService = {
  getInsurance: (vehicleId) => api.get(`/vehicles/${vehicleId}/insurance`),
  createInsurance: (vehicleId, data) => api.post(`/vehicles/${vehicleId}/insurance`, data),
  updateInsurance: (vehicleId, id, data) => api.put(`/vehicles/${vehicleId}/insurance/${id}`, data),
  deleteInsurance: (vehicleId, id) => api.delete(`/vehicles/${vehicleId}/insurance/${id}`),
};

export const notificationService = {
  getNotifications: (params) => api.get("/notifications", { params }),
  markRead: (id) => api.patch(`/notifications/${id}/read`),
  markAllRead: () => api.patch("/notifications/read-all"),
  deleteNotification: (id) => api.delete(`/notifications/${id}`),
};

export const userService = {
  getProfile: () => api.get("/users/profile"),
  updateProfile: (data) => api.put("/users/profile", data),
  uploadAvatar: (formData) => api.post("/users/avatar", formData, { headers: { "Content-Type": "multipart/form-data" } }),
  deleteAccount: (data) => api.delete("/users/account", { data }),
};

export default { serviceService, fuelService, expenseService, reminderService, insuranceService, notificationService, userService };
