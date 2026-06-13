import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { fetchServiceRecords, createServiceRecord, updateServiceRecord, deleteServiceRecord } from "@redux/slices/serviceSlice";
import { setPageTitle } from "@redux/slices/uiSlice";
import { format } from "date-fns";
import {
  HiOutlinePlus, HiOutlineWrenchScrewdriver, HiOutlineXMark, HiOutlinePencil,
  HiOutlineTrash, HiOutlineCurrencyRupee, HiOutlineCalendarDays, HiOutlineMapPin,
  HiOutlineChevronDown,
} from "react-icons/hi2";

const SERVICE_TYPES = ["Oil Change", "Tire Change", "Battery Replacement", "Brake Repair", "Engine Repair", "General Service", "AC Service", "Wheel Alignment", "Other"];

const schema = z.object({
  serviceType: z.string().min(1, "Select a service type"),
  date: z.string().min(1, "Date is required"),
  cost: z.coerce.number().min(0, "Enter a valid cost"),
  mileage: z.coerce.number().min(0).optional(),
  serviceCenter: z.string().optional(),
  notes: z.string().optional(),
});

const TYPE_COLORS = {
  "Oil Change": "#F59E0B",
  "Tire Change": "#0EA5E9",
  "Battery Replacement": "#06B6D4",
  "Brake Repair": "#F43F5E",
  "Engine Repair": "#8B5CF6",
  "General Service": "#10B981",
  "AC Service": "#38BDF8",
  "Wheel Alignment": "#2563EB",
  "Other": "#64748b",
};

