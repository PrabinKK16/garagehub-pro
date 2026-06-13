import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import expenseService from "@services/expenseService";
import toast from "react-hot-toast";

export const fetchExpenses = createAsyncThunk("expense/fetchAll", async ({ vehicleId, params }, { rejectWithValue }) => {
  try {
    const response = await expenseService.getExpenses(vehicleId, params);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch expenses");
  }
});

export const fetchExpenseAnalytics = createAsyncThunk("expense/fetchAnalytics", async ({ vehicleId, params }, { rejectWithValue }) => {
  try {
    const response = await expenseService.getExpenseAnalytics(vehicleId, params);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to fetch expense analytics");
  }
});

export const createExpense = createAsyncThunk("expense/create", async ({ vehicleId, data }, { rejectWithValue }) => {
  try {
    const response = await expenseService.createExpense(vehicleId, data);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to create expense");
  }
});

export const updateExpense = createAsyncThunk("expense/update", async ({ vehicleId, id, data }, { rejectWithValue }) => {
  try {
    const response = await expenseService.updateExpense(vehicleId, id, data);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to update expense");
  }
});

export const deleteExpense = createAsyncThunk("expense/delete", async ({ vehicleId, id }, { rejectWithValue }) => {
  try {
    await expenseService.deleteExpense(vehicleId, id);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Failed to delete expense");
  }
});

const expenseSlice = createSlice({
  name: "expense",
  initialState: {
    expenses: [],
    analytics: null,
    pagination: { page: 1, limit: 10, total: 0, totalPages: 0 },
    isLoading: false,
    isCreating: false,
    error: null,
  },
  reducers: { clearError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchExpenses.pending, (state) => { state.isLoading = true; })
      .addCase(fetchExpenses.fulfilled, (state, action) => { state.isLoading = false; state.expenses = action.payload.expenses; state.pagination = action.payload.pagination; })
      .addCase(fetchExpenses.rejected, (state, action) => { state.isLoading = false; state.error = action.payload; })
      .addCase(fetchExpenseAnalytics.fulfilled, (state, action) => { state.analytics = action.payload; })
      .addCase(createExpense.pending, (state) => { state.isCreating = true; })
      .addCase(createExpense.fulfilled, (state, action) => { state.isCreating = false; state.expenses.unshift(action.payload.expense); toast.success("Expense logged"); })
      .addCase(createExpense.rejected, (state, action) => { state.isCreating = false; toast.error(action.payload); })
      .addCase(updateExpense.fulfilled, (state, action) => { const i = state.expenses.findIndex((e) => e._id === action.payload.expense._id); if (i !== -1) state.expenses[i] = action.payload.expense; toast.success("Expense updated"); })
      .addCase(deleteExpense.fulfilled, (state, action) => { state.expenses = state.expenses.filter((e) => e._id !== action.payload); toast.success("Expense deleted"); })
      .addCase(deleteExpense.rejected, (_, action) => { toast.error(action.payload); });
  },
});

export const { clearError: clearExpenseError } = expenseSlice.actions;
export default expenseSlice.reducer;
