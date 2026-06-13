import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { fetchVehicles } from "@redux/slices/vehicleSlice";
import { fetchAllReminders } from "@redux/slices/reminderSlice";
import { setPageTitle } from "@redux/slices/uiSlice";
import {
  HiOutlineTruck,
  HiOutlineWrenchScrewdriver,
  HiOutlineBeaker,
  HiOutlineCreditCard,
  HiOutlineBell,
  HiOutlineArrowRight,
  HiOutlinePlus,
  HiOutlineArrowTrendingUp,
  HiOutlineArrowTrendingDown,
  HiOutlineCalendarDays,
  HiOutlineExclamationTriangle,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineSparkles,
} from "react-icons/hi2";
import { RiCarLine } from "react-icons/ri";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { format, subMonths } from "date-fns";

const FUEL_DATA = Array.from({ length: 7 }, (_, i) => ({
  month: format(subMonths(new Date(), 6 - i), "MMM"),
  cost: Math.floor(3000 + Math.random() * 2000),
  efficiency: parseFloat((12 + Math.random() * 4).toFixed(1)),
}));

const EXPENSE_DATA = [
  { name: "Fuel", value: 38, color: "#2563EB" },
  { name: "Service", value: 28, color: "#0EA5E9" },
  { name: "Insurance", value: 18, color: "#06B6D4" },
  { name: "Other", value: 16, color: "#1e293b" },
];

const QUICK_ACTIONS = [
  { label: "Add Vehicle", href: "/garage/add", icon: HiOutlineTruck, color: "#2563EB" },
  { label: "Log Fuel", href: "/garage", icon: HiOutlineBeaker, color: "#0EA5E9" },
  { label: "Add Service", href: "/garage", icon: HiOutlineWrenchScrewdriver, color: "#10B981" },
  { label: "Set Reminder", href: "/reminders", icon: HiOutlineBell, color: "#F59E0B" },
];

