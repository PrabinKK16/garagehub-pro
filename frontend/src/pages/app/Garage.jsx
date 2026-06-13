import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { fetchVehicles, setFilters, clearFilters, toggleFavorite } from "@redux/slices/vehicleSlice";
import { setPageTitle } from "@redux/slices/uiSlice";
import {
  HiOutlinePlus,
  HiOutlineMagnifyingGlass,
  HiOutlineFunnel,
  HiOutlineSquares2X2,
  HiOutlineBars3,
  HiOutlineHeart,
  HiOutlineArrowRight,
  HiOutlineWrenchScrewdriver,
  HiOutlineBeaker,
  HiOutlineEllipsisVertical,
  HiOutlineXMark,
  HiOutlinePencil,
} from "react-icons/hi2";
import { RiCarLine, RiHeartFill } from "react-icons/ri";

const FUEL_TYPES = ["All", "Petrol", "Diesel", "Electric", "Hybrid", "CNG"];
const SORT_OPTIONS = [
  { label: "Newest first", value: "createdAt:desc" },
  { label: "Oldest first", value: "createdAt:asc" },
  { label: "Name A–Z", value: "name:asc" },
  { label: "Year (newest)", value: "year:desc" },
];

const HEALTH_COLOR = (score) =>
  score >= 80 ? "#10B981" : score >= 60 ? "#F59E0B" : "#F43F5E";

const HEALTH_LABEL = (score) =>
  score >= 80 ? "Excellent" : score >= 60 ? "Good" : "Needs Attention";

function VehicleGridCard({ vehicle, index, onFavorite, darkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const health = vehicle.healthScore || 85;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        background: darkMode ? "#0f172a" : "#ffffff",
        border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(37,99,235,0.3)";
        e.currentTarget.style.transform = "translateY(-3px)";
        e.currentTarget.style.boxShadow = "0 12px 40px rgba(37,99,235,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = darkMode ? "#1e293b" : "#e2e8f0";
        e.currentTarget.style.transform = "";
        e.currentTarget.style.boxShadow = "";
      }}
    >
      <div
        className="relative h-44 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)" }}
      >
        {vehicle.coverImage ? (
          <img src={vehicle.coverImage} alt={vehicle.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <RiCarLine className="w-16 h-16" style={{ color: "#1e293b" }} />
            <div className="absolute inset-0" style={{ background: "radial-gradient(at 50% 60%, rgba(37,99,235,0.12) 0px, transparent 70%)" }} />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="absolute top-3 left-3">
          <span
            className="text-xs font-bold px-2.5 py-1 rounded-full"
            style={{
              background: `${HEALTH_COLOR(health)}20`,
              color: HEALTH_COLOR(health),
              border: `1px solid ${HEALTH_COLOR(health)}30`,
              backdropFilter: "blur(8px)",
            }}
          >
            {health}/100
          </span>
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-2">
          <button
            onClick={(e) => { e.preventDefault(); onFavorite(vehicle._id); }}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer"
            style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)" }}
          >
            {vehicle.isFavorite
              ? <RiHeartFill className="w-4 h-4" style={{ color: "#F43F5E" }} />
              : <HiOutlineHeart className="w-4 h-4 text-white" />
            }
          </button>
          <div className="relative">
            <button
              onClick={(e) => { e.preventDefault(); setMenuOpen(!menuOpen); }}
              className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
              style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)" }}
            >
              <HiOutlineEllipsisVertical className="w-4 h-4 text-white" />
            </button>
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -4 }}
                  transition={{ duration: 0.12 }}
                  className="absolute right-0 top-10 w-40 rounded-xl overflow-hidden z-10"
                  style={{ background: "#0f172a", border: "1px solid #1e293b", boxShadow: "0 8px 24px rgba(0,0,0,0.4)" }}
                >
                  {[
                    { label: "View Details", href: `/garage/${vehicle._id}`, icon: HiOutlineArrowRight },
                    { label: "Edit Vehicle", href: `/garage/${vehicle._id}/edit`, icon: HiOutlinePencil },
                    { label: "Service History", href: `/garage/${vehicle._id}/service`, icon: HiOutlineWrenchScrewdriver },
                  ].map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium transition-colors duration-150"
                      style={{ color: "#94a3b8" }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = "#1e293b"; e.currentTarget.style.color = "#f1f5f9"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = ""; e.currentTarget.style.color = "#94a3b8"; }}
                      onClick={() => setMenuOpen(false)}
                    >
                      <item.icon className="w-3.5 h-3.5" />
                      {item.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="absolute bottom-3 left-3">
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ background: "rgba(0,0,0,0.5)", color: "white", backdropFilter: "blur(8px)" }}
          >
            {vehicle.fuelType || "Petrol"}
          </span>
        </div>
      </div>

      <Link to={`/garage/${vehicle._id}`} className="block p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-sm font-bold tracking-tight" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>
              {vehicle.name || `${vehicle.make} ${vehicle.model}`}
            </h3>
            <p className="text-xs mt-0.5" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>
              {vehicle.year} · {vehicle.make} {vehicle.model}
            </p>
          </div>
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full shrink-0"
            style={{
              background: `${HEALTH_COLOR(health)}12`,
              color: HEALTH_COLOR(health),
            }}
          >
            {HEALTH_LABEL(health)}
          </span>
        </div>

        <div
          className="grid grid-cols-3 gap-3 pt-3"
          style={{ borderTop: darkMode ? "1px solid #1e293b" : "1px solid #f1f5f9" }}
        >
          {[
            { label: "Reg No.", value: vehicle.registrationNumber || "—" },
            { label: "Odometer", value: vehicle.odometer ? `${vehicle.odometer.toLocaleString()} km` : "—" },
            { label: "Fuel Type", value: vehicle.fuelType || "Petrol" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-xs mb-0.5" style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>{stat.label}</p>
              <p className="text-xs font-semibold truncate" style={{ color: darkMode ? "#94a3b8" : "#475569" }}>{stat.value}</p>
            </div>
          ))}
        </div>
      </Link>
    </motion.div>
  );
}

