import api from "./api";

const vehicleService = {
  getVehicles: (params) => api.get("/vehicles", { params }),
  getVehicleById: (id) => api.get(`/vehicles/${id}`),
  createVehicle: (data) => api.post("/vehicles", data, { headers: { "Content-Type": "multipart/form-data" } }),
  updateVehicle: (id, data) => api.put(`/vehicles/${id}`, data, { headers: { "Content-Type": "multipart/form-data" } }),
  deleteVehicle: (id) => api.delete(`/vehicles/${id}`),
  toggleFavorite: (id) => api.patch(`/vehicles/${id}/favorite`),
  getVehicleHealth: (id) => api.get(`/vehicles/${id}/health`),
  getVehicleTimeline: (id, params) => api.get(`/vehicles/${id}/timeline`, { params }),
};

export default vehicleService;
