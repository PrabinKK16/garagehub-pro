import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import userService from "@services/userService";
import toast from "react-hot-toast";

export const fetchProfile = createAsyncThunk("user/fetchProfile", async (_, { rejectWithValue }) => {
  try {
    const response = await userService.getProfile();
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch profile");
  }
});

export const updateProfile = createAsyncThunk("user/updateProfile", async (data, { rejectWithValue }) => {
  try {
    const response = await userService.updateProfile(data);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to update profile");
  }
});

export const uploadAvatar = createAsyncThunk("user/uploadAvatar", async (formData, { rejectWithValue }) => {
  try {
    const response = await userService.uploadAvatar(formData);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to upload avatar");
  }
});

const userSlice = createSlice({
  name: "user",
  initialState: { profile: null, isLoading: false, isUpdating: false, error: null },
  reducers: { clearError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state) => { state.isLoading = true; })
      .addCase(fetchProfile.fulfilled, (state, action) => { state.isLoading = false; state.profile = action.payload.user; })
      .addCase(fetchProfile.rejected, (state, action) => { state.isLoading = false; state.error = action.payload; })
      .addCase(updateProfile.pending, (state) => { state.isUpdating = true; })
      .addCase(updateProfile.fulfilled, (state, action) => { state.isUpdating = false; state.profile = action.payload.user; toast.success("Profile updated"); })
      .addCase(updateProfile.rejected, (state, action) => { state.isUpdating = false; toast.error(action.payload); })
      .addCase(uploadAvatar.fulfilled, (state, action) => { state.profile = action.payload.user; toast.success("Avatar updated"); })
      .addCase(uploadAvatar.rejected, (_, action) => { toast.error(action.payload); });
  },
});

export const { clearError: clearUserError } = userSlice.actions;
export default userSlice.reducer;
