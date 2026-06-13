import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import fuelService from "@services/fuelService";
import toast from "react-hot-toast";

export const fetchFuelLogs = createAsyncThunk("fuel/fetchAll", async ({ vehicleId, params }, { rejectWithValue }) => {
  try {
    const response = await fuelService.getFuelLogs(vehicleId, params);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch fuel logs");
  }
});

export const fetchFuelAnalytics = createAsyncThunk("fuel/fetchAnalytics", async ({ vehicleId, params }, { rejectWithValue }) => {
  try {
    const response = await fuelService.getFuelAnalytics(vehicleId, params);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch fuel analytics");
  }
});

export const createFuelLog = createAsyncThunk("fuel/create", async ({ vehicleId, data }, { rejectWithValue }) => {
  try {
    const response = await fuelService.createFuelLog(vehicleId, data);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to create fuel log");
  }
});

export const updateFuelLog = createAsyncThunk("fuel/update", async ({ vehicleId, id, data }, { rejectWithValue }) => {
  try {
    const response = await fuelService.updateFuelLog(vehicleId, id, data);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to update fuel log");
  }
});

export const deleteFuelLog = createAsyncThunk("fuel/delete", async ({ vehicleId, id }, { rejectWithValue }) => {
  try {
    await fuelService.deleteFuelLog(vehicleId, id);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to delete fuel log");
  }
});

const fuelSlice = createSlice({
  name: "fuel",
  initialState: {
    logs: [],
    analytics: null,
    pagination: { page: 1, limit: 10, total: 0, totalPages: 0 },
    isLoading: false,
    isCreating: false,
    error: null,
  },
  reducers: { clearError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFuelLogs.pending, (state) => { state.isLoading = true; })
      .addCase(fetchFuelLogs.fulfilled, (state, action) => { state.isLoading = false; state.logs = action.payload.logs; state.pagination = action.payload.pagination; })
      .addCase(fetchFuelLogs.rejected, (state, action) => { state.isLoading = false; state.error = action.payload; })
      .addCase(fetchFuelAnalytics.fulfilled, (state, action) => { state.analytics = action.payload; })
      .addCase(createFuelLog.pending, (state) => { state.isCreating = true; })
      .addCase(createFuelLog.fulfilled, (state, action) => { state.isCreating = false; state.logs.unshift(action.payload.log); toast.success("Fuel log added"); })
      .addCase(createFuelLog.rejected, (state, action) => { state.isCreating = false; toast.error(action.payload); })
      .addCase(updateFuelLog.fulfilled, (state, action) => { const i = state.logs.findIndex((l) => l._id === action.payload.log._id); if (i !== -1) state.logs[i] = action.payload.log; toast.success("Fuel log updated"); })
      .addCase(deleteFuelLog.fulfilled, (state, action) => { state.logs = state.logs.filter((l) => l._id !== action.payload); toast.success("Fuel log deleted"); })
      .addCase(deleteFuelLog.rejected, (_, action) => { toast.error(action.payload); });
  },
});

export const { clearError: clearFuelError } = fuelSlice.actions;
export default fuelSlice.reducer;
