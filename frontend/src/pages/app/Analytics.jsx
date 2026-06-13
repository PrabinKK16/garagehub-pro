import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { fetchVehicles } from "@redux/slices/vehicleSlice";
import { setPageTitle } from "@redux/slices/uiSlice";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { format, subMonths } from "date-fns";
import { HiOutlineArrowTrendingUp, HiOutlineArrowTrendingDown, HiOutlineCurrencyRupee, HiOutlineBeaker, HiOutlineWrenchScrewdriver, HiOutlineTruck } from "react-icons/hi2";

const months = Array.from({ length: 12 }, (_, i) => ({ month: format(subMonths(new Date(), 11 - i), "MMM"), expenses: Math.floor(2000 + Math.random() * 5000), fuel: Math.floor(1000 + Math.random() * 3000), service: Math.floor(0 + Math.random() * 2000) }));
const COLORS = ["#2563EB", "#0EA5E9", "#10B981", "#F59E0B", "#F43F5E", "#8B5CF6"];

const CustomTooltip = ({ active, payload, label, dark }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2.5 rounded-xl text-xs" style={{ background: dark ? "#0f172a" : "#ffffff", border: `1px solid ${dark ? "#1e293b" : "#e2e8f0"}`, boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }}>
      <p className="font-semibold mb-1" style={{ color: dark ? "#f1f5f9" : "#0f172a" }}>{label}</p>
      {payload.map((p) => <p key={p.name} style={{ color: p.color }}>₹{p.value?.toLocaleString()}</p>)}
    </div>
  );
};

export default function Analytics() {
  const dispatch = useDispatch();
  const { vehicles } = useSelector((s) => s.vehicle);
  const { darkMode } = useSelector((s) => s.ui);

  useEffect(() => {
    dispatch(setPageTitle("Analytics"));
    dispatch(fetchVehicles({}));
  }, [dispatch]);

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };
  const textPrimary = darkMode ? "#f1f5f9" : "#0f172a";
  const textMuted = darkMode ? "#475569" : "#94a3b8";
  const gridColor = darkMode ? "#1e293b" : "#f1f5f9";

  const kpis = [
    { label: "Total Spent YTD", value: "₹84,200", trend: -8, icon: HiOutlineCurrencyRupee, color: "#2563EB" },
    { label: "Avg Fuel Efficiency", value: "13.8 km/L", trend: 5, icon: HiOutlineBeaker, color: "#0EA5E9" },
    { label: "Service Count", value: "12", trend: 20, icon: HiOutlineWrenchScrewdriver, color: "#10B981" },
    { label: "Cost Per KM", value: "₹3.20", trend: -12, icon: HiOutlineTruck, color: "#F59E0B" },
  ];

  const categoryData = [
    { name: "Fuel", value: 38, color: "#2563EB" },
    { name: "Service", value: 28, color: "#0EA5E9" },
    { name: "Insurance", value: 18, color: "#10B981" },
    { name: "Parking", value: 8, color: "#F59E0B" },
    { name: "Other", value: 8, color: "#64748b" },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: textPrimary }}>Analytics</h1>
        <p className="text-sm mt-0.5" style={{ color: textMuted }}>Comprehensive insights across your entire garage</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <motion.div key={kpi.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="rounded-2xl p-5" style={card}>
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${kpi.color}12` }}>
                <kpi.icon className="w-5 h-5" style={{ color: kpi.color }} />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg" style={{ background: kpi.trend >= 0 ? "rgba(16,185,129,0.1)" : "rgba(244,63,94,0.1)", color: kpi.trend >= 0 ? "#10B981" : "#F43F5E" }}>
                {kpi.trend >= 0 ? <HiOutlineArrowTrendingUp className="w-3.5 h-3.5" /> : <HiOutlineArrowTrendingDown className="w-3.5 h-3.5" />}
                {Math.abs(kpi.trend)}%
              </span>
            </div>
            <p className="text-2xl font-bold tracking-tight" style={{ color: textPrimary }}>{kpi.value}</p>
            <p className="text-xs mt-0.5" style={{ color: textMuted }}>{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 rounded-2xl p-6" style={card}>
          <h3 className="text-sm font-bold mb-1" style={{ color: textPrimary }}>Monthly Expense Breakdown</h3>
          <p className="text-xs mb-5" style={{ color: textMuted }}>Last 12 months · All vehicles</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={months} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: textMuted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: textMuted }} axisLine={false} tickLine={false} />
              <Tooltip content={(props) => <CustomTooltip {...props} dark={darkMode} />} />
              <Bar dataKey="fuel" name="Fuel" stackId="a" fill="#2563EB" radius={[0, 0, 0, 0]} />
              <Bar dataKey="service" name="Service" stackId="a" fill="#0EA5E9" radius={[0, 0, 0, 0]} />
              <Bar dataKey="expenses" name="Other" stackId="a" fill="#1e293b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="rounded-2xl p-6" style={card}>
          <h3 className="text-sm font-bold mb-1" style={{ color: textPrimary }}>Cost Distribution</h3>
          <p className="text-xs mb-4" style={{ color: textMuted }}>By category</p>
          <div className="flex justify-center mb-4">
            <PieChart width={160} height={160}>
              <Pie data={categoryData} cx={80} cy={80} innerRadius={50} outerRadius={76} paddingAngle={3} dataKey="value">
                {categoryData.map((e, i) => <Cell key={i} fill={e.color} strokeWidth={0} />)}
              </Pie>
            </PieChart>
          </div>
          {categoryData.map((item) => (
            <div key={item.name} className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                <span className="text-xs" style={{ color: textMuted }}>{item.name}</span>
              </div>
              <span className="text-xs font-bold" style={{ color: textPrimary }}>{item.value}%</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="rounded-2xl p-6" style={card}>
        <h3 className="text-sm font-bold mb-1" style={{ color: textPrimary }}>Fuel Efficiency Trend</h3>
        <p className="text-xs mb-5" style={{ color: textMuted }}>Average km/L · Last 12 months</p>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={months.map((m) => ({ ...m, eff: parseFloat((11 + Math.random() * 5).toFixed(1)) }))} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="effGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: textMuted }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: textMuted }} axisLine={false} tickLine={false} />
            <Tooltip content={(props) => <CustomTooltip {...props} dark={darkMode} />} />
            <Area type="monotone" dataKey="eff" name="km/L" stroke="#10B981" strokeWidth={2.5} fill="url(#effGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
