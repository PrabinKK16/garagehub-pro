import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import notificationService from "@services/notificationService";
import toast from "react-hot-toast";

export const fetchNotifications = createAsyncThunk("notification/fetchAll", async (params, { rejectWithValue }) => {
  try {
    const response = await notificationService.getNotifications(params);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch notifications");
  }
});

export const markNotificationRead = createAsyncThunk("notification/markRead", async (id, { rejectWithValue }) => {
  try {
    const response = await notificationService.markRead(id);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to mark notification read");
  }
});

export const markAllNotificationsRead = createAsyncThunk("notification/markAllRead", async (_, { rejectWithValue }) => {
  try {
    const response = await notificationService.markAllRead();
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to mark all notifications read");
  }
});

export const deleteNotification = createAsyncThunk("notification/delete", async (id, { rejectWithValue }) => {
  try {
    await notificationService.deleteNotification(id);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to delete notification");
  }
});

const notificationSlice = createSlice({
  name: "notification",
  initialState: {
    notifications: [],
    unreadCount: 0,
    pagination: { page: 1, limit: 20, total: 0, totalPages: 0 },
    isLoading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => { state.error = null; },
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload);
      state.unreadCount += 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => { state.isLoading = true; })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.isLoading = false;
        state.notifications = action.payload.notifications;
        state.unreadCount = action.payload.unreadCount;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchNotifications.rejected, (state, action) => { state.isLoading = false; state.error = action.payload; })
      .addCase(markNotificationRead.fulfilled, (state, action) => {
        const i = state.notifications.findIndex((n) => n._id === action.payload.notification._id);
        if (i !== -1) { state.notifications[i] = action.payload.notification; state.unreadCount = Math.max(0, state.unreadCount - 1); }
      })
      .addCase(markAllNotificationsRead.fulfilled, (state) => {
        state.notifications = state.notifications.map((n) => ({ ...n, isRead: true }));
        state.unreadCount = 0;
        toast.success("All notifications marked as read");
      })
      .addCase(deleteNotification.fulfilled, (state, action) => {
        const notif = state.notifications.find((n) => n._id === action.payload);
        if (notif && !notif.isRead) state.unreadCount = Math.max(0, state.unreadCount - 1);
        state.notifications = state.notifications.filter((n) => n._id !== action.payload);
      });
  },
});

export const { clearError: clearNotificationError, addNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
