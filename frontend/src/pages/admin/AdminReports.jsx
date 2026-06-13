import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { setPageTitle } from "@redux/slices/uiSlice";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { format, subMonths } from "date-fns";
import { HiOutlineArrowDownTray } from "react-icons/hi2";

const months = Array.from({ length: 12 }, (_, i) => ({
  month: format(subMonths(new Date(), 11 - i), "MMM"),
  users: Math.floor(200 + Math.random() * 800),
  vehicles: Math.floor(400 + Math.random() * 1500),
  revenue: Math.floor(15000 + Math.random() * 60000),
}));

const fuelDist = [
  { name: "Petrol", value: 52, color: "#2563EB" },
  { name: "Diesel", value: 28, color: "#0EA5E9" },
  { name: "CNG", value: 10, color: "#10B981" },
  { name: "Electric", value: 7, color: "#F59E0B" },
  { name: "Hybrid", value: 3, color: "#8B5CF6" },
];

export default function AdminReports() {
  const dispatch = useDispatch();
  const { darkMode } = useSelector((s) => s.ui);
  useEffect(() => { dispatch(setPageTitle("Admin · Reports")); }, [dispatch]);

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };
  const text = darkMode ? "#f1f5f9" : "#0f172a";
  const muted = darkMode ? "#475569" : "#94a3b8";

  const reports = [
    { title: "User Growth Report", desc: "Monthly registrations and churn analysis", date: "Jun 2025" },
    { title: "Vehicle Analytics Report", desc: "Fleet composition and usage statistics", date: "Jun 2025" },
    { title: "Revenue Report", desc: "Subscription revenue breakdown by plan", date: "Jun 2025" },
    { title: "Service Trends Report", desc: "Most common vehicle service types", date: "May 2025" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: text }}>Reports</h1>
        <p className="text-sm mt-0.5" style={{ color: muted }}>Platform analytics and exportable reports</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl p-6" style={card}>
          <h3 className="text-sm font-bold mb-1" style={{ color: text }}>User & Vehicle Growth</h3>
          <p className="text-xs mb-5" style={{ color: muted }}>Monthly totals — last 12 months</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={months} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <XAxis dataKey="month" tick={{ fontSize: 9, fill: muted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 9, fill: muted }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: darkMode ? "#0f172a" : "#fff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, borderRadius: "0.75rem", fontSize: "11px" }} />
              <Bar dataKey="users" name="Users" fill="#2563EB" radius={[3, 3, 0, 0]} />
              <Bar dataKey="vehicles" name="Vehicles" fill="#0EA5E9" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="rounded-2xl p-6" style={card}>
          <h3 className="text-sm font-bold mb-1" style={{ color: text }}>Fleet Fuel Type Distribution</h3>
          <p className="text-xs mb-4" style={{ color: muted }}>Across all registered vehicles</p>
          <div className="flex items-center gap-6">
            <PieChart width={140} height={140}>
              <Pie data={fuelDist} cx={70} cy={70} innerRadius={44} outerRadius={68} paddingAngle={3} dataKey="value">
                {fuelDist.map((e, i) => <Cell key={i} fill={e.color} strokeWidth={0} />)}
              </Pie>
            </PieChart>
            <div className="flex flex-col gap-2.5 flex-1">
              {fuelDist.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                    <span className="text-xs" style={{ color: muted }}>{item.name}</span>
                  </div>
                  <span className="text-xs font-bold" style={{ color: text }}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl" style={card}>
        <div className="px-6 py-4" style={{ borderBottom: `1px solid ${darkMode ? "#1e293b" : "#f1f5f9"}` }}>
          <h3 className="text-sm font-bold" style={{ color: text }}>Downloadable Reports</h3>
        </div>
        {reports.map((report, i) => (
          <div key={report.title} className="flex items-center justify-between px-6 py-4 hover:bg-opacity-50 transition-colors" style={{ borderBottom: i < reports.length - 1 ? `1px solid ${darkMode ? "#1e293b" : "#f1f5f9"}` : "none" }}>
            <div>
              <p className="text-sm font-semibold" style={{ color: text }}>{report.title}</p>
              <p className="text-xs mt-0.5" style={{ color: muted }}>{report.desc} · {report.date}</p>
            </div>
            <button className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer" style={{ background: "rgba(37,99,235,0.08)", color: "#2563EB" }}>
              <HiOutlineArrowDownTray className="w-3.5 h-3.5" />
              Export CSV
            </button>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