function StatCard({ label, value, sub, icon: Icon, color, trend, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="rounded-2xl p-5 flex flex-col gap-4 group transition-all duration-300"
      style={{ background: "var(--card-bg, #ffffff)", border: "1px solid var(--card-border, #e2e8f0)" }}
    >
      <div className="flex items-start justify-between">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${color}15` }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        {trend !== undefined && (
          <div
            className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold"
            style={{
              background: trend >= 0 ? "rgba(16,185,129,0.1)" : "rgba(244,63,94,0.1)",
              color: trend >= 0 ? "#10B981" : "#F43F5E",
            }}
          >
            {trend >= 0
              ? <HiOutlineArrowTrendingUp className="w-3.5 h-3.5" />
              : <HiOutlineArrowTrendingDown className="w-3.5 h-3.5" />
            }
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div>
        <p
          className="text-2xl font-bold tracking-tight mb-0.5"
          style={{ color: "var(--text-primary, #0f172a)" }}
        >
          {value}
        </p>
        <p className="text-sm font-medium" style={{ color: "var(--text-secondary, #64748b)" }}>
          {label}
        </p>
        {sub && (
          <p className="text-xs mt-1" style={{ color: "var(--text-muted, #94a3b8)" }}>
            {sub}
          </p>
        )}
      </div>
    </motion.div>
  );
}

function VehicleCard({ vehicle, index }) {
  const health = vehicle.healthScore || Math.floor(72 + Math.random() * 26);
  const healthColor = health >= 80 ? "#10B981" : health >= 60 ? "#F59E0B" : "#F43F5E";

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <Link
        to={`/garage/${vehicle._id}`}
        className="flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 group"
        style={{ border: "1px solid var(--card-border, #e2e8f0)" }}
        onMouseEnter={(e) => e.currentTarget.style.borderColor = "#2563EB40"}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--card-border, #e2e8f0)"}
      >
        <div
          className="w-14 h-14 rounded-xl overflow-hidden shrink-0 flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #1e293b, #0f172a)" }}
        >
          {vehicle.coverImage ? (
            <img src={vehicle.coverImage} alt={vehicle.name} className="w-full h-full object-cover" />
          ) : (
            <RiCarLine className="w-6 h-6" style={{ color: "#2563EB" }} />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold truncate" style={{ color: "var(--text-primary, #0f172a)" }}>
            {vehicle.name || `${vehicle.make} ${vehicle.model}`}
          </p>
          <p className="text-xs truncate mt-0.5" style={{ color: "var(--text-muted, #94a3b8)" }}>
            {vehicle.year} · {vehicle.registrationNumber}
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right">
            <p className="text-sm font-bold" style={{ color: healthColor }}>{health}</p>
            <p className="text-xs" style={{ color: "var(--text-muted, #94a3b8)" }}>Health</p>
          </div>
          <HiOutlineArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#2563EB" }} />
        </div>
      </Link>
    </motion.div>
  );
}

function ReminderRow({ reminder, index }) {
  const daysUntil = Math.ceil((new Date(reminder.dueDate) - new Date()) / 86400000);
  const urgency = daysUntil <= 3 ? "danger" : daysUntil <= 7 ? "warning" : "normal";
  const colors = { danger: "#F43F5E", warning: "#F59E0B", normal: "#10B981" };
  const icons = { danger: HiOutlineExclamationTriangle, warning: HiOutlineClock, normal: HiOutlineCheckCircle };
  const Icon = icons[urgency];

  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="flex items-center gap-3 py-3"
      style={{ borderBottom: "1px solid var(--border, #f1f5f9)" }}
    >
      <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${colors[urgency]}12` }}>
        <Icon className="w-4 h-4" style={{ color: colors[urgency] }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate" style={{ color: "var(--text-primary, #0f172a)" }}>
          {reminder.title}
        </p>
        <p className="text-xs truncate" style={{ color: "var(--text-muted, #94a3b8)" }}>
          {reminder.vehicleName || "Vehicle"}
        </p>
      </div>
      <span
        className="text-xs font-bold px-2 py-1 rounded-lg shrink-0"
        style={{ background: `${colors[urgency]}12`, color: colors[urgency] }}
      >
        {daysUntil <= 0 ? "Overdue" : `${daysUntil}d`}
      </span>
    </motion.div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="px-3 py-2.5 rounded-xl text-xs"
      style={{ background: "#0f172a", border: "1px solid #1e293b", boxShadow: "0 8px 24px rgba(0,0,0,0.3)" }}
    >
      <p className="font-semibold mb-1" style={{ color: "#f1f5f9" }}>{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: {typeof p.value === "number" && p.name === "cost" ? `₹${p.value.toLocaleString()}` : p.value}
        </p>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const dispatch = useDispatch();
  const { vehicles, isFetching } = useSelector((s) => s.vehicle);
  const { allReminders } = useSelector((s) => s.reminder);
  const { user } = useSelector((s) => s.auth);
  const { darkMode } = useSelector((s) => s.ui);

  useEffect(() => {
    dispatch(setPageTitle("Dashboard"));
    dispatch(fetchVehicles({ limit: 5 }));
    dispatch(fetchAllReminders({ limit: 5, status: "pending" }));
  }, [dispatch]);

  const cssVars = darkMode
    ? { "--card-bg": "#0f172a", "--card-border": "#1e293b", "--text-primary": "#f1f5f9", "--text-secondary": "#94a3b8", "--text-muted": "#475569", "--border": "#1e293b", "--chart-bg": "#0f172a" }
    : { "--card-bg": "#ffffff", "--card-border": "#e2e8f0", "--text-primary": "#0f172a", "--text-secondary": "#64748b", "--text-muted": "#94a3b8", "--border": "#f1f5f9", "--chart-bg": "#ffffff" };

  const upcomingReminders = allReminders
    .filter((r) => !r.isCompleted && new Date(r.dueDate) > new Date())
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5);

  return (
    <div className="flex flex-col gap-7" style={cssVars}>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex items-start justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
            Good {new Date().getHours() < 12 ? "morning" : new Date().getHours() < 17 ? "afternoon" : "evening"},{" "}
            <span style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {user?.firstName || "Driver"}
            </span>
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            {format(new Date(), "EEEE, MMMM d, yyyy")} · Here's your garage overview
          </p>
        </div>
        <Link
          to="/garage/add"
          className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90"
          style={{ background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)", boxShadow: "0 4px 14px rgba(37,99,235,0.3)" }}
        >
          <HiOutlinePlus className="w-4 h-4" />
          Add Vehicle
        </Link>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Vehicles" value={vehicles.length || 0} sub="in your garage" icon={HiOutlineTruck} color="#2563EB" trend={12} delay={0} />
        <StatCard label="This Month" value="₹4,280" sub="total expenses" icon={HiOutlineCreditCard} color="#0EA5E9" trend={-8} delay={0.05} />
        <StatCard label="Avg Efficiency" value="13.8 km/l" sub="across all vehicles" icon={HiOutlineBeaker} color="#10B981" trend={5} delay={0.1} />
        <StatCard label="Reminders" value={upcomingReminders.length} sub="upcoming this week" icon={HiOutlineBell} color="#F59E0B" delay={0.15} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {QUICK_ACTIONS.map((action, i) => (
          <motion.div
            key={action.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }}
          >
            <Link
              to={action.href}
              className="flex items-center gap-3 p-4 rounded-2xl transition-all duration-200 group"
              style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${action.color}40`;
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--card-border)";
                e.currentTarget.style.transform = "";
              }}
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${action.color}12` }}>
                <action.icon className="w-4.5 h-4.5" style={{ color: action.color }} />
              </div>
              <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{action.label}</span>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="lg:col-span-2 rounded-2xl p-6"
          style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-bold" style={{ color: "var(--text-primary)" }}>Fuel Cost Trend</h2>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>Last 7 months</p>
            </div>
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold"
              style={{ background: "rgba(16,185,129,0.1)", color: "#10B981" }}
            >
              <HiOutlineArrowTrendingDown className="w-3.5 h-3.5" />
              8% less this month
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={FUEL_DATA} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="fuelGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: darkMode ? "#475569" : "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: darkMode ? "#475569" : "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="cost" name="cost" stroke="#2563EB" strokeWidth={2.5} fill="url(#fuelGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="rounded-2xl p-6"
          style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
        >
          <h2 className="text-base font-bold mb-1" style={{ color: "var(--text-primary)" }}>Expense Breakdown</h2>
          <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>This year</p>
          <div className="flex justify-center mb-4">
            <PieChart width={140} height={140}>
              <Pie data={EXPENSE_DATA} cx={70} cy={70} innerRadius={44} outerRadius={66} paddingAngle={3} dataKey="value">
                {EXPENSE_DATA.map((entry, i) => (
                  <Cell key={i} fill={entry.color} strokeWidth={0} />
                ))}
              </Pie>
            </PieChart>
          </div>
          <div className="flex flex-col gap-2.5">
            {EXPENSE_DATA.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                  <span className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>{item.name}</span>
                </div>
                <span className="text-xs font-bold" style={{ color: "var(--text-primary)" }}>{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.35 }}
          className="rounded-2xl p-6"
          style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold" style={{ color: "var(--text-primary)" }}>My Garage</h2>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{vehicles.length} vehicles</p>
            </div>
            <Link
              to="/garage"
              className="text-xs font-semibold flex items-center gap-1 transition-colors duration-150"
              style={{ color: "#2563EB" }}
            >
              View all
              <HiOutlineArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {isFetching ? (
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 rounded-2xl skeleton" />
              ))}
            </div>
          ) : vehicles.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 gap-3">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: "rgba(37,99,235,0.08)" }}>
                <RiCarLine className="w-7 h-7" style={{ color: "#2563EB" }} />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>No vehicles yet</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>Add your first vehicle to get started</p>
              </div>
              <Link
                to="/garage/add"
                className="flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl text-white"
                style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)" }}
              >
                <HiOutlinePlus className="w-3.5 h-3.5" />
                Add Vehicle
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {vehicles.slice(0, 4).map((v, i) => (
                <VehicleCard key={v._id} vehicle={v} index={i} />
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4 }}
          className="rounded-2xl p-6"
          style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold" style={{ color: "var(--text-primary)" }}>Upcoming Reminders</h2>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>Next 30 days</p>
            </div>
            <Link
              to="/reminders"
              className="text-xs font-semibold flex items-center gap-1"
              style={{ color: "#2563EB" }}
            >
              View all
              <HiOutlineArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {upcomingReminders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 gap-3">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: "rgba(16,185,129,0.08)" }}>
                <HiOutlineCheckCircle className="w-7 h-7" style={{ color: "#10B981" }} />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>All clear!</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>No upcoming reminders right now</p>
              </div>
            </div>
          ) : (
            <div>
              {upcomingReminders.map((r, i) => (
                <ReminderRow key={r._id} reminder={r} index={i} />
              ))}
            </div>
          )}

          <Link
            to="/reminders"
            className="flex items-center justify-center gap-2 mt-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
            style={{ border: "1px dashed var(--card-border)", color: "var(--text-muted)" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#2563EB40"; e.currentTarget.style.color = "#2563EB"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--card-border)"; e.currentTarget.style.color = "var(--text-muted)"; }}
          >
            <HiOutlinePlus className="w-4 h-4" />
            Add Reminder
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.45 }}
        className="rounded-2xl p-6 flex items-center gap-5"
        style={{
          background: darkMode
            ? "linear-gradient(135deg, rgba(37,99,235,0.12) 0%, rgba(14,165,233,0.08) 100%)"
            : "linear-gradient(135deg, rgba(37,99,235,0.06) 0%, rgba(14,165,233,0.04) 100%)",
          border: "1px solid rgba(37,99,235,0.15)",
        }}
      >
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
          style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", boxShadow: "0 4px 16px rgba(37,99,235,0.3)" }}
        >
          <HiOutlineSparkles className="w-5.5 h-5.5 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold" style={{ color: darkMode ? "#e2e8f0" : "#1e293b" }}>
            Pro tip: Keep your health score above 80
          </p>
          <p className="text-xs mt-0.5" style={{ color: darkMode ? "#475569" : "#64748b" }}>
            Vehicles with regular service logs score higher and have lower long-term maintenance costs.
          </p>
        </div>
        <Link
          to="/analytics"
          className="text-xs font-semibold px-3.5 py-2 rounded-xl shrink-0 text-white"
          style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)" }}
        >
          View Analytics
        </Link>
      </motion.div>
    </div>
  );
}
