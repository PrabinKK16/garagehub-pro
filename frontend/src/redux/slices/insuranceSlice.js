import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import insuranceService from "@services/insuranceService";
import toast from "react-hot-toast";

export const fetchInsurance = createAsyncThunk("insurance/fetchAll", async ({ vehicleId }, { rejectWithValue }) => {
  try {
    const response = await insuranceService.getInsurance(vehicleId);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch insurance");
  }
});

export const createInsurance = createAsyncThunk("insurance/create", async ({ vehicleId, data }, { rejectWithValue }) => {
  try {
    const response = await insuranceService.createInsurance(vehicleId, data);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to create insurance record");
  }
});

export const updateInsurance = createAsyncThunk("insurance/update", async ({ vehicleId, id, data }, { rejectWithValue }) => {
  try {
    const response = await insuranceService.updateInsurance(vehicleId, id, data);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to update insurance");
  }
});

export const deleteInsurance = createAsyncThunk("insurance/delete", async ({ vehicleId, id }, { rejectWithValue }) => {
  try {
    await insuranceService.deleteInsurance(vehicleId, id);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to delete insurance");
  }
});

const insuranceSlice = createSlice({
  name: "insurance",
  initialState: { policies: [], isLoading: false, isCreating: false, error: null },
  reducers: { clearError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInsurance.pending, (state) => { state.isLoading = true; })
      .addCase(fetchInsurance.fulfilled, (state, action) => { state.isLoading = false; state.policies = action.payload.policies; })
      .addCase(fetchInsurance.rejected, (state, action) => { state.isLoading = false; state.error = action.payload; })
      .addCase(createInsurance.pending, (state) => { state.isCreating = true; })
      .addCase(createInsurance.fulfilled, (state, action) => { state.isCreating = false; state.policies.unshift(action.payload.policy); toast.success("Insurance policy added"); })
      .addCase(createInsurance.rejected, (state, action) => { state.isCreating = false; toast.error(action.payload); })
      .addCase(updateInsurance.fulfilled, (state, action) => { const i = state.policies.findIndex((p) => p._id === action.payload.policy._id); if (i !== -1) state.policies[i] = action.payload.policy; toast.success("Insurance updated"); })
      .addCase(deleteInsurance.fulfilled, (state, action) => { state.policies = state.policies.filter((p) => p._id !== action.payload); toast.success("Insurance removed"); });
  },
});

export const { clearError: clearInsuranceError } = insuranceSlice.actions;
export default insuranceSlice.reducer;
