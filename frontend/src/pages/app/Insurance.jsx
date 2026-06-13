import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { fetchInsurance, createInsurance, updateInsurance, deleteInsurance } from "@redux/slices/insuranceSlice";
import { setPageTitle } from "@redux/slices/uiSlice";
import { format, differenceInDays } from "date-fns";
import { HiOutlinePlus, HiOutlineShieldCheck, HiOutlineXMark, HiOutlinePencil, HiOutlineTrash, HiOutlineExclamationTriangle, HiOutlineCheckCircle } from "react-icons/hi2";

const schema = z.object({
  provider: z.string().min(1, "Provider is required"),
  policyNumber: z.string().min(1, "Policy number is required"),
  coverageAmount: z.coerce.number().min(1, "Enter coverage amount"),
  premium: z.coerce.number().min(0).optional(),
  startDate: z.string().min(1, "Start date is required"),
  expiryDate: z.string().min(1, "Expiry date is required"),
  coverageType: z.string().optional(),
  notes: z.string().optional(),
});

function InsuranceModal({ open, onClose, onSubmit, initial, isLoading, darkMode }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema), defaultValues: initial || {} });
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
              <h2 className="text-lg font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>{initial ? "Edit Insurance" : "Add Insurance Policy"}</h2>
              <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: darkMode ? "#64748b" : "#94a3b8" }}><HiOutlineXMark className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {[
                { name: "provider", label: "Insurance Provider", placeholder: "e.g. HDFC ERGO" },
                { name: "policyNumber", label: "Policy Number", placeholder: "e.g. POL-2024-001" },
              ].map((f) => (
                <div key={f.name}>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>{f.label}</label>
                  <input type="text" placeholder={f.placeholder} {...register(f.name)} style={inp(errors[f.name])} />
                  {errors[f.name] && <p className="mt-1 text-xs" style={{ color: "#F43F5E" }}>{errors[f.name].message}</p>}
                </div>
              ))}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: "coverageAmount", label: "Coverage (₹)", type: "number", placeholder: "500000" },
                  { name: "premium", label: "Premium (₹/yr)", type: "number", placeholder: "12000" },
                  { name: "startDate", label: "Start Date", type: "date" },
                  { name: "expiryDate", label: "Expiry Date", type: "date" },
                ].map((f) => (
                  <div key={f.name}>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>{f.label}</label>
                    <input type={f.type || "text"} placeholder={f.placeholder} {...register(f.name)} style={inp(errors[f.name])} />
                    {errors[f.name] && <p className="mt-1 text-xs" style={{ color: "#F43F5E" }}>{errors[f.name].message}</p>}
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Coverage Type</label>
                <select {...register("coverageType")} style={inp(false)}>
                  <option value="">Select...</option>
                  {["Comprehensive", "Third Party", "Third Party Fire & Theft", "Zero Depreciation"].map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: darkMode ? "#94a3b8" : "#64748b" }}>Cancel</button>
                <button type="submit" disabled={isLoading} className="flex-1 py-3 rounded-xl text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", opacity: isLoading ? 0.7 : 1 }}>{isLoading ? "Saving..." : initial ? "Update" : "Add Policy"}</button>
              </div>
            </form>
          </div>
        </motion.div>
      </>}
    </AnimatePresence>
  );
}

