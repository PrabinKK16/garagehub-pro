import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { fetchVehicleById, fetchVehicleHealth, deleteVehicle, toggleFavorite } from "@redux/slices/vehicleSlice";
import { setPageTitle } from "@redux/slices/uiSlice";
import {
  HiOutlinePencil, HiOutlineTrash, HiOutlineHeart, HiOutlineArrowLeft,
  HiOutlineWrenchScrewdriver, HiOutlineBeaker, HiOutlineCreditCard,
  HiOutlineBell, HiOutlineShieldCheck, HiOutlineDocumentText,
  HiOutlineCalendarDays, HiOutlineMapPin, HiOutlineIdentification,
  HiOutlineBoltSlash, HiOutlineChevronRight,
} from "react-icons/hi2";
import { RiCarLine, RiHeartFill, RiSpeedUpLine } from "react-icons/ri";
import { format } from "date-fns";
import ServiceHistory from "./ServiceHistory";
import FuelLog from "./FuelLog";
import Expenses from "./Expenses";
import Reminders from "./Reminders";
import Insurance from "./Insurance";
import Documents from "./Documents";

const TABS = [
  { id: "overview", label: "Overview", icon: RiCarLine },
  { id: "service", label: "Service", icon: HiOutlineWrenchScrewdriver },
  { id: "fuel", label: "Fuel Log", icon: HiOutlineBeaker },
  { id: "expenses", label: "Expenses", icon: HiOutlineCreditCard },
  { id: "reminders", label: "Reminders", icon: HiOutlineBell },
  { id: "insurance", label: "Insurance", icon: HiOutlineShieldCheck },
  { id: "documents", label: "Documents", icon: HiOutlineDocumentText },
];

function HealthRing({ score }) {
  const r = 44;
  const circ = 2 * Math.PI * r;
  const pct = (score / 100) * circ;
  const color = score >= 80 ? "#10B981" : score >= 60 ? "#F59E0B" : "#F43F5E";
  return (
    <div className="relative w-28 h-28 flex items-center justify-center">
      <svg width="112" height="112" className="-rotate-90">
        <circle cx="56" cy="56" r={r} fill="none" stroke="#1e293b" strokeWidth="8" />
        <motion.circle
          cx="56" cy="56" r={r} fill="none" stroke={color} strokeWidth="8"
          strokeLinecap="round" strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ - pct }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold" style={{ color }}>{score}</span>
        <span className="text-xs" style={{ color: "#475569" }}>/100</span>
      </div>
    </div>
  );
}