function ServiceModal({ open, onClose, onSubmit, initial, isLoading, darkMode }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: initial || {},
  });

  useEffect(() => { reset(initial || {}); }, [initial, reset]);

  if (!open) return null;

  const inputStyle = (err) => ({
    background: darkMode ? "#0a0f1e" : "#f8fafc",
    border: `1.5px solid ${err ? "#F43F5E" : darkMode ? "#1e293b" : "#e2e8f0"}`,
    color: darkMode ? "#f1f5f9" : "#0f172a",
    width: "100%", padding: "0.75rem 0.875rem", borderRadius: "0.75rem", fontSize: "0.875rem", outline: "none",
  });

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.22 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <div className="w-full max-w-lg rounded-3xl p-6 max-h-screen overflow-y-auto" style={{ background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, boxShadow: "0 24px 64px rgba(0,0,0,0.35)" }}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>{initial ? "Edit Service Record" : "Add Service Record"}</h2>
                <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: darkMode ? "#64748b" : "#94a3b8" }}>
                  <HiOutlineXMark className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Service Type</label>
                  <select {...register("serviceType")} style={inputStyle(errors.serviceType)}>
                    <option value="">Select type...</option>
                    {SERVICE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {errors.serviceType && <p className="mt-1 text-xs" style={{ color: "#F43F5E" }}>{errors.serviceType.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Date</label>
                    <input type="date" {...register("date")} style={inputStyle(errors.date)} />
                    {errors.date && <p className="mt-1 text-xs" style={{ color: "#F43F5E" }}>{errors.date.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Cost (₹)</label>
                    <input type="number" placeholder="0" {...register("cost")} style={inputStyle(errors.cost)} />
                    {errors.cost && <p className="mt-1 text-xs" style={{ color: "#F43F5E" }}>{errors.cost.message}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Mileage (km)</label>
                    <input type="number" placeholder="0" {...register("mileage")} style={inputStyle(errors.mileage)} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Service Center</label>
                    <input type="text" placeholder="Center name" {...register("serviceCenter")} style={inputStyle(errors.serviceCenter)} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Notes</label>
                  <textarea {...register("notes")} placeholder="Any additional notes..." rows={3} style={{ ...inputStyle(errors.notes), resize: "none" }} />
                </div>
                <div className="flex gap-3 pt-1">
                  <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: darkMode ? "#94a3b8" : "#64748b" }}>Cancel</button>
                  <button type="submit" disabled={isLoading} className="flex-1 py-3 rounded-xl text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", cursor: isLoading ? "not-allowed" : "pointer", opacity: isLoading ? 0.7 : 1 }}>
                    {isLoading ? "Saving..." : initial ? "Update" : "Add Record"}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function TimelineItem({ record, onEdit, onDelete, darkMode, index }) {
  const [expanded, setExpanded] = useState(false);
  const color = TYPE_COLORS[record.serviceType] || "#64748b";

  return (
    <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.04 }} className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${color}15`, border: `1.5px solid ${color}30` }}>
          <HiOutlineWrenchScrewdriver className="w-4.5 h-4.5" style={{ color }} />
        </div>
        <div className="flex-1 w-px mt-2" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", minHeight: "24px" }} />
      </div>
      <div className="flex-1 pb-5">
        <div className="rounded-2xl overflow-hidden transition-all duration-200" style={{ background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` }}>
          <button className="w-full flex items-center justify-between p-4 cursor-pointer text-left" onClick={() => setExpanded(!expanded)}>
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>{record.serviceType}</span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: `${color}12`, color }}>{record.serviceType}</span>
                </div>
                <div className="flex items-center gap-3 mt-1 flex-wrap">
                  <span className="flex items-center gap-1 text-xs" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>
                    <HiOutlineCalendarDays className="w-3.5 h-3.5" />
                    {format(new Date(record.date), "dd MMM yyyy")}
                  </span>
                  {record.serviceCenter && (
                    <span className="flex items-center gap-1 text-xs" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>
                      <HiOutlineMapPin className="w-3.5 h-3.5" />
                      {record.serviceCenter}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-base font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>₹{record.cost?.toLocaleString()}</span>
              <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <HiOutlineChevronDown className="w-4 h-4" style={{ color: darkMode ? "#475569" : "#94a3b8" }} />
              </motion.span>
            </div>
          </button>
          <AnimatePresence>
            {expanded && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                <div className="px-4 pb-4 pt-0 space-y-3" style={{ borderTop: `1px solid ${darkMode ? "#1e293b" : "#f1f5f9"}` }}>
                  {record.mileage && (
                    <div className="flex items-center gap-2 pt-3">
                      <span className="text-xs" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Mileage:</span>
                      <span className="text-xs font-semibold" style={{ color: darkMode ? "#94a3b8" : "#64748b" }}>{record.mileage.toLocaleString()} km</span>
                    </div>
                  )}
                  {record.notes && <p className="text-sm leading-relaxed" style={{ color: darkMode ? "#64748b" : "#94a3b8" }}>{record.notes}</p>}
                  <div className="flex gap-2 pt-1">
                    <button onClick={() => onEdit(record)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all" style={{ background: "rgba(37,99,235,0.1)", color: "#2563EB" }}>
                      <HiOutlinePencil className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button onClick={() => onDelete(record._id)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all" style={{ background: "rgba(244,63,94,0.08)", color: "#F43F5E" }}>
                      <HiOutlineTrash className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default function ServiceHistory({ vehicleId: propVehicleId, embedded = false }) {
  const { vehicleId: paramId } = useParams();
  const vehicleId = propVehicleId || paramId;
  const dispatch = useDispatch();
  const { records, isLoading, isCreating } = useSelector((s) => s.service);
  const { darkMode } = useSelector((s) => s.ui);
  const [modalOpen, setModalOpen] = useState(false);
  const [editRecord, setEditRecord] = useState(null);

  useEffect(() => {
    if (!embedded) dispatch(setPageTitle("Service History"));
    dispatch(fetchServiceRecords({ vehicleId, params: {} }));
  }, [vehicleId, dispatch, embedded]);

  const handleSubmit = async (data) => {
    let result;
    if (editRecord) {
      result = await dispatch(updateServiceRecord({ vehicleId, id: editRecord._id, data }));
    } else {
      result = await dispatch(createServiceRecord({ vehicleId, data }));
    }
    if (!result.error) { setModalOpen(false); setEditRecord(null); }
  };

  const handleEdit = (record) => { setEditRecord(record); setModalOpen(true); };
  const handleDelete = (id) => dispatch(deleteServiceRecord({ vehicleId, id }));

  const totalCost = records.reduce((sum, r) => sum + (r.cost || 0), 0);
  const cardStyle = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>Service History</h2>
          <p className="text-xs mt-0.5" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>{records.length} records · Total: ₹{totalCost.toLocaleString()}</p>
        </div>
        <button
          onClick={() => { setEditRecord(null); setModalOpen(true); }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer"
          style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", boxShadow: "0 4px 12px rgba(37,99,235,0.3)" }}
        >
          <HiOutlinePlus className="w-4 h-4" />
          Add Service
        </button>
      </div>

      {records.length > 0 && (
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Total Services", value: records.length },
            { label: "Total Cost", value: `₹${totalCost.toLocaleString()}` },
            { label: "Last Service", value: records[0]?.date ? format(new Date(records[0].date), "dd MMM yy") : "—" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl p-4" style={cardStyle}>
              <p className="text-xs mb-1" style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>{s.label}</p>
              <p className="text-lg font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>{s.value}</p>
            </div>
          ))}
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="skeleton rounded-2xl h-20" />)}</div>
      ) : records.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "rgba(37,99,235,0.08)" }}>
            <HiOutlineWrenchScrewdriver className="w-8 h-8" style={{ color: "#2563EB" }} />
          </div>
          <div className="text-center">
            <p className="text-sm font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>No service records yet</p>
            <p className="text-xs mt-1" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Add your first service record to build a complete maintenance history</p>
          </div>
          <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)" }}>
            <HiOutlinePlus className="w-4 h-4" /> Add Service Record
          </button>
        </div>
      ) : (
        <div className="pt-2">
          {records.map((record, i) => (
            <TimelineItem key={record._id} record={record} index={i} onEdit={handleEdit} onDelete={handleDelete} darkMode={darkMode} />
          ))}
        </div>
      )}

      <ServiceModal open={modalOpen} onClose={() => { setModalOpen(false); setEditRecord(null); }} onSubmit={handleSubmit} initial={editRecord} isLoading={isCreating} darkMode={darkMode} />
    </div>
  );
}
