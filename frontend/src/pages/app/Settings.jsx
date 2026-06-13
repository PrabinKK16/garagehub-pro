import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { toggleDarkMode } from "@redux/slices/uiSlice";
import { logout } from "@redux/slices/authSlice";
import { useNavigate } from "react-router-dom";
import { HiOutlineMoon, HiOutlineSun, HiOutlineBell, HiOutlineShieldCheck, HiOutlineTrash, HiOutlineArrowLeftOnRectangle } from "react-icons/hi2";

export default function Settings() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { darkMode } = useSelector((s) => s.ui);
  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };
  const textPrimary = darkMode ? "#f1f5f9" : "#0f172a";
  const textMuted = darkMode ? "#475569" : "#94a3b8";

  const handleLogout = () => { dispatch(logout()); navigate("/"); };

  const sections = [
    {
      title: "Appearance",
      items: [{
        icon: darkMode ? HiOutlineSun : HiOutlineMoon,
        label: "Dark Mode",
        desc: `Currently ${darkMode ? "enabled" : "disabled"}`,
        action: () => dispatch(toggleDarkMode()),
        actionLabel: darkMode ? "Disable" : "Enable",
        color: "#2563EB",
      }],
    },
    {
      title: "Account",
      items: [
        { icon: HiOutlineArrowLeftOnRectangle, label: "Sign Out", desc: "Sign out of your account", action: handleLogout, actionLabel: "Sign Out", color: "#F43F5E", danger: true },
      ],
    },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: textPrimary }}>Settings</h1>
        <p className="text-sm mt-0.5" style={{ color: textMuted }}>Manage your preferences</p>
      </motion.div>

      {sections.map((section, si) => (
        <motion.div key={section.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: si * 0.06 }} className="rounded-2xl overflow-hidden" style={card}>
          <div className="px-5 py-3.5" style={{ borderBottom: `1px solid ${darkMode ? "#1e293b" : "#f1f5f9"}` }}>
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: textMuted }}>{section.title}</p>
          </div>
          {section.items.map((item, ii) => (
            <div key={item.label} className="flex items-center justify-between px-5 py-4" style={{ borderBottom: ii < section.items.length - 1 ? `1px solid ${darkMode ? "#1e293b" : "#f1f5f9"}` : "none" }}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${item.color}12` }}>
                  <item.icon className="w-4.5 h-4.5" style={{ color: item.color }} />
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: textPrimary }}>{item.label}</p>
                  <p className="text-xs" style={{ color: textMuted }}>{item.desc}</p>
                </div>
              </div>
              <button onClick={item.action} className="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all" style={{ background: item.danger ? "rgba(244,63,94,0.1)" : `${item.color}12`, color: item.danger ? "#F43F5E" : item.color }}>
                {item.actionLabel}
              </button>
            </div>
          ))}
        </motion.div>
      ))}

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="rounded-2xl p-5" style={{ background: "rgba(244,63,94,0.05)", border: "1px solid rgba(244,63,94,0.15)" }}>
        <h3 className="text-sm font-bold mb-1" style={{ color: "#F43F5E" }}>Danger Zone</h3>
        <p className="text-xs mb-4" style={{ color: textMuted }}>These actions are permanent and cannot be undone.</p>
        <button className="px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer" style={{ background: "rgba(244,63,94,0.1)", color: "#F43F5E" }}>
          Delete Account
        </button>
      </motion.div>
    </div>
  );
}
