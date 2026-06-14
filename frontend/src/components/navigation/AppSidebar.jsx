import { NavLink, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { toggleSidebar } from "@redux/slices/uiSlice";
import { logout } from "@redux/slices/authSlice";
import {
  HiOutlineSquares2X2, HiOutlineTruck, HiOutlineChartBarSquare,
  HiOutlineBell, HiOutlineUser, HiOutlineCog6Tooth,
  HiOutlineArrowLeftOnRectangle, HiOutlineChevronLeft,
} from "react-icons/hi2";
import { RiCarLine } from "react-icons/ri";

const NAV = [
  { label: "Dashboard", href: "/dashboard", icon: HiOutlineSquares2X2 },
  { label: "My Garage", href: "/garage", icon: HiOutlineTruck },
  { label: "Analytics", href: "/analytics", icon: HiOutlineChartBarSquare },
  { label: "Reminders", href: "/reminders", icon: HiOutlineBell },
  { label: "Notifications", href: "/notifications", icon: HiOutlineBell },
];

const BOTTOM = [
  { label: "Profile", href: "/profile", icon: HiOutlineUser },
  { label: "Settings", href: "/settings", icon: HiOutlineCog6Tooth },
];

const grad = "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)";

export default function AppSidebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { sidebarCollapsed, darkMode } = useSelector((s) => s.ui);
  const { user } = useSelector((s) => s.auth);
  const [tooltip, setTooltip] = useState(null);

  const bg = darkMode ? "#0f172a" : "#ffffff";
  const border = darkMode ? "#1e293b" : "#e2e8f0";
  const textMuted = darkMode ? "#475569" : "#94a3b8";
  const textPrimary = darkMode ? "#f1f5f9" : "#0f172a";
  const hoverBg = darkMode ? "rgba(30,41,59,0.6)" : "rgba(241,245,249,0.8)";
  const w = sidebarCollapsed ? 72 : 256;

  const handleLogout = () => { dispatch(logout()); navigate("/"); };

  return (
    <aside style={{
      position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 40,
      width: w, background: bg,
      borderRight: `1px solid ${border}`,
      boxShadow: "4px 0 24px rgba(0,0,0,0.06)",
      display: "flex", flexDirection: "column",
      transition: "width 0.3s ease",
    }}>
      {/* Header */}
      <div style={{ height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", borderBottom: `1px solid ${border}`, flexShrink: 0 }}>
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, overflow: "hidden", textDecoration: "none" }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: grad, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <RiCarLine style={{ width: 17, height: 17, color: "#fff" }} />
                </div>
                <span style={{ fontSize: 15, fontWeight: 800, color: textPrimary, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>GarageHub Pro</span>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
        {sidebarCollapsed && (
          <Link to="/" style={{ width: 32, height: 32, borderRadius: 9, background: grad, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto", textDecoration: "none" }}>
            <RiCarLine style={{ width: 17, height: 17, color: "#fff" }} />
          </Link>
        )}
        {!sidebarCollapsed && (
          <button onClick={() => dispatch(toggleSidebar())} style={{ width: 28, height: 28, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", background: "none", border: "none", cursor: "pointer", color: textMuted, flexShrink: 0 }}
            onMouseEnter={(e) => e.currentTarget.style.background = hoverBg}
            onMouseLeave={(e) => e.currentTarget.style.background = "none"}>
            <HiOutlineChevronLeft style={{ width: 16, height: 16 }} />
          </button>
        )}
      </div>

      {/* Nav items */}
      <nav style={{ flex: 1, overflowY: "auto", padding: "12px 8px" }}>
        {NAV.map((item) => (
          <div key={item.href} style={{ position: "relative" }}
            onMouseEnter={() => sidebarCollapsed && setTooltip(item.label)}
            onMouseLeave={() => setTooltip(null)}>
            <NavLink to={item.href} style={({ isActive }) => ({
              display: "flex", alignItems: "center", gap: 12,
              padding: sidebarCollapsed ? "10px 0" : "10px 12px",
              justifyContent: sidebarCollapsed ? "center" : "flex-start",
              borderRadius: 12, marginBottom: 2, textDecoration: "none",
              fontWeight: 500, fontSize: 14,
              background: isActive ? grad : "transparent",
              color: isActive ? "#fff" : textMuted,
              boxShadow: isActive ? "0 4px 14px rgba(37,99,235,0.3)" : "none",
              transition: "all 0.15s",
            })}
              onMouseEnter={(e) => { if (!e.currentTarget.style.boxShadow.includes("rgba(37")) e.currentTarget.style.background = hoverBg; }}
              onMouseLeave={(e) => { if (!e.currentTarget.style.boxShadow.includes("rgba(37")) e.currentTarget.style.background = "transparent"; }}>
              <item.icon style={{ width: 20, height: 20, flexShrink: 0 }} />
              {!sidebarCollapsed && <span style={{ whiteSpace: "nowrap", overflow: "hidden" }}>{item.label}</span>}
            </NavLink>
            {/* Tooltip */}
            {sidebarCollapsed && tooltip === item.label && (
              <div style={{ position: "absolute", left: "100%", top: "50%", transform: "translateY(-50%)", marginLeft: 12, padding: "6px 12px", borderRadius: 8, background: darkMode ? "#1e293b" : "#0f172a", color: "#f1f5f9", fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", pointerEvents: "none", zIndex: 100, boxShadow: "0 4px 16px rgba(0,0,0,0.2)" }}>
                {item.label}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ padding: "8px 8px 12px", borderTop: `1px solid ${border}` }}>
        {BOTTOM.map((item) => (
          <NavLink key={item.href} to={item.href} style={({ isActive }) => ({
            display: "flex", alignItems: "center", gap: 12,
            padding: sidebarCollapsed ? "10px 0" : "10px 12px",
            justifyContent: sidebarCollapsed ? "center" : "flex-start",
            borderRadius: 12, marginBottom: 2, textDecoration: "none",
            fontWeight: 500, fontSize: 14,
            background: isActive ? grad : "transparent",
            color: isActive ? "#fff" : textMuted,
            transition: "all 0.15s",
          })}>
            <item.icon style={{ width: 20, height: 20, flexShrink: 0 }} />
            {!sidebarCollapsed && <span>{item.label}</span>}
          </NavLink>
        ))}

        {/* User + logout */}
        {!sidebarCollapsed && (
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 12, marginTop: 4, background: darkMode ? "rgba(30,41,59,0.4)" : "rgba(241,245,249,0.8)" }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#fff", flexShrink: 0 }}>
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: textPrimary, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user?.firstName} {user?.lastName}</div>
              <div style={{ fontSize: 11, color: textMuted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user?.email}</div>
            </div>
            <button onClick={handleLogout} style={{ background: "none", border: "none", cursor: "pointer", color: textMuted, padding: 4, borderRadius: 6, display: "flex" }}
              onMouseEnter={(e) => e.currentTarget.style.color = "#F43F5E"}
              onMouseLeave={(e) => e.currentTarget.style.color = textMuted}>
              <HiOutlineArrowLeftOnRectangle style={{ width: 16, height: 16 }} />
            </button>
          </div>
        )}

        {sidebarCollapsed && (
          <button onClick={() => dispatch(toggleSidebar())} style={{ width: "100%", padding: "10px 0", display: "flex", justifyContent: "center", background: "none", border: "none", cursor: "pointer", color: textMuted, borderRadius: 12 }}
            onMouseEnter={(e) => e.currentTarget.style.background = hoverBg}
            onMouseLeave={(e) => e.currentTarget.style.background = "none"}>
            <HiOutlineChevronLeft style={{ width: 18, height: 18, transform: "rotate(180deg)" }} />
          </button>
        )}
      </div>
    </aside>
  );
}