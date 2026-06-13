import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { fetchReminders, fetchAllReminders, createReminder, updateReminder, deleteReminder, markReminderComplete } from "@redux/slices/reminderSlice";
import { setPageTitle } from "@redux/slices/uiSlice";
import { format, differenceInDays } from "date-fns";
import { HiOutlinePlus, HiOutlineBell, HiOutlineXMark, HiOutlinePencil, HiOutlineTrash, HiOutlineCheckCircle, HiOutlineClock, HiOutlineExclamationTriangle } from "react-icons/hi2";

const REMINDER_TYPES = ["Oil Change", "Tire Rotation", "Insurance Renewal", "Battery Check", "Service Due", "Registration Renewal", "PUC Certificate", "Custom"];
const PRIORITIES = ["Low", "Medium", "High", "Critical"];
const PRIORITY_COLORS = { Low: "#10B981", Medium: "#F59E0B", High: "#F43F5E", Critical: "#8B5CF6" };

const schema = z.object({
  title: z.string().min(2, "Title is required"),
  type: z.string().min(1, "Select a type"),
  dueDate: z.string().min(1, "Due date is required"),
  priority: z.enum(["Low", "Medium", "High", "Critical"]),
  dueMileage: z.coerce.number().min(0).optional(),
  description: z.string().optional(),
});

function ReminderModal({ open, onClose, onSubmit, initial, isLoading, darkMode }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema), defaultValues: initial || { priority: "Medium" } });
  useEffect(() => { reset(initial || { priority: "Medium" }); }, [initial, reset]);
  if (!open) return null;
  const inp = (err) => ({ background: darkMode ? "#0a0f1e" : "#f8fafc", border: `1.5px solid ${err ? "#F43F5E" : darkMode ? "#1e293b" : "#e2e8f0"}`, color: darkMode ? "#f1f5f9" : "#0f172a", width: "100%", padding: "0.75rem 0.875rem", borderRadius: "0.75rem", fontSize: "0.875rem", outline: "none" });
  return (
    <AnimatePresence>
      {open && <>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={onClose} />
        <motion.div initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl p-6" style={{ background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, boxShadow: "0 24px 64px rgba(0,0,0,0.35)" }}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>{initial ? "Edit Reminder" : "Set Reminder"}</h2>
              <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: darkMode ? "#64748b" : "#94a3b8" }}><HiOutlineXMark className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Title</label>
                <input type="text" placeholder="e.g. Oil Change Due" {...register("title")} style={inp(errors.title)} />
                {errors.title && <p className="mt-1 text-xs" style={{ color: "#F43F5E" }}>{errors.title.message}</p>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Type</label>
                  <select {...register("type")} style={inp(errors.type)}>
                    <option value="">Select...</option>
                    {REMINDER_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {errors.type && <p className="mt-1 text-xs" style={{ color: "#F43F5E" }}>{errors.type.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Priority</label>
                  <select {...register("priority")} style={inp(errors.priority)}>
                    {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Due Date</label>
                  <input type="date" {...register("dueDate")} style={inp(errors.dueDate)} />
                  {errors.dueDate && <p className="mt-1 text-xs" style={{ color: "#F43F5E" }}>{errors.dueDate.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Due Mileage (km)</label>
                  <input type="number" placeholder="Optional" {...register("dueMileage")} style={inp(false)} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Description</label>
                <textarea {...register("description")} placeholder="Optional details..." rows={2} style={{ ...inp(false), resize: "none" }} />
              </div>
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: darkMode ? "#94a3b8" : "#64748b" }}>Cancel</button>
                <button type="submit" disabled={isLoading} className="flex-1 py-3 rounded-xl text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", opacity: isLoading ? 0.7 : 1 }}>{isLoading ? "Saving..." : initial ? "Update" : "Set Reminder"}</button>
              </div>
            </form>
          </div>
        </motion.div>
      </>}
    </AnimatePresence>
  );
}

