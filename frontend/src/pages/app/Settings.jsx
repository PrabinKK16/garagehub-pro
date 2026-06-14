import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { toggleDarkMode } from "@redux/slices/uiSlice";
import { logout } from "@redux/slices/authSlice";
import { useNavigate } from "react-router-dom";
import { HiOutlineMoon, HiOutlineSun, HiOutlineArrowLeftOnRectangle, HiOutlineTrash } from "react-icons/hi2";

export default function Settings() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { darkMode } = useSelector((s) => s.ui);

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, borderRadius: 16, overflow: "hidden" };
  const text = darkMode ? "#f1f5f9" : "#0f172a";
  const muted = darkMode ? "#475569" : "#94a3b8";
  const rowBorder = darkMode ? "#1e293b" : "#f1f5f9";

  const handleLogout = () => { dispatch(logout()); navigate("/"); };

  const sections = [
    {
      title: "Appearance",
      items: [{ icon: darkMode ? HiOutlineSun : HiOutlineMoon, label: "Dark Mode", desc: `Currently ${darkMode ? "enabled" : "disabled"}`, color: "#2563EB", action: () => dispatch(toggleDarkMode()), actionLabel: darkMode ? "Disable" : "Enable", danger: false }],
    },
    {
      title: "Account",
      items: [{ icon: HiOutlineArrowLeftOnRectangle, label: "Sign Out", desc: "Sign out of your account", color: "#F43F5E", action: handleLogout, actionLabel: "Sign Out", danger: false }],
    },
  ];

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: text, letterSpacing: "-0.03em" }}>Settings</h1>
        <p style={{ fontSize: 14, color: muted, marginTop: 4 }}>Manage your account preferences</p>
      </div>

      {sections.map((section, si) => (
        <motion.div key={section.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: si * 0.06 }} style={card}>
          <div style={{ padding: "12px 20px", borderBottom: `1px solid ${rowBorder}` }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: muted, textTransform: "uppercase", letterSpacing: "0.08em" }}>{section.title}</p>
          </div>
          {section.items.map((item, ii) => (
            <div key={item.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: ii < section.items.length - 1 ? `1px solid ${rowBorder}` : "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 38, height: 38, borderRadius: 11, background: `${item.color}12`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <item.icon style={{ width: 18, height: 18, color: item.color }} />
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: text }}>{item.label}</p>
                  <p style={{ fontSize: 12, color: muted }}>{item.desc}</p>
                </div>
              </div>
              <button onClick={item.action} style={{ padding: "7px 16px", borderRadius: 10, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 700, background: `${item.color}12`, color: item.color }}>
                {item.actionLabel}
              </button>
            </div>
          ))}
        </motion.div>
      ))}

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        style={{ padding: 20, borderRadius: 16, background: "rgba(244,63,94,0.05)", border: "1px solid rgba(244,63,94,0.15)" }}>
        <p style={{ fontSize: 15, fontWeight: 700, color: "#F43F5E", marginBottom: 6 }}>Danger Zone</p>
        <p style={{ fontSize: 13, color: muted, marginBottom: 16 }}>These actions are permanent and cannot be undone.</p>
        <button style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 18px", borderRadius: 10, border: "none", cursor: "pointer", fontSize: 14, fontWeight: 700, background: "rgba(244,63,94,0.1)", color: "#F43F5E" }}>
          <HiOutlineTrash style={{ width: 16, height: 16 }} /> Delete Account
        </button>
      </motion.div>
    </div>
  );
}
