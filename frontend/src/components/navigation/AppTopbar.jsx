import { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toggleDarkMode } from "@redux/slices/uiSlice";
import { markAllNotificationsRead } from "@redux/slices/notificationSlice";
import {
  HiOutlineMagnifyingGlass,
  HiOutlineBell,
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlineCheckCircle,
  HiOutlineExclamationTriangle,
  HiOutlineInformationCircle,
  HiOutlineXMark,
} from "react-icons/hi2";
import { formatDistanceToNow } from "date-fns";

const NOTIFICATION_ICONS = {
  warning: HiOutlineExclamationTriangle,
  info: HiOutlineInformationCircle,
  success: HiOutlineCheckCircle,
};

const NOTIFICATION_COLORS = {
  warning: "#F59E0B",
  info: "#06B6D4",
  success: "#10B981",
  danger: "#F43F5E",
};

export default function AppTopbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { darkMode, pageTitle } = useSelector((s) => s.ui);
  const { notifications, unreadCount } = useSelector((s) => s.notification);
  const { user } = useSelector((s) => s.auth);

  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const notifRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const getBreadcrumbs = () => {
    const parts = location.pathname.split("/").filter(Boolean);
    const crumbs = [{ label: "Home", href: "/dashboard" }];
    let path = "";
    for (const part of parts) {
      path += `/${part}`;
      crumbs.push({
        label: part.charAt(0).toUpperCase() + part.slice(1).replace(/-/g, " "),
        href: path,
      });
    }
    return crumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header
      className="sticky top-0 z-30 h-16 flex items-center justify-between px-6 lg:px-8 shrink-0"
      style={{
        background: darkMode ? "rgba(2,6,23,0.9)" : "rgba(248,250,252,0.9)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: darkMode ? "1px solid #1e293b" : "1px solid #e2e8f0",
      }}
    >
      <div className="flex flex-col justify-center min-w-0">
        <nav className="flex items-center gap-1.5 text-xs mb-0.5">
          {breadcrumbs.map((crumb, i) => (
            <span key={crumb.href} className="flex items-center gap-1.5">
              {i > 0 && (
                <span style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>/</span>
              )}
              <Link
                to={crumb.href}
                className="transition-colors duration-150"
                style={{
                  color: i === breadcrumbs.length - 1
                    ? darkMode ? "#94a3b8" : "#64748b"
                    : darkMode ? "#475569" : "#94a3b8",
                  fontWeight: i === breadcrumbs.length - 1 ? "500" : "400",
                }}
              >
                {crumb.label}
              </Link>
            </span>
          ))}
        </nav>
        <h1
          className="text-lg font-bold tracking-tight truncate"
          style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}
        >
          {pageTitle}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <div
          className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-xl"
          style={{
            background: darkMode ? "#1e293b" : "#f1f5f9",
            border: darkMode ? "1px solid #334155" : "1px solid #e2e8f0",
            minWidth: "220px",
          }}
        >
          <HiOutlineMagnifyingGlass className="w-4 h-4 shrink-0" style={{ color: darkMode ? "#475569" : "#94a3b8" }} />
          <input
            ref={searchRef}
            type="text"
            placeholder="Search vehicles, records..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-sm w-full"
            style={{ color: darkMode ? "#e2e8f0" : "#334155" }}
          />
        </div>

        <button
          onClick={() => dispatch(toggleDarkMode())}
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer"
          style={{
            color: darkMode ? "#64748b" : "#94a3b8",
            background: darkMode ? "#1e293b" : "#f1f5f9",
          }}
          aria-label="Toggle dark mode"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={darkMode ? "sun" : "moon"}
              initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.18 }}
            >
              {darkMode
                ? <HiOutlineSun className="w-4.5 h-4.5" />
                : <HiOutlineMoon className="w-4.5 h-4.5" />
              }
            </motion.span>
          </AnimatePresence>
        </button>

        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer"
            style={{
              color: darkMode ? "#64748b" : "#94a3b8",
              background: darkMode ? "#1e293b" : "#f1f5f9",
            }}
            aria-label="Notifications"
          >
            <HiOutlineBell className="w-4.5 h-4.5" />
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 rounded-full flex items-center justify-center text-white font-bold"
                style={{ background: "#F43F5E", fontSize: "10px" }}
              >
                {unreadCount > 9 ? "9+" : unreadCount}
              </motion.span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 w-80 rounded-2xl overflow-hidden z-50"
                style={{
                  background: darkMode ? "#0f172a" : "#ffffff",
                  border: darkMode ? "1px solid #1e293b" : "1px solid #e2e8f0",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                }}
              >
                <div
                  className="flex items-center justify-between px-4 py-3.5 border-b"
                  style={{ borderColor: darkMode ? "#1e293b" : "#f1f5f9" }}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>
                      Notifications
                    </span>
                    {unreadCount > 0 && (
                      <span
                        className="badge text-xs px-1.5 py-0.5"
                        style={{ background: "rgba(244,63,94,0.1)", color: "#F43F5E" }}
                      >
                        {unreadCount}
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={() => dispatch(markAllNotificationsRead())}
                      className="text-xs font-semibold cursor-pointer transition-colors duration-150"
                      style={{ color: "#2563EB" }}
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 gap-2">
                      <HiOutlineBell className="w-8 h-8" style={{ color: darkMode ? "#334155" : "#cbd5e1" }} />
                      <p className="text-sm" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>
                        No notifications yet
                      </p>
                    </div>
                  ) : (
                    notifications.slice(0, 8).map((notif) => (
                      <div
                        key={notif._id}
                        className="flex items-start gap-3 px-4 py-3 transition-colors duration-150 cursor-pointer"
                        style={{
                          background: !notif.isRead
                            ? darkMode ? "rgba(37,99,235,0.06)" : "rgba(37,99,235,0.04)"
                            : "transparent",
                          borderBottom: darkMode ? "1px solid #1e293b" : "1px solid #f8fafc",
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = darkMode ? "#1e293b" : "#f8fafc"}
                        onMouseLeave={(e) => e.currentTarget.style.background = !notif.isRead ? (darkMode ? "rgba(37,99,235,0.06)" : "rgba(37,99,235,0.04)") : "transparent"}
                      >
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                          style={{ background: `${NOTIFICATION_COLORS[notif.type] || "#2563EB"}18` }}
                        >
                          <HiOutlineBell
                            className="w-4 h-4"
                            style={{ color: NOTIFICATION_COLORS[notif.type] || "#2563EB" }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium leading-snug" style={{ color: darkMode ? "#e2e8f0" : "#1e293b" }}>
                            {notif.title}
                          </p>
                          <p className="text-xs mt-0.5 line-clamp-2" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>
                            {notif.message}
                          </p>
                          <p className="text-xs mt-1" style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>
                            {formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true })}
                          </p>
                        </div>
                        {!notif.isRead && (
                          <div className="w-2 h-2 rounded-full shrink-0 mt-2" style={{ background: "#2563EB" }} />
                        )}
                      </div>
                    ))
                  )}
                </div>

                {notifications.length > 0 && (
                  <div
                    className="px-4 py-3 border-t"
                    style={{ borderColor: darkMode ? "#1e293b" : "#f1f5f9" }}
                  >
                    <Link
                      to="/notifications"
                      onClick={() => setNotifOpen(false)}
                      className="block text-center text-sm font-semibold transition-colors duration-150"
                      style={{ color: "#2563EB" }}
                    >
                      View all notifications
                    </Link>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Link
          to="/profile"
          className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center text-sm font-bold text-white transition-all duration-200 cursor-pointer hover:opacity-90"
          style={{ background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)" }}
        >
          {user?.avatar ? (
            <img src={user.avatar} alt={user.firstName} className="w-full h-full object-cover" />
          ) : (
            user?.firstName?.[0] || "U"
          )}
        </Link>
      </div>
    </header>
  );
}
