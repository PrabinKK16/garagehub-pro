import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { fetchNotifications } from "@redux/slices/notificationSlice";
import { fetchProfile } from "@redux/slices/userSlice";
import AppSidebar from "@components/navigation/AppSidebar";
import AppTopbar from "@components/navigation/AppTopbar";

export default function AppLayout() {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { sidebarCollapsed, darkMode } = useSelector((s) => s.ui);

  useEffect(() => {
    dispatch(fetchProfile());
    dispatch(fetchNotifications({ limit: 20 }));
  }, [dispatch]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  const bg = darkMode ? "#020617" : "#f8fafc";
  const sidebarW = sidebarCollapsed ? 72 : 256;

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: bg }}>
      <AppSidebar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, marginLeft: sidebarW, transition: "margin-left 0.3s ease" }}>
        <AppTopbar />
        <AnimatePresence mode="wait">
          <motion.main
            key={pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ flex: 1, padding: "24px 32px" }}
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
}
