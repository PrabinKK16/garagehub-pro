import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { toggleSidebar } from "@redux/slices/uiSlice";
import { logout } from "@redux/slices/authSlice";
import {
  HiOutlineSquares2X2,
  HiOutlineTruck,
  HiOutlineWrenchScrewdriver,
  HiOutlineBeaker,
  HiOutlineCreditCard,
  HiOutlineBell,
  HiOutlineShieldCheck,
  HiOutlineDocumentText,
  HiOutlineChartBarSquare,
  HiOutlineUser,
  HiOutlineCog6Tooth,
  HiOutlineArrowLeftOnRectangle,
  HiOutlineChevronLeft,
  HiOutlineChevronDoubleLeft,
} from "react-icons/hi2";
import { RiCarLine } from "react-icons/ri";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: HiOutlineSquares2X2 },
  { label: "My Garage", href: "/garage", icon: HiOutlineTruck },
  { label: "Analytics", href: "/analytics", icon: HiOutlineChartBarSquare },
  { label: "Reminders", href: "/reminders", icon: HiOutlineBell },
  { label: "Notifications", href: "/notifications", icon: HiOutlineBell },
];

const VEHICLE_ITEMS = [
  { label: "Service History", href: null, icon: HiOutlineWrenchScrewdriver, param: "service" },
  { label: "Fuel Log", href: null, icon: HiOutlineBeaker, param: "fuel" },
  { label: "Expenses", href: null, icon: HiOutlineCreditCard, param: "expenses" },
  { label: "Insurance", href: null, icon: HiOutlineShieldCheck, param: "insurance" },
  { label: "Documents", href: null, icon: HiOutlineDocumentText, param: "documents" },
];

const BOTTOM_ITEMS = [
  { label: "Profile", href: "/profile", icon: HiOutlineUser },
  { label: "Settings", href: "/settings", icon: HiOutlineCog6Tooth },
];

function SidebarItem({ item, collapsed, showTooltip, setShowTooltip }) {
  return (
    <div className="relative group">
      <NavLink
        to={item.href}
        className={({ isActive }) =>
          [
            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer",
            isActive
              ? "text-white"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200",
          ].join(" ")
        }
        style={({ isActive }) =>
          isActive
            ? { background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)", boxShadow: "0 4px 14px rgba(37,99,235,0.3)" }
            : {}
        }
      >
        <item.icon className="w-5 h-5 shrink-0" />
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2 }}
              className="whitespace-nowrap overflow-hidden"
            >
              {item.label}
            </motion.span>
          )}
        </AnimatePresence>
      </NavLink>
      {collapsed && (
        <div
          className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 z-50"
          style={{
            background: "#1e293b",
            color: "#f1f5f9",
            boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
          }}
        >
          {item.label}
        </div>
      )}
    </div>
  );
}

export default function AppSidebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { sidebarCollapsed, darkMode } = useSelector((s) => s.ui);
  const { user } = useSelector((s) => s.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <aside
      className="fixed top-0 left-0 bottom-0 z-40 flex flex-col transition-all duration-300"
      style={{
        width: sidebarCollapsed ? "72px" : "256px",
        background: darkMode ? "#0f172a" : "#ffffff",
        borderRight: darkMode ? "1px solid #1e293b" : "1px solid #e2e8f0",
        boxShadow: "4px 0 24px rgba(0,0,0,0.06)",
      }}
    >
      <div
        className="flex items-center justify-between h-16 px-4 border-b shrink-0"
        style={{ borderColor: darkMode ? "#1e293b" : "#e2e8f0" }}
      >
        <Link to="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)" }}
          >
            <RiCarLine className="w-4.5 h-4.5 text-white" />
          </div>
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className="text-sm font-bold tracking-tight whitespace-nowrap overflow-hidden"
                style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}
              >
                GarageHub Pro
              </motion.span>
            )}
          </AnimatePresence>
        </Link>

        <button
          onClick={() => dispatch(toggleSidebar())}
          className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0"
          style={{ color: darkMode ? "#64748b" : "#94a3b8", background: darkMode ? "#1e293b" : "#f1f5f9" }}
        >
          <motion.span animate={{ rotate: sidebarCollapsed ? 180 : 0 }} transition={{ duration: 0.25 }}>
            <HiOutlineChevronLeft className="w-4 h-4" />
          </motion.span>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-4 flex flex-col gap-1">
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs font-semibold uppercase tracking-wider px-3 mb-1"
              style={{ color: darkMode ? "#334155" : "#cbd5e1" }}
            >
              Main
            </motion.p>
          )}
        </AnimatePresence>

        {NAV_ITEMS.map((item) => (
          <SidebarItem key={item.href} item={item} collapsed={sidebarCollapsed} />
        ))}

        <div
          className="my-3 border-t"
          style={{ borderColor: darkMode ? "#1e293b" : "#f1f5f9" }}
        />

        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs font-semibold uppercase tracking-wider px-3 mb-1"
              style={{ color: darkMode ? "#334155" : "#cbd5e1" }}
            >
              Account
            </motion.p>
          )}
        </AnimatePresence>

        {BOTTOM_ITEMS.map((item) => (
          <SidebarItem key={item.href} item={item} collapsed={sidebarCollapsed} />
        ))}
      </nav>

      <div
        className="px-3 py-4 border-t shrink-0"
        style={{ borderColor: darkMode ? "#1e293b" : "#e2e8f0" }}
      >
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl mb-2"
              style={{ background: darkMode ? "#1e293b" : "#f8fafc" }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                style={{ background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)" }}
              >
                {user?.firstName?.[0] || "U"}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-semibold truncate" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs truncate" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>
                  {user?.email}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative group">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer"
            style={{ color: darkMode ? "#64748b" : "#94a3b8" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(244,63,94,0.08)";
              e.currentTarget.style.color = "#F43F5E";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "";
              e.currentTarget.style.color = darkMode ? "#64748b" : "#94a3b8";
            }}
          >
            <HiOutlineArrowLeftOnRectangle className="w-5 h-5 shrink-0" />
            <AnimatePresence>
              {!sidebarCollapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2 }}
                  className="whitespace-nowrap overflow-hidden"
                >
                  Sign out
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          {sidebarCollapsed && (
            <div
              className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 z-50"
              style={{ background: "#1e293b", color: "#f1f5f9", boxShadow: "0 4px 16px rgba(0,0,0,0.2)" }}
            >
              Sign out
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

function Link({ to, children, className }) {
  const NavLinkComponent = NavLink;
  return (
    <NavLinkComponent to={to} className={className} end>
      {children}
    </NavLinkComponent>
  );
}
