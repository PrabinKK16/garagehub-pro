import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { fetchVehicles } from "@redux/slices/vehicleSlice";
import { fetchAllReminders } from "@redux/slices/reminderSlice";
import { setPageTitle } from "@redux/slices/uiSlice";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { format, subMonths, differenceInDays } from "date-fns";
import {
  HiOutlineTruck, HiOutlineCurrencyRupee, HiOutlineBeaker, HiOutlineBell,
  HiOutlinePlus, HiOutlineWrenchScrewdriver, HiOutlineShieldCheck, HiOutlineArrowTrendingUp,
} from "react-icons/hi2";
import { RiCarLine } from "react-icons/ri";

const grad = "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)";
const months = Array.from({ length: 7 }, (_, i) => ({
  month: format(subMonths(new Date(), 6 - i), "MMM"),
  cost: Math.floor(2000 + Math.random() * 4000),
}));
const pieData = [
  { name: "Fuel", value: 38, color: "#2563EB" },
  { name: "Service", value: 28, color: "#0EA5E9" },
  { name: "Insurance", value: 18, color: "#10B981" },
  { name: "Other", value: 16, color: "#334155" },
];

export default function Dashboard() {
  const dispatch = useDispatch();
  const { vehicles } = useSelector((s) => s.vehicle);
  const { allReminders } = useSelector((s) => s.reminder);
  const { darkMode } = useSelector((s) => s.ui);

  useEffect(() => {
    dispatch(setPageTitle("Dashboard"));
    dispatch(fetchVehicles({ limit: 5 }));
    dispatch(fetchAllReminders({ status: "pending" }));
  }, [dispatch]);

  const bg = darkMode ? "#020617" : "#f8fafc";
  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, borderRadius: 16 };
  const text = darkMode ? "#f1f5f9" : "#0f172a";
  const muted = darkMode ? "#475569" : "#94a3b8";
  const sub = darkMode ? "#334155" : "#cbd5e1";

  const kpis = [
    { label: "Total Vehicles", value: vehicles.length || 0, icon: HiOutlineTruck, color: "#2563EB", trend: "+2 this month" },
    { label: "Monthly Spend", value: "₹8,240", icon: HiOutlineCurrencyRupee, color: "#0EA5E9", trend: "-5% vs last month" },
    { label: "Avg Fuel Efficiency", value: "14.2 km/L", icon: HiOutlineBeaker, color: "#10B981", trend: "+8% improved" },
    { label: "Pending Reminders", value: allReminders?.filter(r => !r.isCompleted).length || 0, icon: HiOutlineBell, color: "#F59E0B", trend: "Due this week" },
  ];

  const quickActions = [
    { label: "Add Vehicle", href: "/garage/add", icon: HiOutlinePlus, color: "#2563EB" },
    { label: "Log Service", href: "/garage", icon: HiOutlineWrenchScrewdriver, color: "#0EA5E9" },
    { label: "Log Fuel", href: "/garage", icon: HiOutlineBeaker, color: "#10B981" },
    { label: "Insurance", href: "/garage", icon: HiOutlineShieldCheck, color: "#F59E0B" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: text, letterSpacing: "-0.03em" }}>Dashboard</h1>
        <p style={{ fontSize: 14, color: muted, marginTop: 4 }}>Welcome back! Here's your garage overview.</p>
      </motion.div>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {kpis.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            style={{ ...card, padding: 20 }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: `${k.color}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <k.icon style={{ width: 20, height: 20, color: k.color }} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#10B981", background: "rgba(16,185,129,0.1)", padding: "3px 8px", borderRadius: 6, display: "flex", alignItems: "center", gap: 3 }}>
                <HiOutlineArrowTrendingUp style={{ width: 12, height: 12 }} />
              </span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: text, letterSpacing: "-0.03em", marginBottom: 4 }}>{k.value}</div>
            <div style={{ fontSize: 13, color: muted, marginBottom: 4 }}>{k.label}</div>
            <div style={{ fontSize: 11, color: sub }}>{k.trend}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 16 }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ ...card, padding: 24 }}>
          <div style={{ marginBottom: 20 }}>
            <p style={{ fontSize: 15, fontWeight: 700, color: text }}>Fuel Cost Trend</p>
            <p style={{ fontSize: 12, color: muted }}>Last 7 months · All vehicles</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={months} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: muted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: muted }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: darkMode ? "#0f172a" : "#fff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, borderRadius: 10, fontSize: 12 }} />
              <Area type="monotone" dataKey="cost" stroke="#2563EB" strokeWidth={2.5} fill="url(#cg)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} style={{ ...card, padding: 24 }}>
          <p style={{ fontSize: 15, fontWeight: 700, color: text, marginBottom: 4 }}>Expense Breakdown</p>
          <p style={{ fontSize: 12, color: muted, marginBottom: 16 }}>By category this month</p>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
            <PieChart width={120} height={120}>
              <Pie data={pieData} cx={60} cy={60} innerRadius={36} outerRadius={56} paddingAngle={3} dataKey="value">
                {pieData.map((e, i) => <Cell key={i} fill={e.color} strokeWidth={0} />)}
              </Pie>
            </PieChart>
          </div>
          {pieData.map((d) => (
            <div key={d.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: d.color }} />
                <span style={{ fontSize: 13, color: muted }}>{d.name}</span>
              </div>
              <span style={{ fontSize: 13, fontWeight: 700, color: text }}>{d.value}%</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        {/* Quick Actions */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ ...card, padding: 24 }}>
          <p style={{ fontSize: 15, fontWeight: 700, color: text, marginBottom: 16 }}>Quick Actions</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {quickActions.map((a) => (
              <Link key={a.label} to={a.href} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: 12, background: `${a.color}10`, border: `1px solid ${a.color}20`, textDecoration: "none", transition: "all 0.15s" }}
                onMouseEnter={(e) => e.currentTarget.style.background = `${a.color}20`}
                onMouseLeave={(e) => e.currentTarget.style.background = `${a.color}10`}>
                <a.icon style={{ width: 18, height: 18, color: a.color, flexShrink: 0 }} />
                <span style={{ fontSize: 13, fontWeight: 600, color: a.color }}>{a.label}</span>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Vehicles */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} style={{ ...card, padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <p style={{ fontSize: 15, fontWeight: 700, color: text }}>My Vehicles</p>
            <Link to="/garage" style={{ fontSize: 12, fontWeight: 600, color: "#2563EB", textDecoration: "none" }}>View all</Link>
          </div>
          {vehicles.length === 0 ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "24px 0", gap: 10 }}>
              <RiCarLine style={{ width: 32, height: 32, color: muted }} />
              <p style={{ fontSize: 13, color: muted }}>No vehicles yet</p>
              <Link to="/garage/add" style={{ fontSize: 13, fontWeight: 600, color: "#2563EB", textDecoration: "none" }}>+ Add vehicle</Link>
            </div>
          ) : vehicles.slice(0, 3).map((v) => (
            <Link key={v._id} to={`/garage/${v._id}`} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: `1px solid ${darkMode ? "#1e293b" : "#f1f5f9"}`, textDecoration: "none" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #0f172a, #1e293b)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <RiCarLine style={{ width: 18, height: 18, color: "#2563EB" }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{v.name || `${v.make} ${v.model}`}</p>
                <p style={{ fontSize: 11, color: muted }}>{v.year} · {v.registrationNumber}</p>
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#10B981" }}>{v.healthScore || 85}</span>
            </Link>
          ))}
        </motion.div>

        {/* Reminders */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ ...card, padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <p style={{ fontSize: 15, fontWeight: 700, color: text }}>Upcoming</p>
            <Link to="/reminders" style={{ fontSize: 12, fontWeight: 600, color: "#2563EB", textDecoration: "none" }}>View all</Link>
          </div>
          {(allReminders || []).filter(r => !r.isCompleted).slice(0, 4).length === 0 ? (
            <p style={{ fontSize: 13, color: muted, textAlign: "center", padding: "24px 0" }}>No pending reminders</p>
          ) : (allReminders || []).filter(r => !r.isCompleted).slice(0, 4).map((r) => {
            const days = differenceInDays(new Date(r.dueDate), new Date());
            const color = days < 0 ? "#F43F5E" : days <= 7 ? "#F59E0B" : "#10B981";
            return (
              <div key={r._id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: `1px solid ${darkMode ? "#1e293b" : "#f1f5f9"}` }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: color, flexShrink: 0 }} />
                <span style={{ flex: 1, fontSize: 13, color: text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.title}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color, flexShrink: 0 }}>{days < 0 ? "Overdue" : days === 0 ? "Today" : `${days}d`}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
