import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { markAllNotificationsRead } from "@redux/slices/notificationSlice";
import { toggleSidebar } from "@redux/slices/uiSlice";
import { HiOutlineBell, HiOutlineMagnifyingGlass, HiOutlineBars3, HiOutlineArrowLeft } from "react-icons/hi2";

// Map pathnames to their logical parent so back always goes somewhere sensible
const PARENT_MAP = {
  "/garage/add": "/garage",
  "/analytics": "/dashboard",
  "/reminders": "/dashboard",
  "/notifications": "/dashboard",
  "/profile": "/dashboard",
  "/settings": "/dashboard",
};

const getParent = (pathname) => {
  // exact match
  if (PARENT_MAP[pathname]) return PARENT_MAP[pathname];
  // vehicle detail: /garage/:id → /garage
  if (/^\/garage\/[^/]+$/.test(pathname)) return "/garage";
  // vehicle edit: /garage/:id/edit → /garage/:id
  if (/^\/garage\/[^/]+\/edit$/.test(pathname)) return pathname.replace("/edit", "");
  // nested vehicle pages: /garage/:id/service etc → /garage/:id
  if (/^\/garage\/[^/]+\/.+$/.test(pathname)) return pathname.split("/").slice(0, 3).join("/");
  // admin pages
  if (pathname.startsWith("/admin") && pathname !== "/admin") return "/admin";
  return null;
};

export default function AppTopbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { darkMode, pageTitle } = useSelector((s) => s.ui);
  const { notifications, unreadCount } = useSelector((s) => s.notification);
  const { user } = useSelector((s) => s.auth);
  const [notifOpen, setNotifOpen] = useState(false);

  const bg = darkMode ? "#0f172a" : "#ffffff";
  const border = darkMode ? "#1e293b" : "#e2e8f0";
  const textPrimary = darkMode ? "#f1f5f9" : "#0f172a";
  const textMuted = darkMode ? "#475569" : "#94a3b8";
  const inputBg = darkMode ? "#020617" : "#f8fafc";

  const parent = getParent(location.pathname);
  const showBack = location.pathname !== "/dashboard" && parent !== null;

  const handleBack = () => {
    if (parent) {
      navigate(parent);
    } else if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <header style={{ height: 64, background: bg, borderBottom: `1px solid ${border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", position: "sticky", top: 0, zIndex: 30, flexShrink: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={() => dispatch(toggleSidebar())} style={{ background: "none", border: "none", cursor: "pointer", color: textMuted, display: "flex", alignItems: "center", padding: 6, borderRadius: 8 }}
          onMouseEnter={(e) => e.currentTarget.style.background = darkMode ? "#1e293b" : "#f1f5f9"}
          onMouseLeave={(e) => e.currentTarget.style.background = "none"}>
          <HiOutlineBars3 style={{ width: 20, height: 20 }} />
        </button>

        {showBack && (
          <button onClick={handleBack} style={{ display: "flex", alignItems: "center", gap: 6, background: darkMode ? "#1e293b" : "#f1f5f9", border: "none", cursor: "pointer", color: textMuted, padding: "6px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600, transition: "all 0.15s" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = darkMode ? "#334155" : "#e2e8f0"; e.currentTarget.style.color = textPrimary; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = darkMode ? "#1e293b" : "#f1f5f9"; e.currentTarget.style.color = textMuted; }}>
            <HiOutlineArrowLeft style={{ width: 15, height: 15 }} />
            Back
          </button>
        )}

        <h1 style={{ fontSize: 17, fontWeight: 700, color: textPrimary, letterSpacing: "-0.02em" }}>
          {pageTitle || "Dashboard"}
        </h1>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {/* Search */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: 10, background: inputBg, border: `1px solid ${border}`, width: 220 }}>
          <HiOutlineMagnifyingGlass style={{ width: 15, height: 15, color: textMuted, flexShrink: 0 }} />
          <input placeholder="Search..." style={{ background: "none", border: "none", outline: "none", fontSize: 13, color: textPrimary, width: "100%" }}
            onFocus={(e) => e.currentTarget.parentElement.style.borderColor = "#2563EB"}
            onBlur={(e) => e.currentTarget.parentElement.style.borderColor = border} />
        </div>

        {/* Notifications */}
        <div style={{ position: "relative" }}>
          <button onClick={() => setNotifOpen(!notifOpen)}
            style={{ width: 38, height: 38, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", background: notifOpen ? (darkMode ? "#1e293b" : "#f1f5f9") : "none", border: `1px solid ${notifOpen ? border : "transparent"}`, cursor: "pointer", color: textMuted, position: "relative" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = darkMode ? "#1e293b" : "#f1f5f9"; e.currentTarget.style.borderColor = border; }}
            onMouseLeave={(e) => { if (!notifOpen) { e.currentTarget.style.background = "none"; e.currentTarget.style.borderColor = "transparent"; } }}>
            <HiOutlineBell style={{ width: 18, height: 18 }} />
            {unreadCount > 0 && (
              <span style={{ position: "absolute", top: 6, right: 6, width: 8, height: 8, borderRadius: "50%", background: "#F43F5E", border: `2px solid ${bg}` }} />
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <>
                <div style={{ position: "fixed", inset: 0, zIndex: 40 }} onClick={() => setNotifOpen(false)} />
                <motion.div initial={{ opacity: 0, y: -8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.96 }} transition={{ duration: 0.15 }}
                  style={{ position: "absolute", right: 0, top: "calc(100% + 8px)", width: 320, borderRadius: 16, background: bg, border: `1px solid ${border}`, boxShadow: "0 16px 48px rgba(0,0,0,0.2)", zIndex: 50, overflow: "hidden" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", borderBottom: `1px solid ${border}` }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: textPrimary }}>Notifications</span>
                    {unreadCount > 0 && (
                      <button onClick={() => dispatch(markAllNotificationsRead())} style={{ fontSize: 12, fontWeight: 600, color: "#2563EB", background: "none", border: "none", cursor: "pointer" }}>
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div style={{ maxHeight: 320, overflowY: "auto" }}>
                    {notifications.slice(0, 6).length === 0 ? (
                      <div style={{ padding: 24, textAlign: "center", color: textMuted, fontSize: 13 }}>No notifications</div>
                    ) : notifications.slice(0, 6).map((n) => (
                      <div key={n._id} style={{ padding: "12px 16px", borderBottom: `1px solid ${border}`, background: !n.isRead ? (darkMode ? "rgba(37,99,235,0.06)" : "rgba(37,99,235,0.03)") : "transparent", display: "flex", gap: 10 }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: !n.isRead ? "#2563EB" : "transparent", flexShrink: 0, marginTop: 5 }} />
                        <div>
                          <p style={{ fontSize: 13, fontWeight: 600, color: textPrimary, marginBottom: 2 }}>{n.title}</p>
                          <p style={{ fontSize: 12, color: textMuted, lineHeight: 1.5 }}>{n.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ padding: "10px 16px", borderTop: `1px solid ${border}` }}>
                    <Link to="/notifications" onClick={() => setNotifOpen(false)} style={{ fontSize: 13, fontWeight: 600, color: "#2563EB", textDecoration: "none", display: "block", textAlign: "center" }}>
                      View all notifications
                    </Link>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar */}
        <Link to="/profile" style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #2563EB, #0EA5E9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff", textDecoration: "none", flexShrink: 0, overflow: "hidden" }}>
          {user?.avatar
            ? <img src={user.avatar} alt="avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            : <span>{user?.firstName?.[0]}{user?.lastName?.[0]}</span>
          }
        </Link>
      </div>
    </header>
  );
}