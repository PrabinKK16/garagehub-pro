import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { setPageTitle } from "@redux/slices/uiSlice";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { format, subMonths } from "date-fns";
import { HiOutlineArrowTrendingUp, HiOutlineArrowTrendingDown, HiOutlineCurrencyRupee, HiOutlineBeaker, HiOutlineWrenchScrewdriver, HiOutlineTruck } from "react-icons/hi2";

const months = Array.from({ length: 12 }, (_, i) => ({ month: format(subMonths(new Date(), 11 - i), "MMM"), expenses: Math.floor(2000 + Math.random() * 5000), fuel: Math.floor(1000 + Math.random() * 3000), service: Math.floor(Math.random() * 2000) }));
const catData = [{ name: "Fuel", value: 38, color: "#2563EB" }, { name: "Service", value: 28, color: "#0EA5E9" }, { name: "Insurance", value: 18, color: "#10B981" }, { name: "Parking", value: 10, color: "#F59E0B" }, { name: "Other", value: 6, color: "#64748b" }];
const effData = Array.from({ length: 12 }, (_, i) => ({ month: format(subMonths(new Date(), 11 - i), "MMM"), eff: parseFloat((11 + Math.random() * 5).toFixed(1)) }));

export default function Analytics() {
  const dispatch = useDispatch();
  const { darkMode } = useSelector((s) => s.ui);
  useEffect(() => { dispatch(setPageTitle("Analytics")); }, [dispatch]);

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, borderRadius: 16 };
  const text = darkMode ? "#f1f5f9" : "#0f172a";
  const muted = darkMode ? "#475569" : "#94a3b8";
  const tt = { background: darkMode ? "#0f172a" : "#fff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, borderRadius: 10, fontSize: 12 };

  const kpis = [
    { label: "Total Spent YTD", value: "₹84,200", trend: -8, icon: HiOutlineCurrencyRupee, color: "#2563EB" },
    { label: "Avg Fuel Efficiency", value: "13.8 km/L", trend: 5, icon: HiOutlineBeaker, color: "#0EA5E9" },
    { label: "Service Count", value: "12", trend: 20, icon: HiOutlineWrenchScrewdriver, color: "#10B981" },
    { label: "Cost Per KM", value: "₹3.20", trend: -12, icon: HiOutlineTruck, color: "#F59E0B" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: text, letterSpacing: "-0.03em" }}>Analytics</h1>
        <p style={{ fontSize: 14, color: muted, marginTop: 4 }}>Comprehensive insights across your entire garage</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {kpis.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} style={{ ...card, padding: 20 }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: `${k.color}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <k.icon style={{ width: 20, height: 20, color: k.color }} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 6, display: "flex", alignItems: "center", gap: 3, background: k.trend >= 0 ? "rgba(16,185,129,0.1)" : "rgba(244,63,94,0.1)", color: k.trend >= 0 ? "#10B981" : "#F43F5E" }}>
                {k.trend >= 0 ? <HiOutlineArrowTrendingUp style={{ width: 12, height: 12 }} /> : <HiOutlineArrowTrendingDown style={{ width: 12, height: 12 }} />} {Math.abs(k.trend)}%
              </span>
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, color: text, letterSpacing: "-0.03em", marginBottom: 4 }}>{k.value}</div>
            <div style={{ fontSize: 13, color: muted }}>{k.label}</div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 16 }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ ...card, padding: 24 }}>
          <p style={{ fontSize: 15, fontWeight: 700, color: text, marginBottom: 4 }}>Monthly Expense Breakdown</p>
          <p style={{ fontSize: 12, color: muted, marginBottom: 20 }}>Last 12 months · All vehicles</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={months} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: muted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: muted }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tt} />
              <Bar dataKey="fuel" name="Fuel" stackId="a" fill="#2563EB" radius={[0,0,0,0]} />
              <Bar dataKey="service" name="Service" stackId="a" fill="#0EA5E9" radius={[0,0,0,0]} />
              <Bar dataKey="expenses" name="Other" stackId="a" fill={darkMode ? "#1e293b" : "#e2e8f0"} radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} style={{ ...card, padding: 24 }}>
          <p style={{ fontSize: 15, fontWeight: 700, color: text, marginBottom: 4 }}>Cost Distribution</p>
          <p style={{ fontSize: 12, color: muted, marginBottom: 16 }}>By category</p>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
            <PieChart width={160} height={160}>
              <Pie data={catData} cx={80} cy={80} innerRadius={50} outerRadius={76} paddingAngle={3} dataKey="value">
                {catData.map((e, i) => <Cell key={i} fill={e.color} strokeWidth={0} />)}
              </Pie>
            </PieChart>
          </div>
          {catData.map((d) => (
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

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ ...card, padding: 24 }}>
        <p style={{ fontSize: 15, fontWeight: 700, color: text, marginBottom: 4 }}>Fuel Efficiency Trend</p>
        <p style={{ fontSize: 12, color: muted, marginBottom: 20 }}>Average km/L · Last 12 months</p>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={effData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="eg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: muted }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: muted }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tt} />
            <Area type="monotone" dataKey="eff" name="km/L" stroke="#10B981" strokeWidth={2.5} fill="url(#eg)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