export default function Reminders({ vehicleId: propVehicleId, embedded = false }) {
  const { vehicleId: paramId } = useParams();
  const vehicleId = propVehicleId || paramId;
  const dispatch = useDispatch();
  const { reminders, allReminders, isLoading, isCreating } = useSelector((s) => s.reminder);
  const { darkMode } = useSelector((s) => s.ui);
  const [modalOpen, setModalOpen] = useState(false);
  const [editReminder, setEditReminder] = useState(null);

  const displayReminders = vehicleId ? reminders : allReminders;

  useEffect(() => {
    if (!embedded) dispatch(setPageTitle("Reminders"));
    if (vehicleId) dispatch(fetchReminders({ vehicleId, params: {} }));
    else dispatch(fetchAllReminders({}));
  }, [vehicleId, dispatch, embedded]);

  const handleSubmit = async (data) => {
    let result;
    if (editReminder) result = await dispatch(updateReminder({ vehicleId, id: editReminder._id, data }));
    else result = await dispatch(createReminder({ vehicleId, data }));
    if (!result.error) { setModalOpen(false); setEditReminder(null); }
  };

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };

  const getUrgencyIcon = (dueDate, completed) => {
    if (completed) return { icon: HiOutlineCheckCircle, color: "#10B981" };
    const days = differenceInDays(new Date(dueDate), new Date());
    if (days < 0) return { icon: HiOutlineExclamationTriangle, color: "#F43F5E" };
    if (days <= 7) return { icon: HiOutlineClock, color: "#F59E0B" };
    return { icon: HiOutlineBell, color: "#2563EB" };
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>Reminders</h2>
          <p className="text-xs mt-0.5" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>{displayReminders.filter((r) => !r.isCompleted).length} pending</p>
        </div>
        {vehicleId && (
          <button onClick={() => { setEditReminder(null); setModalOpen(true); }} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", boxShadow: "0 4px 12px rgba(37,99,235,0.3)" }}>
            <HiOutlinePlus className="w-4 h-4" /> Add Reminder
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="skeleton rounded-2xl h-20" />)}</div>
      ) : displayReminders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "rgba(245,158,11,0.08)" }}>
            <HiOutlineBell className="w-8 h-8" style={{ color: "#F59E0B" }} />
          </div>
          <div className="text-center">
            <p className="text-sm font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>No reminders set</p>
            <p className="text-xs mt-1" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Set reminders to stay on top of maintenance</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {displayReminders.map((reminder, i) => {
            const { icon: Icon, color } = getUrgencyIcon(reminder.dueDate, reminder.isCompleted);
            const days = differenceInDays(new Date(reminder.dueDate), new Date());
            const priorityColor = PRIORITY_COLORS[reminder.priority] || "#64748b";
            return (
              <motion.div key={reminder._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="flex items-center gap-4 p-4 rounded-2xl" style={{ ...card, opacity: reminder.isCompleted ? 0.6 : 1 }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${color}12` }}>
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a", textDecoration: reminder.isCompleted ? "line-through" : "none" }}>{reminder.title}</p>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: `${priorityColor}12`, color: priorityColor }}>{reminder.priority}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-xs" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>{format(new Date(reminder.dueDate), "dd MMM yyyy")}</span>
                    {reminder.type && <span className="text-xs" style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>{reminder.type}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {!reminder.isCompleted && (
                    <span className="text-xs font-bold px-2 py-1 rounded-lg" style={{ background: days < 0 ? "rgba(244,63,94,0.1)" : days <= 7 ? "rgba(245,158,11,0.1)" : "rgba(16,185,129,0.1)", color: days < 0 ? "#F43F5E" : days <= 7 ? "#F59E0B" : "#10B981" }}>
                      {days < 0 ? "Overdue" : days === 0 ? "Today" : `${days}d`}
                    </span>
                  )}
                  <div className="flex gap-1">
                    {!reminder.isCompleted && vehicleId && (
                      <button onClick={() => dispatch(markReminderComplete({ vehicleId, id: reminder._id }))} className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer" style={{ background: "rgba(16,185,129,0.08)", color: "#10B981" }}><HiOutlineCheckCircle className="w-3.5 h-3.5" /></button>
                    )}
                    {vehicleId && <button onClick={() => { setEditReminder(reminder); setModalOpen(true); }} className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer" style={{ background: "rgba(37,99,235,0.08)", color: "#2563EB" }}><HiOutlinePencil className="w-3.5 h-3.5" /></button>}
                    {vehicleId && <button onClick={() => dispatch(deleteReminder({ vehicleId, id: reminder._id }))} className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer" style={{ background: "rgba(244,63,94,0.08)", color: "#F43F5E" }}><HiOutlineTrash className="w-3.5 h-3.5" /></button>}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
      {vehicleId && <ReminderModal open={modalOpen} onClose={() => { setModalOpen(false); setEditReminder(null); }} onSubmit={handleSubmit} initial={editReminder} isLoading={isCreating} darkMode={darkMode} />}
    </div>
  );
}