function VehicleListCard({ vehicle, index, onFavorite, darkMode }) {
  const health = vehicle.healthScore || 85;
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
    >
      <Link
        to={`/garage/${vehicle._id}`}
        className="flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 group"
        style={{ background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` }}
        onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(37,99,235,0.3)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.borderColor = darkMode ? "#1e293b" : "#e2e8f0"; }}
      >
        <div
          className="w-16 h-16 rounded-xl overflow-hidden shrink-0 flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #0f172a, #1e293b)" }}
        >
          {vehicle.coverImage
            ? <img src={vehicle.coverImage} alt={vehicle.name} className="w-full h-full object-cover" />
            : <RiCarLine className="w-7 h-7" style={{ color: "#2563EB" }} />
          }
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>
            {vehicle.name || `${vehicle.make} ${vehicle.model}`}
          </p>
          <p className="text-xs mt-0.5" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>
            {vehicle.year} · {vehicle.registrationNumber}
          </p>
          <div className="flex items-center gap-3 mt-1.5">
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: darkMode ? "#64748b" : "#64748b" }}>
              {vehicle.fuelType || "Petrol"}
            </span>
            <span className="text-xs" style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>
              {vehicle.odometer ? `${vehicle.odometer.toLocaleString()} km` : "—"}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <div className="text-right">
            <p className="text-sm font-bold" style={{ color: HEALTH_COLOR(health) }}>{health}/100</p>
            <p className="text-xs" style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>{HEALTH_LABEL(health)}</p>
          </div>
          <button
            onClick={(e) => { e.preventDefault(); onFavorite(vehicle._id); }}
            className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer transition-all duration-200"
            style={{ background: darkMode ? "#1e293b" : "#f8fafc" }}
          >
            {vehicle.isFavorite
              ? <RiHeartFill className="w-4 h-4" style={{ color: "#F43F5E" }} />
              : <HiOutlineHeart className="w-4 h-4" style={{ color: darkMode ? "#475569" : "#94a3b8" }} />
            }
          </button>
          <HiOutlineArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#2563EB" }} />
        </div>
      </Link>
    </motion.div>
  );
}

export default function Garage() {
  const dispatch = useDispatch();
  const { vehicles, isFetching, pagination, filters } = useSelector((s) => s.vehicle);
  const { darkMode } = useSelector((s) => s.ui);
  const [viewMode, setViewMode] = useState("grid");
  const [searchInput, setSearchInput] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedFuel, setSelectedFuel] = useState("All");
  const [sortValue, setSortValue] = useState("createdAt:desc");

  useEffect(() => {
    dispatch(setPageTitle("My Garage"));
    dispatch(fetchVehicles({ limit: 12 }));
  }, [dispatch]);

  const handleSearch = (e) => {
    setSearchInput(e.target.value);
    dispatch(setFilters({ search: e.target.value }));
    dispatch(fetchVehicles({ search: e.target.value, limit: 12 }));
  };

  const handleFuelFilter = (fuel) => {
    setSelectedFuel(fuel);
    const fuelType = fuel === "All" ? "" : fuel;
    dispatch(setFilters({ fuelType }));
    dispatch(fetchVehicles({ fuelType, search: searchInput, limit: 12 }));
  };

  const handleSort = (val) => {
    setSortValue(val);
    const [sortBy, sortOrder] = val.split(":");
    dispatch(fetchVehicles({ sortBy, sortOrder, search: searchInput, limit: 12 }));
  };

  const handleFavorite = (id) => dispatch(toggleFavorite(id));

  const cardStyle = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };

  return (
    <div className="flex flex-col gap-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex items-start justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>
            My Garage
          </h1>
          <p className="text-sm mt-0.5" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>
            {pagination.total} vehicle{pagination.total !== 1 ? "s" : ""} in your garage
          </p>
        </div>
        <Link
          to="/garage/add"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90"
          style={{ background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)", boxShadow: "0 4px 14px rgba(37,99,235,0.3)" }}
        >
          <HiOutlinePlus className="w-4 h-4" />
          Add Vehicle
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.05 }}
        className="rounded-2xl p-4"
        style={cardStyle}
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div
            className="flex items-center gap-2.5 flex-1 px-3.5 py-2.5 rounded-xl"
            style={{ background: darkMode ? "#0a0f1e" : "#f8fafc", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` }}
          >
            <HiOutlineMagnifyingGlass className="w-4.5 h-4.5 shrink-0" style={{ color: darkMode ? "#334155" : "#94a3b8" }} />
            <input
              type="text"
              placeholder="Search by name, make, model, or registration..."
              value={searchInput}
              onChange={handleSearch}
              className="bg-transparent border-none outline-none text-sm flex-1"
              style={{ color: darkMode ? "#e2e8f0" : "#334155" }}
            />
            {searchInput && (
              <button onClick={() => { setSearchInput(""); handleSearch({ target: { value: "" } }); }} className="cursor-pointer">
                <HiOutlineXMark className="w-4 h-4" style={{ color: darkMode ? "#475569" : "#94a3b8" }} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sortValue}
              onChange={(e) => handleSort(e.target.value)}
              className="px-3 py-2.5 rounded-xl text-sm font-medium outline-none cursor-pointer"
              style={{ background: darkMode ? "#0a0f1e" : "#f8fafc", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, color: darkMode ? "#94a3b8" : "#64748b" }}
            >
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>

            <div className="flex items-center rounded-xl overflow-hidden" style={{ border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` }}>
              {[
                { mode: "grid", icon: HiOutlineSquares2X2 },
                { mode: "list", icon: HiOutlineBars3 },
              ].map(({ mode, icon: Icon }) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className="w-9 h-9 flex items-center justify-center cursor-pointer transition-all duration-150"
                  style={{
                    background: viewMode === mode ? "linear-gradient(135deg, #2563EB, #0EA5E9)" : (darkMode ? "#0a0f1e" : "#f8fafc"),
                    color: viewMode === mode ? "white" : (darkMode ? "#475569" : "#94a3b8"),
                  }}
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-3 flex-wrap">
          {FUEL_TYPES.map((fuel) => (
            <button
              key={fuel}
              onClick={() => handleFuelFilter(fuel)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 cursor-pointer"
              style={{
                background: selectedFuel === fuel ? "linear-gradient(135deg, #2563EB, #0EA5E9)" : (darkMode ? "#0a0f1e" : "#f8fafc"),
                color: selectedFuel === fuel ? "white" : (darkMode ? "#475569" : "#94a3b8"),
                border: `1px solid ${selectedFuel === fuel ? "transparent" : (darkMode ? "#1e293b" : "#e2e8f0")}`,
              }}
            >
              {fuel}
            </button>
          ))}
        </div>
      </motion.div>

      {isFetching ? (
        <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" : "flex flex-col gap-3"}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton rounded-2xl" style={{ height: viewMode === "grid" ? "280px" : "88px" }} />
          ))}
        </div>
      ) : vehicles.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-24 gap-5"
        >
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center"
            style={{ background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.12)" }}
          >
            <RiCarLine className="w-10 h-10" style={{ color: "#2563EB" }} />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-bold mb-2" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>
              {searchInput ? "No vehicles match your search" : "Your garage is empty"}
            </h3>
            <p className="text-sm" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>
              {searchInput ? "Try a different search term" : "Add your first vehicle to start tracking service, fuel, and expenses"}
            </p>
          </div>
          {!searchInput && (
            <Link
              to="/garage/add"
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", boxShadow: "0 4px 14px rgba(37,99,235,0.3)" }}
            >
              <HiOutlinePlus className="w-4 h-4" />
              Add your first vehicle
            </Link>
          )}
        </motion.div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {vehicles.map((v, i) => (
            <VehicleGridCard key={v._id} vehicle={v} index={i} onFavorite={handleFavorite} darkMode={darkMode} />
          ))}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: vehicles.length * 0.05 }}
          >
            <Link
              to="/garage/add"
              className="flex flex-col items-center justify-center h-full min-h-64 rounded-2xl transition-all duration-200 group"
              style={{ border: `2px dashed ${darkMode ? "#1e293b" : "#e2e8f0"}` }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(37,99,235,0.4)"; e.currentTarget.style.background = "rgba(37,99,235,0.03)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = darkMode ? "#1e293b" : "#e2e8f0"; e.currentTarget.style.background = ""; }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3 transition-all duration-200 group-hover:scale-110"
                style={{ background: "rgba(37,99,235,0.08)" }}
              >
                <HiOutlinePlus className="w-6 h-6" style={{ color: "#2563EB" }} />
              </div>
              <p className="text-sm font-semibold" style={{ color: darkMode ? "#334155" : "#94a3b8" }}>Add Vehicle</p>
            </Link>
          </motion.div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {vehicles.map((v, i) => (
            <VehicleListCard key={v._id} vehicle={v} index={i} onFavorite={handleFavorite} darkMode={darkMode} />
          ))}
        </div>
      )}

      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => dispatch(fetchVehicles({ page, limit: 12 }))}
              className="w-9 h-9 rounded-xl text-sm font-semibold transition-all duration-150 cursor-pointer"
              style={{
                background: page === pagination.page ? "linear-gradient(135deg, #2563EB, #0EA5E9)" : (darkMode ? "#0f172a" : "#f8fafc"),
                color: page === pagination.page ? "white" : (darkMode ? "#475569" : "#94a3b8"),
                border: `1px solid ${page === pagination.page ? "transparent" : (darkMode ? "#1e293b" : "#e2e8f0")}`,
              }}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
