import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { fetchFuelLogs, createFuelLog, updateFuelLog, deleteFuelLog, fetchFuelAnalytics } from "@redux/slices/fuelSlice";
import { setPageTitle } from "@redux/slices/uiSlice";
import { format } from "date-fns";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { HiOutlinePlus, HiOutlineBeaker, HiOutlineXMark, HiOutlinePencil, HiOutlineTrash, HiOutlineCalendarDays, HiOutlineMapPin } from "react-icons/hi2";

const fuelSchema = z.object({
  date: z.string().min(1, "Date is required"),
  quantity: z.coerce.number().min(0.1, "Enter quantity"),
  cost: z.coerce.number().min(1, "Enter total cost"),
  odometer: z.coerce.number().min(0, "Enter odometer reading"),
  fuelType: z.string().optional(),
  station: z.string().optional(),
  notes: z.string().optional(),
});

function FuelModal({ open, onClose, onSubmit, initial, isLoading, darkMode }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(fuelSchema), defaultValues: initial || {} });
  useEffect(() => { reset(initial || {}); }, [initial, reset]);
  if (!open) return null;
  const inp = (err) => ({ background: darkMode ? "#0a0f1e" : "#f8fafc", border: `1.5px solid ${err ? "#F43F5E" : darkMode ? "#1e293b" : "#e2e8f0"}`, color: darkMode ? "#f1f5f9" : "#0f172a", width: "100%", padding: "0.75rem 0.875rem", borderRadius: "0.75rem", fontSize: "0.875rem", outline: "none" });
  return (
    <AnimatePresence>
      {open && <>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={onClose} />
        <motion.div initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl p-6" style={{ background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, boxShadow: "0 24px 64px rgba(0,0,0,0.35)" }}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>{initial ? "Edit Fuel Log" : "Log Fuel"}</h2>
              <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: darkMode ? "#64748b" : "#94a3b8" }}><HiOutlineXMark className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: "date", label: "Date", type: "date" },
                  { name: "quantity", label: "Quantity (L)", type: "number", placeholder: "0.00" },
                  { name: "cost", label: "Total Cost (₹)", type: "number", placeholder: "0" },
                  { name: "odometer", label: "Odometer (km)", type: "number", placeholder: "0" },
                ].map((f) => (
                  <div key={f.name}>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>{f.label}</label>
                    <input type={f.type} placeholder={f.placeholder} {...register(f.name)} style={inp(errors[f.name])} />
                    {errors[f.name] && <p className="mt-1 text-xs" style={{ color: "#F43F5E" }}>{errors[f.name].message}</p>}
                  </div>
                ))}
              </div>
              {[
                { name: "station", label: "Fuel Station", placeholder: "e.g. HP Petrol Pump", type: "text" },
                { name: "notes", label: "Notes", placeholder: "Optional notes...", type: "text" },
              ].map((f) => (
                <div key={f.name}>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder} {...register(f.name)} style={inp(false)} />
                </div>
              ))}
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: darkMode ? "#94a3b8" : "#64748b" }}>Cancel</button>
                <button type="submit" disabled={isLoading} className="flex-1 py-3 rounded-xl text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", opacity: isLoading ? 0.7 : 1 }}>{isLoading ? "Saving..." : initial ? "Update" : "Log Fuel"}</button>
              </div>
            </form>
          </div>
        </motion.div>
      </>}
    </AnimatePresence>
  );
}

