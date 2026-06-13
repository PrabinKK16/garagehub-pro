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
  const { sidebarCollapsed } = useSelector((s) => s.ui);

  useEffect(() => {
    dispatch(fetchProfile());
    dispatch(fetchNotifications({ limit: 20 }));
  }, [dispatch]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950">
      <AppSidebar />

      <div
        className="flex-1 flex flex-col min-w-0 transition-all duration-300"
        style={{
          marginLeft: sidebarCollapsed ? "72px" : "256px",
        }}
      >
        <AppTopbar />

        <AnimatePresence mode="wait">
          <motion.main
            key={pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex-1 p-6 lg:p-8"
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
}
