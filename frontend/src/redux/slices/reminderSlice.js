import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import reminderService from "@services/reminderService";
import toast from "react-hot-toast";

export const fetchReminders = createAsyncThunk("reminder/fetchAll", async ({ vehicleId, params }, { rejectWithValue }) => {
  try {
    const response = await reminderService.getReminders(vehicleId, params);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch reminders");
  }
});

export const fetchAllReminders = createAsyncThunk("reminder/fetchAllGlobal", async (params, { rejectWithValue }) => {
  try {
    const response = await reminderService.getAllReminders(params);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch reminders");
  }
});

export const createReminder = createAsyncThunk("reminder/create", async ({ vehicleId, data }, { rejectWithValue }) => {
  try {
    const response = await reminderService.createReminder(vehicleId, data);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to create reminder");
  }
});

export const updateReminder = createAsyncThunk("reminder/update", async ({ vehicleId, id, data }, { rejectWithValue }) => {
  try {
    const response = await reminderService.updateReminder(vehicleId, id, data);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to update reminder");
  }
});

export const deleteReminder = createAsyncThunk("reminder/delete", async ({ vehicleId, id }, { rejectWithValue }) => {
  try {
    await reminderService.deleteReminder(vehicleId, id);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to delete reminder");
  }
});

export const markReminderComplete = createAsyncThunk("reminder/markComplete", async ({ vehicleId, id }, { rejectWithValue }) => {
  try {
    const response = await reminderService.markComplete(vehicleId, id);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to mark reminder complete");
  }
});

const reminderSlice = createSlice({
  name: "reminder",
  initialState: {
    reminders: [],
    allReminders: [],
    pagination: { page: 1, limit: 10, total: 0, totalPages: 0 },
    isLoading: false,
    isCreating: false,
    error: null,
  },
  reducers: { clearError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReminders.pending, (state) => { state.isLoading = true; })
      .addCase(fetchReminders.fulfilled, (state, action) => { state.isLoading = false; state.reminders = action.payload.reminders; state.pagination = action.payload.pagination; })
      .addCase(fetchReminders.rejected, (state, action) => { state.isLoading = false; state.error = action.payload; })
      .addCase(fetchAllReminders.fulfilled, (state, action) => { state.allReminders = action.payload.reminders; })
      .addCase(createReminder.pending, (state) => { state.isCreating = true; })
      .addCase(createReminder.fulfilled, (state, action) => { state.isCreating = false; state.reminders.unshift(action.payload.reminder); toast.success("Reminder set"); })
      .addCase(createReminder.rejected, (state, action) => { state.isCreating = false; toast.error(action.payload); })
      .addCase(updateReminder.fulfilled, (state, action) => { const i = state.reminders.findIndex((r) => r._id === action.payload.reminder._id); if (i !== -1) state.reminders[i] = action.payload.reminder; toast.success("Reminder updated"); })
      .addCase(deleteReminder.fulfilled, (state, action) => { state.reminders = state.reminders.filter((r) => r._id !== action.payload); toast.success("Reminder deleted"); })
      .addCase(markReminderComplete.fulfilled, (state, action) => { const i = state.reminders.findIndex((r) => r._id === action.payload.reminder._id); if (i !== -1) state.reminders[i] = action.payload.reminder; toast.success("Reminder marked complete"); });
  },
});

export const { clearError: clearReminderError } = reminderSlice.actions;
export default reminderSlice.reducer;
