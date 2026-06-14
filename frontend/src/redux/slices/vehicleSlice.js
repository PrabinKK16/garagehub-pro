import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import vehicleService from "@services/vehicleService";
import toast from "react-hot-toast";

export const fetchVehicles = createAsyncThunk(
  "vehicle/fetchAll",
  async (params, { rejectWithValue }) => {
    try {
      const response = await vehicleService.getVehicles(params);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch vehicles",
      );
    }
  },
);

export const fetchVehicleById = createAsyncThunk(
  "vehicle/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await vehicleService.getVehicleById(id);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch vehicle",
      );
    }
  },
);

export const createVehicle = createAsyncThunk(
  "vehicle/create",
  async (data, { rejectWithValue }) => {
    try {
      const response = await vehicleService.createVehicle(data);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to create vehicle",
      );
    }
  },
);

export const updateVehicle = createAsyncThunk(
  "vehicle/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await vehicleService.updateVehicle(id, data);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update vehicle",
      );
    }
  },
);

export const deleteVehicle = createAsyncThunk(
  "vehicle/delete",
  async (id, { rejectWithValue }) => {
    try {
      await vehicleService.deleteVehicle(id);
      return id;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to delete vehicle",
      );
    }
  },
);

export const uploadVehicleImage = createAsyncThunk(
  "vehicle/uploadImage",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const response = await vehicleService.uploadVehicleImage(id, formData);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to upload image",
      );
    }
  },
);

export const toggleFavorite = createAsyncThunk(
  "vehicle/toggleFavorite",
  async (id, { rejectWithValue }) => {
    try {
      const response = await vehicleService.toggleFavorite(id);
      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update favorite",
      );
    }
  },
);

export const fetchVehicleHealth = createAsyncThunk(
  "vehicle/fetchHealth",
  async (id, { rejectWithValue }) => {
    try {
      const response = await vehicleService.getVehicleHealth(id);
      return { id, health: response.data };
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch health score",
      );
    }
  },
);

export const fetchVehicleTimeline = createAsyncThunk(
  "vehicle/fetchTimeline",
  async ({ id, params }, { rejectWithValue }) => {
    try {
      const response = await vehicleService.getVehicleTimeline(id, params);
      return { id, timeline: response.data };
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch timeline",
      );
    }
  },
);

const initialState = {
  vehicles: [],
  currentVehicle: null,
  vehicleHealth: {},
  vehicleTimelines: {},
  pagination: {
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0,
  },
  filters: {
    search: "",
    fuelType: "",
    year: "",
    sortBy: "createdAt",
    sortOrder: "desc",
  },
  isLoading: false,
  isFetching: false,
  isCreating: false,
  isUpdating: false,
  isDeleting: false,
  error: null,
};

const vehicleSlice = createSlice({
  name: "vehicle",
  initialState,
  reducers: {
    clearCurrentVehicle: (state) => {
      state.currentVehicle = null;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.pagination.page = 1;
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.pagination.page = 1;
    },
    setPage: (state, action) => {
      state.pagination.page = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchVehicles.pending, (state) => {
        state.isFetching = true;
        state.error = null;
      })
      .addCase(fetchVehicles.fulfilled, (state, action) => {
        state.isFetching = false;
        state.vehicles = action.payload.vehicles;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchVehicles.rejected, (state, action) => {
        state.isFetching = false;
        state.error = action.payload;
      })
      .addCase(fetchVehicleById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchVehicleById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentVehicle = action.payload.vehicle;
      })
      .addCase(fetchVehicleById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(createVehicle.pending, (state) => {
        state.isCreating = true;
        state.error = null;
      })
      .addCase(createVehicle.fulfilled, (state, action) => {
        state.isCreating = false;
        state.vehicles.unshift(action.payload.vehicle);
        state.pagination.total += 1;
        toast.success("Vehicle added to your garage!");
      })
      .addCase(createVehicle.rejected, (state, action) => {
        state.isCreating = false;
        state.error = action.payload;
        toast.error(action.payload);
      })
      .addCase(updateVehicle.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(updateVehicle.fulfilled, (state, action) => {
        state.isUpdating = false;
        const index = state.vehicles.findIndex(
          (v) => v._id === action.payload.vehicle._id,
        );
        if (index !== -1) state.vehicles[index] = action.payload.vehicle;
        if (state.currentVehicle?._id === action.payload.vehicle._id) {
          state.currentVehicle = action.payload.vehicle;
        }
        toast.success("Vehicle updated");
      })
      .addCase(updateVehicle.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload;
        toast.error(action.payload);
      })
      .addCase(deleteVehicle.pending, (state) => {
        state.isDeleting = true;
      })
      .addCase(deleteVehicle.fulfilled, (state, action) => {
        state.isDeleting = false;
        state.vehicles = state.vehicles.filter((v) => v._id !== action.payload);
        state.pagination.total -= 1;
        if (state.currentVehicle?._id === action.payload) {
          state.currentVehicle = null;
        }
        toast.success("Vehicle removed from garage");
      })
      .addCase(deleteVehicle.rejected, (state, action) => {
        state.isDeleting = false;
        toast.error(action.payload);
      })
      .addCase(uploadVehicleImage.fulfilled, (state, action) => {
        const index = state.vehicles.findIndex(
          (v) => v._id === action.payload.vehicle._id,
        );
        if (index !== -1) state.vehicles[index] = action.payload.vehicle;
        if (state.currentVehicle?._id === action.payload.vehicle._id) {
          state.currentVehicle = action.payload.vehicle;
        }
        toast.success("Image uploaded");
      })
      .addCase(toggleFavorite.pending, (state, action) => {
        // Optimistic update — flip immediately without waiting for API
        const id = action.meta.arg;
        const index = state.vehicles.findIndex((v) => v._id === id);
        if (index !== -1)
          state.vehicles[index].isFavorite = !state.vehicles[index].isFavorite;
        if (state.currentVehicle?._id === id) {
          state.currentVehicle.isFavorite = !state.currentVehicle.isFavorite;
        }
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        // Sync with server response to make sure we're in the right state
        const id = action.meta.arg;
        const index = state.vehicles.findIndex((v) => v._id === id);
        if (index !== -1)
          state.vehicles[index].isFavorite = action.payload.isFavorite;
        if (state.currentVehicle?._id === id) {
          state.currentVehicle.isFavorite = action.payload.isFavorite;
        }
      })
      .addCase(toggleFavorite.rejected, (state, action) => {
        // Revert optimistic update on failure
        const id = action.meta.arg;
        const index = state.vehicles.findIndex((v) => v._id === id);
        if (index !== -1)
          state.vehicles[index].isFavorite = !state.vehicles[index].isFavorite;
        if (state.currentVehicle?._id === id) {
          state.currentVehicle.isFavorite = !state.currentVehicle.isFavorite;
        }
      })
      .addCase(fetchVehicleHealth.fulfilled, (state, action) => {
        state.vehicleHealth[action.payload.id] = action.payload.health;
      })
      .addCase(fetchVehicleTimeline.fulfilled, (state, action) => {
        state.vehicleTimelines[action.payload.id] = action.payload.timeline;
      });
  },
});

export const {
  clearCurrentVehicle,
  setFilters,
  clearFilters,
  setPage,
  clearError,
} = vehicleSlice.actions;
export default vehicleSlice.reducer;