export default function FuelLog({ vehicleId: propVehicleId, embedded = false }) {
  const { vehicleId: paramId } = useParams();
  const vehicleId = propVehicleId || paramId;
  const dispatch = useDispatch();
  const { logs, isLoading, isCreating, analytics } = useSelector((s) => s.fuel);
  const { darkMode } = useSelector((s) => s.ui);
  const [modalOpen, setModalOpen] = useState(false);
  const [editLog, setEditLog] = useState(null);

  useEffect(() => {
    if (!embedded) dispatch(setPageTitle("Fuel Log"));
    dispatch(fetchFuelLogs({ vehicleId, params: {} }));
    dispatch(fetchFuelAnalytics({ vehicleId, params: {} }));
  }, [vehicleId, dispatch, embedded]);

  const handleSubmit = async (data) => {
    let result;
    if (editLog) result = await dispatch(updateFuelLog({ vehicleId, id: editLog._id, data }));
    else result = await dispatch(createFuelLog({ vehicleId, data }));
    if (!result.error) { setModalOpen(false); setEditLog(null); }
  };

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };

  const totalCost = logs.reduce((s, l) => s + (l.cost || 0), 0);
  const totalLiters = logs.reduce((s, l) => s + (l.quantity || 0), 0);
  const avgEff = logs.length > 1 ? (logs.slice(0, -1).reduce((s, l) => s + (l.efficiency || 0), 0) / Math.max(logs.length - 1, 1)).toFixed(1) : "—";

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>Fuel Log</h2>
          <p className="text-xs mt-0.5" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>{logs.length} entries · {totalLiters.toFixed(1)}L total</p>
        </div>
        <button onClick={() => { setEditLog(null); setModalOpen(true); }} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", boxShadow: "0 4px 12px rgba(37,99,235,0.3)" }}>
          <HiOutlinePlus className="w-4 h-4" /> Log Fuel
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Cost", value: `₹${totalCost.toLocaleString()}` },
          { label: "Total Fuel", value: `${totalLiters.toFixed(1)}L` },
          { label: "Avg Efficiency", value: `${avgEff} km/L` },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl p-4" style={card}>
            <p className="text-xs mb-1" style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>{s.label}</p>
            <p className="text-lg font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>{s.value}</p>
          </div>
        ))}
      </div>

      {logs.length > 2 && (
        <div className="rounded-2xl p-5" style={card}>
          <p className="text-sm font-bold mb-4" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>Fuel Cost Trend</p>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={logs.slice(0, 12).reverse()} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
              <defs>
                <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tickFormatter={(v) => format(new Date(v), "dd MMM")} tick={{ fontSize: 10, fill: darkMode ? "#334155" : "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: darkMode ? "#334155" : "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: "0.75rem", fontSize: "11px" }} />
              <Area type="monotone" dataKey="cost" stroke="#2563EB" strokeWidth={2} fill="url(#fg)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="skeleton rounded-2xl h-20" />)}</div>
      ) : logs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "rgba(14,165,233,0.08)" }}>
            <HiOutlineBeaker className="w-8 h-8" style={{ color: "#0EA5E9" }} />
          </div>
          <div className="text-center">
            <p className="text-sm font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>No fuel logs yet</p>
            <p className="text-xs mt-1" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Start logging fuel to track efficiency and costs</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {logs.map((log, i) => (
            <motion.div key={log._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="flex items-center gap-4 p-4 rounded-2xl" style={card}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(14,165,233,0.1)" }}>
                <HiOutlineBeaker className="w-5 h-5" style={{ color: "#0EA5E9" }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>{log.quantity}L</span>
                  {log.efficiency && <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "rgba(16,185,129,0.1)", color: "#10B981" }}>{log.efficiency.toFixed(1)} km/L</span>}
                </div>
                <div className="flex items-center gap-3 mt-0.5 flex-wrap">
                  <span className="text-xs" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>{format(new Date(log.date), "dd MMM yyyy")}</span>
                  {log.station && <span className="text-xs" style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>{log.station}</span>}
                  <span className="text-xs" style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>{log.odometer?.toLocaleString()} km</span>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-sm font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>₹{log.cost?.toLocaleString()}</span>
                <div className="flex gap-1">
                  <button onClick={() => { setEditLog(log); setModalOpen(true); }} className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer" style={{ background: "rgba(37,99,235,0.08)", color: "#2563EB" }}>
                    <HiOutlinePencil className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => dispatch(deleteFuelLog({ vehicleId, id: log._id }))} className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer" style={{ background: "rgba(244,63,94,0.08)", color: "#F43F5E" }}>
                    <HiOutlineTrash className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
      <FuelModal open={modalOpen} onClose={() => { setModalOpen(false); setEditLog(null); }} onSubmit={handleSubmit} initial={editLog} isLoading={isCreating} darkMode={darkMode} />
    </div>
  );
}
