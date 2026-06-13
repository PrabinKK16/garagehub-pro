import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { fetchNotifications, markNotificationRead, markAllNotificationsRead, deleteNotification } from "@redux/slices/notificationSlice";
import { setPageTitle } from "@redux/slices/uiSlice";
import { format } from "date-fns";
import { HiOutlineBell, HiOutlineCheckCircle, HiOutlineTrash, HiOutlineExclamationTriangle, HiOutlineInformationCircle } from "react-icons/hi2";

const TYPE_CONFIG = {
  warning: { icon: HiOutlineExclamationTriangle, color: "#F59E0B" },
  danger: { icon: HiOutlineExclamationTriangle, color: "#F43F5E" },
  success: { icon: HiOutlineCheckCircle, color: "#10B981" },
  info: { icon: HiOutlineInformationCircle, color: "#06B6D4" },
};

export default function Notifications() {
  const dispatch = useDispatch();
  const { notifications, unreadCount, isLoading } = useSelector((s) => s.notification);
  const { darkMode } = useSelector((s) => s.ui);

  useEffect(() => {
    dispatch(setPageTitle("Notifications"));
    dispatch(fetchNotifications({ limit: 50 }));
  }, [dispatch]);

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };
  const textPrimary = darkMode ? "#f1f5f9" : "#0f172a";
  const textMuted = darkMode ? "#475569" : "#94a3b8";

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ color: textPrimary }}>Notifications</h1>
          <p className="text-sm mt-0.5" style={{ color: textMuted }}>{unreadCount} unread</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={() => dispatch(markAllNotificationsRead())} className="text-sm font-semibold px-4 py-2 rounded-xl cursor-pointer transition-all" style={{ background: "rgba(37,99,235,0.08)", color: "#2563EB" }}>
            Mark all read
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3">{[1,2,3,4,5].map(i => <div key={i} className="skeleton rounded-2xl h-20" />)}</div>
      ) : notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "rgba(37,99,235,0.08)" }}>
            <HiOutlineBell className="w-8 h-8" style={{ color: "#2563EB" }} />
          </div>
          <div className="text-center">
            <p className="text-sm font-bold" style={{ color: textPrimary }}>All caught up!</p>
            <p className="text-xs mt-1" style={{ color: textMuted }}>No notifications right now</p>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          {notifications.map((notif, i) => {
            const config = TYPE_CONFIG[notif.type] || TYPE_CONFIG.info;
            const Icon = config.icon;
            return (
              <motion.div key={notif._id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                className="flex items-start gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-150"
                style={{ ...card, background: !notif.isRead ? (darkMode ? "rgba(37,99,235,0.06)" : "rgba(37,99,235,0.03)") : (darkMode ? "#0f172a" : "#ffffff") }}
                onClick={() => { if (!notif.isRead) dispatch(markNotificationRead(notif._id)); }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5" style={{ background: `${config.color}12` }}>
                  <Icon className="w-5 h-5" style={{ color: config.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold" style={{ color: textPrimary }}>{notif.title}</p>
                  <p className="text-xs mt-0.5 leading-relaxed" style={{ color: textMuted }}>{notif.message}</p>
                  <p className="text-xs mt-1.5" style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>{format(new Date(notif.createdAt), "dd MMM yyyy · hh:mm a")}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {!notif.isRead && <div className="w-2 h-2 rounded-full mt-1" style={{ background: "#2563EB" }} />}
                  <button onClick={(e) => { e.stopPropagation(); dispatch(deleteNotification(notif._id)); }} className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer" style={{ background: "rgba(244,63,94,0.08)", color: "#F43F5E" }}>
                    <HiOutlineTrash className="w-3.5 h-3.5" />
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
