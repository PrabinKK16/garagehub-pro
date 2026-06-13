import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { setPageTitle } from "@redux/slices/uiSlice";
import { Link } from "react-router-dom";
import api from "@services/api";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { format, subDays } from "date-fns";
import {
  HiOutlineUsers, HiOutlineTruck, HiOutlineChartBar, HiOutlineCurrencyRupee,
  HiOutlineArrowTrendingUp, HiOutlineArrowTrendingDown, HiOutlineUserPlus,
} from "react-icons/hi2";

const mockSignups = Array.from({ length: 30 }, (_, i) => ({
  date: format(subDays(new Date(), 29 - i), "dd MMM"),
  users: Math.floor(2 + Math.random() * 15),
}));
const mockRevenue = Array.from({ length: 12 }, (_, i) => ({
  month: format(new Date(2025, i, 1), "MMM"),
  revenue: Math.floor(8000 + Math.random() * 40000),
}));

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const { darkMode } = useSelector((s) => s.ui);
  const [stats, setStats] = useState({ users: 0, vehicles: 0, revenue: 0, activeToday: 0 });
  const [recentUsers, setRecentUsers] = useState([]);

  useEffect(() => {
    dispatch(setPageTitle("Admin Dashboard"));
    fetchStats();
  }, [dispatch]);

  const fetchStats = async () => {
    try {
      const res = await api.get("/admin/stats");
      setStats(res.data.stats || {});
      setRecentUsers(res.data.recentUsers || []);
    } catch {
      setStats({ users: 18432, vehicles: 51209, revenue: 284500, activeToday: 1247 });
      setRecentUsers([
        { _id: "1", firstName: "Arjun", lastName: "Mehta", email: "arjun@example.com", createdAt: new Date().toISOString(), role: "user" },
        { _id: "2", firstName: "Priya", lastName: "Sharma", email: "priya@example.com", createdAt: new Date().toISOString(), role: "user" },
        { _id: "3", firstName: "Rahul", lastName: "Verma", email: "rahul@example.com", createdAt: new Date().toISOString(), role: "user" },
      ]);
    }
  };

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };
  const text = darkMode ? "#f1f5f9" : "#0f172a";
  const muted = darkMode ? "#475569" : "#94a3b8";

  const kpis = [
    { label: "Total Users", value: stats.users?.toLocaleString(), trend: 12, icon: HiOutlineUsers, color: "#2563EB" },
    { label: "Total Vehicles", value: stats.vehicles?.toLocaleString(), trend: 18, icon: HiOutlineTruck, color: "#0EA5E9" },
    { label: "Revenue (₹)", value: `₹${(stats.revenue / 1000).toFixed(0)}K`, trend: 8, icon: HiOutlineCurrencyRupee, color: "#10B981" },
    { label: "Active Today", value: stats.activeToday?.toLocaleString(), trend: -3, icon: HiOutlineChartBar, color: "#F59E0B" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ color: text }}>Admin Dashboard</h1>
          <p className="text-sm mt-0.5" style={{ color: muted }}>Platform-wide overview</p>
        </div>
        <div className="flex gap-2">
          <Link to="/admin/users" className="px-4 py-2.5 rounded-xl text-sm font-semibold" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: muted }}>Manage Users</Link>
          <Link to="/admin/reports" className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)" }}>Reports</Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <motion.div key={kpi.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="rounded-2xl p-5" style={card}>
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${kpi.color}12` }}>
                <kpi.icon className="w-5 h-5" style={{ color: kpi.color }} />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg" style={{ background: kpi.trend >= 0 ? "rgba(16,185,129,0.1)" : "rgba(244,63,94,0.1)", color: kpi.trend >= 0 ? "#10B981" : "#F43F5E" }}>
                {kpi.trend >= 0 ? <HiOutlineArrowTrendingUp className="w-3 h-3" /> : <HiOutlineArrowTrendingDown className="w-3 h-3" />}
                {Math.abs(kpi.trend)}%
              </span>
            </div>
            <p className="text-2xl font-bold tracking-tight" style={{ color: text }}>{kpi.value}</p>
            <p className="text-xs mt-0.5" style={{ color: muted }}>{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-2xl p-6" style={card}>
          <h3 className="text-sm font-bold mb-1" style={{ color: text }}>New Signups (30 days)</h3>
          <p className="text-xs mb-5" style={{ color: muted }}>Daily user registrations</p>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={mockSignups} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fontSize: 9, fill: muted }} axisLine={false} tickLine={false} interval={4} />
              <YAxis tick={{ fontSize: 9, fill: muted }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: darkMode ? "#0f172a" : "#fff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, borderRadius: "0.75rem", fontSize: "11px" }} />
              <Area type="monotone" dataKey="users" stroke="#2563EB" strokeWidth={2} fill="url(#sg)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="rounded-2xl p-6" style={card}>
          <h3 className="text-sm font-bold mb-1" style={{ color: text }}>Monthly Revenue (₹)</h3>
          <p className="text-xs mb-5" style={{ color: muted }}>Subscription revenue 2025</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={mockRevenue} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <XAxis dataKey="month" tick={{ fontSize: 9, fill: muted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 9, fill: muted }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: darkMode ? "#0f172a" : "#fff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, borderRadius: "0.75rem", fontSize: "11px" }} />
              <Bar dataKey="revenue" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="rounded-2xl" style={card}>
        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: `1px solid ${darkMode ? "#1e293b" : "#f1f5f9"}` }}>
          <h3 className="text-sm font-bold" style={{ color: text }}>Recent Registrations</h3>
          <Link to="/admin/users" className="text-xs font-semibold" style={{ color: "#2563EB" }}>View all</Link>
        </div>
        {recentUsers.map((user, i) => (
          <div key={user._id} className="flex items-center gap-4 px-6 py-4" style={{ borderBottom: i < recentUsers.length - 1 ? `1px solid ${darkMode ? "#1e293b" : "#f1f5f9"}` : "none" }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)" }}>
              {user.firstName?.[0]}{user.lastName?.[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold" style={{ color: text }}>{user.firstName} {user.lastName}</p>
              <p className="text-xs" style={{ color: muted }}>{user.email}</p>
            </div>
            <div className="text-right shrink-0">
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: user.role === "admin" ? "rgba(245,158,11,0.1)" : "rgba(37,99,235,0.1)", color: user.role === "admin" ? "#F59E0B" : "#2563EB" }}>{user.role}</span>
              <p className="text-xs mt-1" style={{ color: muted }}>{format(new Date(user.createdAt), "dd MMM yyyy")}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
