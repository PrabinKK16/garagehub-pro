import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import serviceService from "@services/serviceService";
import toast from "react-hot-toast";

export const fetchServiceRecords = createAsyncThunk("service/fetchAll", async ({ vehicleId, params }, { rejectWithValue }) => {
  try {
    const response = await serviceService.getServiceRecords(vehicleId, params);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch service records");
  }
});

export const createServiceRecord = createAsyncThunk("service/create", async ({ vehicleId, data }, { rejectWithValue }) => {
  try {
    const response = await serviceService.createServiceRecord(vehicleId, data);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to create service record");
  }
});

export const updateServiceRecord = createAsyncThunk("service/update", async ({ vehicleId, id, data }, { rejectWithValue }) => {
  try {
    const response = await serviceService.updateServiceRecord(vehicleId, id, data);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to update service record");
  }
});

export const deleteServiceRecord = createAsyncThunk("service/delete", async ({ vehicleId, id }, { rejectWithValue }) => {
  try {
    await serviceService.deleteServiceRecord(vehicleId, id);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to delete service record");
  }
});

const serviceSlice = createSlice({
  name: "service",
  initialState: { records: [], pagination: { page: 1, limit: 10, total: 0, totalPages: 0 }, isLoading: false, isCreating: false, isUpdating: false, error: null },
  reducers: { clearError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchServiceRecords.pending, (state) => { state.isLoading = true; })
      .addCase(fetchServiceRecords.fulfilled, (state, action) => { state.isLoading = false; state.records = action.payload.records; state.pagination = action.payload.pagination; })
      .addCase(fetchServiceRecords.rejected, (state, action) => { state.isLoading = false; state.error = action.payload; })
      .addCase(createServiceRecord.pending, (state) => { state.isCreating = true; })
      .addCase(createServiceRecord.fulfilled, (state, action) => { state.isCreating = false; state.records.unshift(action.payload.record); toast.success("Service record added"); })
      .addCase(createServiceRecord.rejected, (state, action) => { state.isCreating = false; toast.error(action.payload); })
      .addCase(updateServiceRecord.fulfilled, (state, action) => { const i = state.records.findIndex((r) => r._id === action.payload.record._id); if (i !== -1) state.records[i] = action.payload.record; toast.success("Service record updated"); })
      .addCase(deleteServiceRecord.fulfilled, (state, action) => { state.records = state.records.filter((r) => r._id !== action.payload); toast.success("Service record deleted"); })
      .addCase(deleteServiceRecord.rejected, (_, action) => { toast.error(action.payload); });
  },
});

export const { clearError: clearServiceError } = serviceSlice.actions;
export default serviceSlice.reducer;
