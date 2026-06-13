import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
import storage from "redux-persist/lib/storage";

import authReducer from "./slices/authSlice";
import userReducer from "./slices/userSlice";
import vehicleReducer from "./slices/vehicleSlice";
import serviceReducer from "./slices/serviceSlice";
import fuelReducer from "./slices/fuelSlice";
import expenseReducer from "./slices/expenseSlice";
import reminderReducer from "./slices/reminderSlice";
import insuranceReducer from "./slices/insuranceSlice";
import notificationReducer from "./slices/notificationSlice";
import uiReducer from "./slices/uiSlice";

const authPersistConfig = {
  key: "auth",
  storage,
  whitelist: ["token", "refreshToken", "isAuthenticated", "user"],
};

const uiPersistConfig = {
  key: "ui",
  storage,
  whitelist: ["darkMode", "sidebarCollapsed"],
};

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  user: userReducer,
  vehicle: vehicleReducer,
  service: serviceReducer,
  fuel: fuelReducer,
  expense: expenseReducer,
  reminder: reminderReducer,
  insurance: insuranceReducer,
  notification: notificationReducer,
  ui: persistReducer(uiPersistConfig, uiReducer),
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
  devTools: import.meta.env.DEV,
});

export const persistor = persistStore(store);