export default function Insurance({ vehicleId: propVehicleId, embedded = false }) {
  const { vehicleId: paramId } = useParams();
  const vehicleId = propVehicleId || paramId;
  const dispatch = useDispatch();
  const { policies, isLoading, isCreating } = useSelector((s) => s.insurance);
  const { darkMode } = useSelector((s) => s.ui);
  const [modalOpen, setModalOpen] = useState(false);
  const [editPolicy, setEditPolicy] = useState(null);

  useEffect(() => {
    if (!embedded) dispatch(setPageTitle("Insurance"));
    dispatch(fetchInsurance({ vehicleId }));
  }, [vehicleId, dispatch, embedded]);

  const handleSubmit = async (data) => {
    let result;
    if (editPolicy) result = await dispatch(updateInsurance({ vehicleId, id: editPolicy._id, data }));
    else result = await dispatch(createInsurance({ vehicleId, data }));
    if (!result.error) { setModalOpen(false); setEditPolicy(null); }
  };

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>Insurance</h2>
          <p className="text-xs mt-0.5" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>{policies.length} {policies.length === 1 ? "policy" : "policies"}</p>
        </div>
        <button onClick={() => { setEditPolicy(null); setModalOpen(true); }} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", boxShadow: "0 4px 12px rgba(37,99,235,0.3)" }}>
          <HiOutlinePlus className="w-4 h-4" /> Add Policy
        </button>
      </div>

      {isLoading ? (
        <div className="space-y-3">{[1,2].map(i => <div key={i} className="skeleton rounded-2xl h-36" />)}</div>
      ) : policies.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "rgba(16,185,129,0.08)" }}>
            <HiOutlineShieldCheck className="w-8 h-8" style={{ color: "#10B981" }} />
          </div>
          <div className="text-center">
            <p className="text-sm font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>No insurance policies</p>
            <p className="text-xs mt-1" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Add your insurance policy to track renewals</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {policies.map((policy, i) => {
            const daysLeft = differenceInDays(new Date(policy.expiryDate), new Date());
            const isExpired = daysLeft < 0;
            const isExpiring = !isExpired && daysLeft <= 30;
            const statusColor = isExpired ? "#F43F5E" : isExpiring ? "#F59E0B" : "#10B981";
            const StatusIcon = isExpired ? HiOutlineExclamationTriangle : HiOutlineCheckCircle;
            return (
              <motion.div key={policy._id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-2xl p-5" style={card}>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: `${statusColor}12` }}>
                      <HiOutlineShieldCheck className="w-5.5 h-5.5" style={{ color: statusColor }} />
                    </div>
                    <div>
                      <p className="text-sm font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>{policy.provider}</p>
                      <p className="text-xs font-mono mt-0.5" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>{policy.policyNumber}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: `${statusColor}12`, color: statusColor }}>
                      <StatusIcon className="w-3.5 h-3.5" />
                      {isExpired ? "Expired" : isExpiring ? `${daysLeft}d left` : "Active"}
                    </span>
                    <button onClick={() => { setEditPolicy(policy); setModalOpen(true); }} className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer" style={{ background: "rgba(37,99,235,0.08)", color: "#2563EB" }}><HiOutlinePencil className="w-3.5 h-3.5" /></button>
                    <button onClick={() => dispatch(deleteInsurance({ vehicleId, id: policy._id }))} className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer" style={{ background: "rgba(244,63,94,0.08)", color: "#F43F5E" }}><HiOutlineTrash className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: "Coverage", value: `₹${policy.coverageAmount?.toLocaleString()}` },
                    { label: "Premium", value: policy.premium ? `₹${policy.premium.toLocaleString()}/yr` : "—" },
                    { label: "Start Date", value: format(new Date(policy.startDate), "dd MMM yyyy") },
                    { label: "Expiry Date", value: format(new Date(policy.expiryDate), "dd MMM yyyy") },
                  ].map((s) => (
                    <div key={s.label} className="p-3 rounded-xl" style={{ background: darkMode ? "#0a0f1e" : "#f8fafc" }}>
                      <p className="text-xs mb-0.5" style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>{s.label}</p>
                      <p className="text-xs font-bold" style={{ color: darkMode ? "#94a3b8" : "#475569" }}>{s.value}</p>
                    </div>
                  ))}
                </div>
                {policy.coverageType && <p className="text-xs mt-3" style={{ color: darkMode ? "#334155" : "#94a3b8" }}>Coverage: {policy.coverageType}</p>}
              </motion.div>
            );
          })}
        </div>
      )}
      <InsuranceModal open={modalOpen} onClose={() => { setModalOpen(false); setEditPolicy(null); }} onSubmit={handleSubmit} initial={editPolicy} isLoading={isCreating} darkMode={darkMode} />
    </div>
  );
}
