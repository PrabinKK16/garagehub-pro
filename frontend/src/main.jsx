import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { store, persistor } from "@redux/store";
import App from "./App";
import "./index.css";

const savedDarkMode = (() => {
  try {
    const persisted = localStorage.getItem("persist:ui");
    if (persisted) {
      const parsed = JSON.parse(persisted);
      return JSON.parse(parsed.darkMode) === true;
    }
  } catch {
    return false;
  }
  return false;
})();

if (savedDarkMode) {
  document.documentElement.classList.add("dark");
  document.body.classList.add("dark");
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <App />
          <Toaster
            position="top-right"
            gutter={8}
            toastOptions={{
              duration: 3500,
              style: {
                borderRadius: "0.625rem",
                padding: "0.75rem 1rem",
                fontSize: "0.9rem",
                fontWeight: "500",
                boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                border: "1px solid rgba(226,232,240,0.8)",
                background: "#fff",
                color: "#0f172a",
              },
              success: {
                iconTheme: { primary: "#10B981", secondary: "#fff" },
              },
              error: {
                iconTheme: { primary: "#F43F5E", secondary: "#fff" },
              },
            }}
          />
        </BrowserRouter>
      </PersistGate>
    </Provider>
  </React.StrictMode>
);