function OverviewTab({ vehicle, health, darkMode }) {
  const specs = [
    { label: "Make", value: vehicle.make, icon: RiCarLine },
    { label: "Model", value: vehicle.model, icon: RiCarLine },
    { label: "Year", value: vehicle.year, icon: HiOutlineCalendarDays },
    { label: "Variant", value: vehicle.variant || "—", icon: HiOutlineIdentification },
    { label: "Fuel Type", value: vehicle.fuelType, icon: HiOutlineBeaker },
    { label: "Transmission", value: vehicle.transmission || "—", icon: HiOutlineBoltSlash },
    { label: "VIN", value: vehicle.vinNumber || "—", icon: HiOutlineIdentification },
    { label: "Registration", value: vehicle.registrationNumber, icon: HiOutlineMapPin },
    { label: "Odometer", value: vehicle.odometer ? `${vehicle.odometer.toLocaleString()} km` : "—", icon: RiSpeedUpLine },
    { label: "Purchase Date", value: vehicle.purchaseDate ? format(new Date(vehicle.purchaseDate), "dd MMM yyyy") : "—", icon: HiOutlineCalendarDays },
    { label: "Purchase Price", value: vehicle.purchasePrice ? `₹${vehicle.purchasePrice.toLocaleString()}` : "—", icon: HiOutlineCreditCard },
  ];

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };

  return (
    <div className="space-y-5">
      {health && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl p-6" style={card}>
          <h3 className="text-sm font-bold mb-5" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>Vehicle Health Score</h3>
          <div className="flex items-center gap-8 flex-wrap">
            <HealthRing score={health.score || 85} />
            <div className="flex-1 space-y-3 min-w-48">
              {(health.breakdown || [
                { label: "Service Consistency", score: 90 },
                { label: "Insurance Status", score: 100 },
                { label: "Document Status", score: 75 },
                { label: "Maintenance Frequency", score: 80 },
              ]).map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium" style={{ color: darkMode ? "#64748b" : "#94a3b8" }}>{item.label}</span>
                    <span className="text-xs font-bold" style={{ color: item.score >= 80 ? "#10B981" : item.score >= 60 ? "#F59E0B" : "#F43F5E" }}>{item.score}%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: darkMode ? "#1e293b" : "#f1f5f9" }}>
                    <motion.div
                      className="h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${item.score}%` }}
                      transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                      style={{ background: item.score >= 80 ? "#10B981" : item.score >= 60 ? "#F59E0B" : "#F43F5E" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl p-6" style={card}>
        <h3 className="text-sm font-bold mb-5" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>Vehicle Specifications</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {specs.map((spec) => (
            <div key={spec.label} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: darkMode ? "#0a0f1e" : "#f8fafc" }}>
              <spec.icon className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "#2563EB" }} />
              <div>
                <p className="text-xs mb-0.5" style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>{spec.label}</p>
                <p className="text-sm font-semibold" style={{ color: darkMode ? "#e2e8f0" : "#334155" }}>{spec.value}</p>
              </div>
            </div>
          ))}
        </div>
        {vehicle.notes && (
          <div className="mt-4 p-4 rounded-xl" style={{ background: darkMode ? "#0a0f1e" : "#f8fafc" }}>
            <p className="text-xs font-semibold mb-1" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Notes</p>
            <p className="text-sm leading-relaxed" style={{ color: darkMode ? "#94a3b8" : "#64748b" }}>{vehicle.notes}</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default function VehicleDetail() {
  const { vehicleId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentVehicle: vehicle, isLoading, isDeleting, vehicleHealth } = useSelector((s) => s.vehicle);
  const { darkMode } = useSelector((s) => s.ui);
  const [activeTab, setActiveTab] = useState("overview");
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  useEffect(() => {
    dispatch(fetchVehicleById(vehicleId));
    dispatch(fetchVehicleHealth(vehicleId));
  }, [vehicleId, dispatch]);

  useEffect(() => {
    if (vehicle) dispatch(setPageTitle(`${vehicle.make} ${vehicle.model}`));
  }, [vehicle, dispatch]);

  const health = vehicleHealth[vehicleId];

  const handleDelete = async () => {
    const result = await dispatch(deleteVehicle(vehicleId));
    if (!result.error) navigate("/garage");
  };

  if (isLoading || !vehicle) {
    return (
      <div className="space-y-5">
        <div className="skeleton rounded-2xl h-72" />
        <div className="skeleton rounded-2xl h-12" />
        <div className="skeleton rounded-2xl h-64" />
      </div>
    );
  }

  const tabContent = {
    overview: <OverviewTab vehicle={vehicle} health={health} darkMode={darkMode} />,
    service: <ServiceHistory vehicleId={vehicleId} embedded />,
    fuel: <FuelLog vehicleId={vehicleId} embedded />,
    expenses: <Expenses vehicleId={vehicleId} embedded />,
    reminders: <Reminders vehicleId={vehicleId} embedded />,
    insurance: <Insurance vehicleId={vehicleId} embedded />,
    documents: <Documents vehicleId={vehicleId} embedded />,
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <Link
          to="/garage"
          className="flex items-center gap-1.5 text-sm font-medium transition-colors"
          style={{ color: darkMode ? "#475569" : "#94a3b8" }}
        >
          <HiOutlineArrowLeft className="w-4 h-4" />
          Garage
        </Link>
        <HiOutlineChevronRight className="w-3.5 h-3.5" style={{ color: darkMode ? "#334155" : "#cbd5e1" }} />
        <span className="text-sm font-semibold" style={{ color: darkMode ? "#94a3b8" : "#64748b" }}>
          {vehicle.make} {vehicle.model}
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-3xl overflow-hidden"
        style={{ minHeight: "280px" }}
      >
        <div
          className="absolute inset-0"
          style={{ background: vehicle.coverImage ? undefined : "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0a0f1e 100%)" }}
        >
          {vehicle.coverImage && (
            <img src={vehicle.coverImage} alt={vehicle.name} className="w-full h-full object-cover" />
          )}
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(2,6,23,0.95) 0%, rgba(2,6,23,0.5) 50%, rgba(2,6,23,0.2) 100%)" }} />
          {!vehicle.coverImage && (
            <div className="absolute inset-0 flex items-center justify-center">
              <RiCarLine className="w-32 h-32 opacity-5" style={{ color: "#2563EB" }} />
              <div className="absolute inset-0" style={{ background: "radial-gradient(at 50% 50%, rgba(37,99,235,0.15) 0px, transparent 70%)" }} />
            </div>
          )}
        </div>

        <div className="relative p-8 flex flex-col justify-end min-h-72">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <div className="flex items-center gap-2.5 mb-2 flex-wrap">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(37,99,235,0.2)", color: "#60a5fa", border: "1px solid rgba(37,99,235,0.3)" }}>
                  {vehicle.fuelType}
                </span>
                {vehicle.transmission && (
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.12)" }}>
                    {vehicle.transmission}
                  </span>
                )}
                {health && (
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: `${health.score >= 80 ? "#10B981" : "#F59E0B"}20`, color: health.score >= 80 ? "#10B981" : "#F59E0B", border: `1px solid ${health.score >= 80 ? "#10B981" : "#F59E0B"}30` }}>
                    Health: {health.score}/100
                  </span>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-1">
                {vehicle.name || `${vehicle.make} ${vehicle.model}`}
              </h1>
              <p className="text-base" style={{ color: "rgba(255,255,255,0.5)" }}>
                {vehicle.year} {vehicle.make} {vehicle.model} {vehicle.variant && `· ${vehicle.variant}`}
              </p>
              {vehicle.registrationNumber && (
                <p className="text-sm mt-1 font-mono font-semibold" style={{ color: "rgba(255,255,255,0.35)" }}>
                  {vehicle.registrationNumber}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                onClick={() => dispatch(toggleFavorite(vehicleId))}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer"
                style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.12)", backdropFilter: "blur(8px)" }}
              >
                {vehicle.isFavorite
                  ? <RiHeartFill className="w-4 h-4" style={{ color: "#F43F5E" }} />
                  : <HiOutlineHeart className="w-4 h-4" />
                }
                {vehicle.isFavorite ? "Saved" : "Save"}
              </button>
              <Link
                to={`/garage/${vehicleId}/edit`}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.12)", backdropFilter: "blur(8px)" }}
              >
                <HiOutlinePencil className="w-4 h-4" />
                Edit
              </Link>
              <button
                onClick={() => setDeleteConfirm(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200"
                style={{ background: "rgba(244,63,94,0.15)", color: "#F43F5E", border: "1px solid rgba(244,63,94,0.25)", backdropFilter: "blur(8px)" }}
              >
                <HiOutlineTrash className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            {[
              { label: "Odometer", value: vehicle.odometer ? `${vehicle.odometer.toLocaleString()} km` : "—" },
              { label: "Owned since", value: vehicle.purchaseDate ? format(new Date(vehicle.purchaseDate), "MMM yyyy") : "—" },
              { label: "Purchase price", value: vehicle.purchasePrice ? `₹${vehicle.purchasePrice.toLocaleString()}` : "—" },
              { label: "VIN", value: vehicle.vinNumber ? `${vehicle.vinNumber.slice(0, 8)}...` : "—" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(8px)" }}>
                <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.35)" }}>{s.label}</p>
                <p className="text-sm font-bold text-white">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div
        className="flex items-center gap-1 p-1 rounded-2xl overflow-x-auto"
        style={{ background: darkMode ? "#0f172a" : "#f8fafc", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` }}
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer"
            style={
              activeTab === tab.id
                ? { background: "linear-gradient(135deg, #2563EB, #0EA5E9)", color: "white", boxShadow: "0 4px 12px rgba(37,99,235,0.3)" }
                : { color: darkMode ? "#475569" : "#94a3b8", background: "transparent" }
            }
          >
            <tab.icon className="w-4 h-4" />
            <span className="hidden sm:block">{tab.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {tabContent[activeTab]}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {deleteConfirm && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteConfirm(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6"
            >
              <div className="w-full max-w-sm rounded-3xl p-7" style={{ background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, boxShadow: "0 24px 64px rgba(0,0,0,0.4)" }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: "rgba(244,63,94,0.1)" }}>
                  <HiOutlineTrash className="w-7 h-7" style={{ color: "#F43F5E" }} />
                </div>
                <h3 className="text-lg font-bold text-center mb-2" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>Delete Vehicle?</h3>
                <p className="text-sm text-center mb-6" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>
                  This will permanently delete <strong>{vehicle.name || `${vehicle.make} ${vehicle.model}`}</strong> and all its records. This cannot be undone.
                </p>
                <div className="flex gap-3">
                  <button onClick={() => setDeleteConfirm(false)} className="flex-1 py-3 rounded-xl text-sm font-semibold cursor-pointer" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: darkMode ? "#94a3b8" : "#64748b" }}>
                    Cancel
                  </button>
                  <button
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="flex-1 py-3 rounded-xl text-sm font-bold text-white cursor-pointer"
                    style={{ background: "linear-gradient(135deg, #F43F5E, #e11d48)" }}
                  >
                    {isDeleting ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
