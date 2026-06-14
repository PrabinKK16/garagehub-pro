import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { fetchNotifications, markNotificationRead, markAllNotificationsRead, deleteNotification } from "@redux/slices/notificationSlice";
import { setPageTitle } from "@redux/slices/uiSlice";
import { format } from "date-fns";
import { HiOutlineBell, HiOutlineCheckCircle, HiOutlineTrash, HiOutlineExclamationTriangle, HiOutlineInformationCircle } from "react-icons/hi2";

const TYPE = { warning: { icon: HiOutlineExclamationTriangle, color: "#F59E0B" }, danger: { icon: HiOutlineExclamationTriangle, color: "#F43F5E" }, success: { icon: HiOutlineCheckCircle, color: "#10B981" }, info: { icon: HiOutlineInformationCircle, color: "#06B6D4" } };

export default function Notifications() {
  const dispatch = useDispatch();
  const { notifications, unreadCount, isLoading } = useSelector((s) => s.notification);
  const { darkMode } = useSelector((s) => s.ui);
  useEffect(() => { dispatch(setPageTitle("Notifications")); dispatch(fetchNotifications({ limit: 50 })); }, [dispatch]);

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };
  const text = darkMode ? "#f1f5f9" : "#0f172a";
  const muted = darkMode ? "#475569" : "#94a3b8";

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: text, letterSpacing: "-0.03em" }}>Notifications</h1>
          <p style={{ fontSize: 14, color: muted, marginTop: 4 }}>{unreadCount} unread</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={() => dispatch(markAllNotificationsRead())} style={{ fontSize: 13, fontWeight: 700, color: "#2563EB", background: "rgba(37,99,235,0.08)", border: "none", padding: "8px 16px", borderRadius: 10, cursor: "pointer" }}>
            Mark all read
          </button>
        )}
      </div>

      {isLoading ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[1,2,3,4,5].map(i => <div key={i} style={{ height: 88, borderRadius: 16, background: darkMode ? "#1e293b" : "#f1f5f9" }} />)}
        </div>
      ) : notifications.length === 0 ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 0", gap: 14 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "rgba(37,99,235,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <HiOutlineBell style={{ width: 32, height: 32, color: "#2563EB" }} />
          </div>
          <p style={{ fontSize: 16, fontWeight: 700, color: text }}>All caught up!</p>
          <p style={{ fontSize: 14, color: muted }}>No notifications right now</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {notifications.map((n, i) => {
            const cfg = TYPE[n.type] || TYPE.info;
            const Icon = cfg.icon;
            return (
              <motion.div key={n._id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                onClick={() => { if (!n.isRead) dispatch(markNotificationRead(n._id)); }}
                style={{ display: "flex", gap: 14, padding: 16, borderRadius: 14, cursor: "pointer", transition: "all 0.15s", ...card, background: !n.isRead ? (darkMode ? "rgba(37,99,235,0.06)" : "rgba(37,99,235,0.03)") : (darkMode ? "#0f172a" : "#ffffff") }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: `${cfg.color}12`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon style={{ width: 20, height: 20, color: cfg.color }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 14, fontWeight: 600, color: text, marginBottom: 3 }}>{n.title}</p>
                  <p style={{ fontSize: 13, color: muted, lineHeight: 1.5 }}>{n.message}</p>
                  <p style={{ fontSize: 11, color: darkMode ? "#334155" : "#cbd5e1", marginTop: 6 }}>{format(new Date(n.createdAt), "dd MMM yyyy · hh:mm a")}</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                  {!n.isRead && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#2563EB" }} />}
                  <button onClick={(e) => { e.stopPropagation(); dispatch(deleteNotification(n._id)); }} style={{ width: 30, height: 30, borderRadius: 8, background: "rgba(244,63,94,0.08)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#F43F5E" }}>
                    <HiOutlineTrash style={{ width: 14, height: 14 }} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
