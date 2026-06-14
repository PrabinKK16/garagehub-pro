import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { fetchVehicles, setFilters, toggleFavorite } from "@redux/slices/vehicleSlice";
import { setPageTitle } from "@redux/slices/uiSlice";
import { HiOutlinePlus, HiOutlineMagnifyingGlass, HiOutlineSquares2X2, HiOutlineBars3, HiOutlineHeart, HiOutlineXMark } from "react-icons/hi2";
import { RiCarLine, RiHeartFill } from "react-icons/ri";

const FUEL_TYPES = ["All", "Petrol", "Diesel", "Electric", "Hybrid", "CNG"];
const hc = (s) => s >= 80 ? "#10B981" : s >= 60 ? "#F59E0B" : "#F43F5E";
const grad = "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)";

export default function Garage() {
  const dispatch = useDispatch();
  const { vehicles, isFetching, pagination } = useSelector((s) => s.vehicle);
  const { darkMode } = useSelector((s) => s.ui);
  const [view, setView] = useState("grid");
  const [search, setSearch] = useState("");
  const [fuel, setFuel] = useState("All");
  const [page, setPage] = useState(1);

  const bg = darkMode ? "#020617" : "#f8fafc";
  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };
  const text = darkMode ? "#f1f5f9" : "#0f172a";
  const muted = darkMode ? "#475569" : "#94a3b8";

  useEffect(() => {
    dispatch(setPageTitle("My Garage"));
    dispatch(fetchVehicles({ page, limit: 12, search, fuelType: fuel === "All" ? "" : fuel }));
  }, [dispatch, page, search, fuel]);

  const handleSearch = (v) => { setSearch(v); setPage(1); };
  const handleFuel = (f) => { setFuel(f); setPage(1); };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: text, letterSpacing: "-0.03em" }}>My Garage</h1>
          <p style={{ fontSize: 14, color: muted, marginTop: 4 }}>{pagination?.total || 0} vehicle{pagination?.total !== 1 ? "s" : ""}</p>
        </div>
        <Link to="/garage/add" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 12, fontSize: 14, fontWeight: 700, color: "#fff", background: grad, boxShadow: "0 4px 14px rgba(37,99,235,0.35)", textDecoration: "none" }}>
          <HiOutlinePlus style={{ width: 18, height: 18 }} /> Add Vehicle
        </Link>
      </div>

      {/* Filters */}
      <div style={{ ...card, borderRadius: 16, padding: 16 }}>
        <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 12, background: darkMode ? "#0a0f1e" : "#f8fafc", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` }}>
            <HiOutlineMagnifyingGlass style={{ width: 16, height: 16, color: muted, flexShrink: 0 }} />
            <input value={search} onChange={(e) => handleSearch(e.target.value)} placeholder="Search by name, make, model or registration..." style={{ background: "none", border: "none", outline: "none", fontSize: 14, color: text, width: "100%" }} />
            {search && <button onClick={() => handleSearch("")} style={{ background: "none", border: "none", cursor: "pointer", color: muted }}><HiOutlineXMark style={{ width: 16, height: 16 }} /></button>}
          </div>
          <div style={{ display: "flex", borderRadius: 12, overflow: "hidden", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` }}>
            {[{ m: "grid", Icon: HiOutlineSquares2X2 }, { m: "list", Icon: HiOutlineBars3 }].map(({ m, Icon }) => (
              <button key={m} onClick={() => setView(m)} style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", background: view === m ? grad : (darkMode ? "#0a0f1e" : "#f8fafc"), color: view === m ? "#fff" : muted, border: "none", cursor: "pointer" }}>
                <Icon style={{ width: 18, height: 18 }} />
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {FUEL_TYPES.map((f) => (
            <button key={f} onClick={() => handleFuel(f)} style={{ padding: "6px 16px", borderRadius: 99, fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.15s", background: fuel === f ? grad : (darkMode ? "#0a0f1e" : "#f8fafc"), color: fuel === f ? "#fff" : muted, border: `1px solid ${fuel === f ? "transparent" : (darkMode ? "#1e293b" : "#e2e8f0")}` }}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Vehicles */}
      {isFetching ? (
        <div style={{ display: "grid", gridTemplateColumns: view === "grid" ? "repeat(3, 1fr)" : "1fr", gap: 16 }}>
          {[1,2,3,4,5,6].map(i => <div key={i} style={{ height: view === "grid" ? 260 : 88, borderRadius: 16, background: darkMode ? "#1e293b" : "#f1f5f9", animation: "pulse 1.5s ease-in-out infinite" }} />)}
        </div>
      ) : vehicles.length === 0 ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 0", gap: 16 }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <RiCarLine style={{ width: 36, height: 36, color: "#2563EB" }} />
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: 18, fontWeight: 700, color: text, marginBottom: 6 }}>{search ? "No vehicles found" : "Your garage is empty"}</p>
            <p style={{ fontSize: 14, color: muted }}>{search ? "Try a different search" : "Add your first vehicle to get started"}</p>
          </div>
          {!search && (
            <Link to="/garage/add" style={{ padding: "10px 24px", borderRadius: 12, fontSize: 14, fontWeight: 700, color: "#fff", background: grad, textDecoration: "none" }}>
              + Add first vehicle
            </Link>
          )}
        </div>
      ) : view === "grid" ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
          {vehicles.map((v, i) => (
            <motion.div key={v._id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              style={{ ...card, borderRadius: 16, overflow: "hidden", transition: "all 0.2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(37,99,235,0.4)"; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(37,99,235,0.12)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = darkMode ? "#1e293b" : "#e2e8f0"; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
              <div style={{ height: 160, background: "linear-gradient(135deg, #0f172a, #1e293b)", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {v.coverImage ? <img src={v.coverImage} alt={v.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <RiCarLine style={{ width: 56, height: 56, color: "#334155" }} />}
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.5), transparent)" }} />
                <div style={{ position: "absolute", top: 12, left: 12 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 99, background: `${hc(v.healthScore || 80)}20`, color: hc(v.healthScore || 80), border: `1px solid ${hc(v.healthScore || 80)}30` }}>{v.healthScore || 85}/100</span>
                </div>
                <button onClick={(e) => { e.preventDefault(); dispatch(toggleFavorite(v._id)); }} style={{ position: "absolute", top: 12, right: 12, width: 32, height: 32, borderRadius: "50%", background: "rgba(0,0,0,0.4)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {v.isFavorite ? <RiHeartFill style={{ width: 16, height: 16, color: "#F43F5E" }} /> : <HiOutlineHeart style={{ width: 16, height: 16, color: "#fff" }} />}
                </button>
              </div>
              <Link to={`/garage/${v._id}`} style={{ display: "block", padding: "16px 20px", textDecoration: "none" }}>
                <p style={{ fontSize: 15, fontWeight: 700, color: text, marginBottom: 4 }}>{v.name || `${v.make} ${v.model}`}</p>
                <p style={{ fontSize: 12, color: muted, marginBottom: 14 }}>{v.year} · {v.make} {v.model}</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, paddingTop: 12, borderTop: `1px solid ${darkMode ? "#1e293b" : "#f1f5f9"}` }}>
                  {[{ l: "Reg No.", v2: v.registrationNumber || "—" }, { l: "Odometer", v2: v.odometer ? `${v.odometer.toLocaleString()} km` : "—" }, { l: "Fuel", v2: v.fuelType || "Petrol" }].map((s) => (
                    <div key={s.l}>
                      <p style={{ fontSize: 10, color: darkMode ? "#334155" : "#cbd5e1", marginBottom: 2 }}>{s.l}</p>
                      <p style={{ fontSize: 12, fontWeight: 600, color: muted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.v2}</p>
                    </div>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
          <Link to="/garage/add" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, minHeight: 260, borderRadius: 16, border: `2px dashed ${darkMode ? "#1e293b" : "#e2e8f0"}`, textDecoration: "none", transition: "all 0.2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(37,99,235,0.5)"; e.currentTarget.style.background = "rgba(37,99,235,0.03)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = darkMode ? "#1e293b" : "#e2e8f0"; e.currentTarget.style.background = "transparent"; }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(37,99,235,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <HiOutlinePlus style={{ width: 24, height: 24, color: "#2563EB" }} />
            </div>
            <p style={{ fontSize: 14, fontWeight: 600, color: muted }}>Add Vehicle</p>
          </Link>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {vehicles.map((v, i) => (
            <motion.div key={v._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
              <Link to={`/garage/${v._id}`} style={{ display: "flex", alignItems: "center", gap: 14, padding: 16, borderRadius: 14, textDecoration: "none", transition: "all 0.15s", ...card }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(37,99,235,0.4)"}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = darkMode ? "#1e293b" : "#e2e8f0"}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: "linear-gradient(135deg, #0f172a, #1e293b)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, overflow: "hidden" }}>
                  {v.coverImage ? <img src={v.coverImage} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <RiCarLine style={{ width: 24, height: 24, color: "#2563EB" }} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 14, fontWeight: 700, color: text }}>{v.name || `${v.make} ${v.model}`}</p>
                  <p style={{ fontSize: 12, color: muted, marginTop: 2 }}>{v.year} · {v.registrationNumber} · {v.fuelType}</p>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <p style={{ fontSize: 16, fontWeight: 800, color: hc(v.healthScore || 80) }}>{v.healthScore || 85}</p>
                  <p style={{ fontSize: 11, color: muted }}>health</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination?.totalPages > 1 && (
        <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
          {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
            <button key={p} onClick={() => setPage(p)} style={{ width: 36, height: 36, borderRadius: 10, border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600, background: p === page ? grad : (darkMode ? "#0f172a" : "#f8fafc"), color: p === page ? "#fff" : muted, transition: "all 0.15s" }}>
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
