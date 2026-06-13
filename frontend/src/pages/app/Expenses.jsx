import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { fetchExpenses, createExpense, updateExpense, deleteExpense } from "@redux/slices/expenseSlice";
import { setPageTitle } from "@redux/slices/uiSlice";
import { format } from "date-fns";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { HiOutlinePlus, HiOutlineCreditCard, HiOutlineXMark, HiOutlinePencil, HiOutlineTrash } from "react-icons/hi2";

const CATEGORIES = ["Fuel", "Service", "Insurance", "Parking", "Toll", "Accessories", "Repairs", "Miscellaneous"];
const CAT_COLORS = { Fuel: "#2563EB", Service: "#0EA5E9", Insurance: "#10B981", Parking: "#F59E0B", Toll: "#06B6D4", Accessories: "#8B5CF6", Repairs: "#F43F5E", Miscellaneous: "#64748b" };

const schema = z.object({
  category: z.string().min(1, "Select a category"),
  amount: z.coerce.number().min(1, "Enter amount"),
  date: z.string().min(1, "Date is required"),
  description: z.string().min(1, "Add a description"),
  notes: z.string().optional(),
});

function ExpenseModal({ open, onClose, onSubmit, initial, isLoading, darkMode }) {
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
              <h2 className="text-lg font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>{initial ? "Edit Expense" : "Log Expense"}</h2>
              <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: darkMode ? "#64748b" : "#94a3b8" }}><HiOutlineXMark className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Category</label>
                <select {...register("category")} style={inp(errors.category)}>
                  <option value="">Select...</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.category && <p className="mt-1 text-xs" style={{ color: "#F43F5E" }}>{errors.category.message}</p>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Amount (₹)</label>
                  <input type="number" placeholder="0" {...register("amount")} style={inp(errors.amount)} />
                  {errors.amount && <p className="mt-1 text-xs" style={{ color: "#F43F5E" }}>{errors.amount.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Date</label>
                  <input type="date" {...register("date")} style={inp(errors.date)} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Description</label>
                <input type="text" placeholder="What was this expense for?" {...register("description")} style={inp(errors.description)} />
                {errors.description && <p className="mt-1 text-xs" style={{ color: "#F43F5E" }}>{errors.description.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Notes</label>
                <textarea {...register("notes")} placeholder="Optional notes..." rows={2} style={{ ...inp(false), resize: "none" }} />
              </div>
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: darkMode ? "#94a3b8" : "#64748b" }}>Cancel</button>
                <button type="submit" disabled={isLoading} className="flex-1 py-3 rounded-xl text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", opacity: isLoading ? 0.7 : 1 }}>{isLoading ? "Saving..." : initial ? "Update" : "Log Expense"}</button>
              </div>
            </form>
          </div>
        </motion.div>
      </>}
    </AnimatePresence>
  );
}

export default function Expenses({ vehicleId: propVehicleId, embedded = false }) {
  const { vehicleId: paramId } = useParams();
  const vehicleId = propVehicleId || paramId;
  const dispatch = useDispatch();
  const { expenses, isLoading, isCreating } = useSelector((s) => s.expense);
  const { darkMode } = useSelector((s) => s.ui);
  const [modalOpen, setModalOpen] = useState(false);
  const [editExpense, setEditExpense] = useState(null);

  useEffect(() => {
    if (!embedded) dispatch(setPageTitle("Expenses"));
    dispatch(fetchExpenses({ vehicleId, params: {} }));
  }, [vehicleId, dispatch, embedded]);

  const handleSubmit = async (data) => {
    let result;
    if (editExpense) result = await dispatch(updateExpense({ vehicleId, id: editExpense._id, data }));
    else result = await dispatch(createExpense({ vehicleId, data }));
    if (!result.error) { setModalOpen(false); setEditExpense(null); }
  };

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };
  const total = expenses.reduce((s, e) => s + (e.amount || 0), 0);

  const pieData = CATEGORIES.map((cat) => ({
    name: cat,
    value: expenses.filter((e) => e.category === cat).reduce((s, e) => s + (e.amount || 0), 0),
    color: CAT_COLORS[cat],
  })).filter((d) => d.value > 0);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>Expenses</h2>
          <p className="text-xs mt-0.5" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>{expenses.length} records · Total: ₹{total.toLocaleString()}</p>
        </div>
        <button onClick={() => { setEditExpense(null); setModalOpen(true); }} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", boxShadow: "0 4px 12px rgba(37,99,235,0.3)" }}>
          <HiOutlinePlus className="w-4 h-4" /> Log Expense
        </button>
      </div>

      {pieData.length > 0 && (
        <div className="rounded-2xl p-5" style={card}>
          <p className="text-sm font-bold mb-4" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>Spending Breakdown</p>
          <div className="flex items-center gap-6 flex-wrap">
            <PieChart width={140} height={140}>
              <Pie data={pieData} cx={70} cy={70} innerRadius={42} outerRadius={66} paddingAngle={3} dataKey="value">
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} strokeWidth={0} />)}
              </Pie>
            </PieChart>
            <div className="flex flex-col gap-2.5 flex-1">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                    <span className="text-xs" style={{ color: darkMode ? "#64748b" : "#94a3b8" }}>{item.name}</span>
                  </div>
                  <span className="text-xs font-bold" style={{ color: darkMode ? "#e2e8f0" : "#334155" }}>₹{item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="skeleton rounded-2xl h-20" />)}</div>
      ) : expenses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "rgba(37,99,235,0.08)" }}>
            <HiOutlineCreditCard className="w-8 h-8" style={{ color: "#2563EB" }} />
          </div>
          <div className="text-center">
            <p className="text-sm font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>No expenses yet</p>
            <p className="text-xs mt-1" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Track all vehicle-related expenses here</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {expenses.map((expense, i) => (
            <motion.div key={expense._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="flex items-center gap-4 p-4 rounded-2xl" style={card}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${CAT_COLORS[expense.category] || "#64748b"}15` }}>
                <HiOutlineCreditCard className="w-5 h-5" style={{ color: CAT_COLORS[expense.category] || "#64748b" }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>{expense.description}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: `${CAT_COLORS[expense.category] || "#64748b"}12`, color: CAT_COLORS[expense.category] || "#64748b" }}>{expense.category}</span>
                  <span className="text-xs" style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>{format(new Date(expense.date), "dd MMM yyyy")}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-sm font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>₹{expense.amount?.toLocaleString()}</span>
                <div className="flex gap-1">
                  <button onClick={() => { setEditExpense(expense); setModalOpen(true); }} className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer" style={{ background: "rgba(37,99,235,0.08)", color: "#2563EB" }}><HiOutlinePencil className="w-3.5 h-3.5" /></button>
                  <button onClick={() => dispatch(deleteExpense({ vehicleId, id: expense._id }))} className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer" style={{ background: "rgba(244,63,94,0.08)", color: "#F43F5E" }}><HiOutlineTrash className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
      <ExpenseModal open={modalOpen} onClose={() => { setModalOpen(false); setEditExpense(null); }} onSubmit={handleSubmit} initial={editExpense} isLoading={isCreating} darkMode={darkMode} />
    </div>
  );
}
