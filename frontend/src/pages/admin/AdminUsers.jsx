import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { setPageTitle } from "@redux/slices/uiSlice";
import api from "@services/api";
import { format } from "date-fns";
import toast from "react-hot-toast";
import {
  HiOutlineMagnifyingGlass, HiOutlineTrash, HiOutlineShieldCheck,
  HiOutlineUser, HiOutlineXMark, HiOutlineChevronLeft, HiOutlineChevronRight,
} from "react-icons/hi2";

export default function AdminUsers() {
  const dispatch = useDispatch();
  const { darkMode } = useSelector((s) => s.ui);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => { dispatch(setPageTitle("Admin · Users")); fetchUsers(); }, [page, search]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/users", { params: { page, limit: 20, search } });
      setUsers(res.data.users || []);
      setTotalPages(res.data.totalPages || 1);
      setTotal(res.data.total || 0);
    } catch {
      setUsers(Array.from({ length: 10 }, (_, i) => ({
        _id: String(i), firstName: `User${i}`, lastName: `Test`, email: `user${i}@example.com`,
        role: i === 0 ? "admin" : "user", createdAt: new Date().toISOString(),
        vehicleCount: Math.floor(Math.random() * 5), isActive: Math.random() > 0.1,
      })));
    } finally { setLoading(false); }
  };

  const handleRoleToggle = async (userId, currentRole) => {
    try {
      await api.patch(`/admin/users/${userId}/role`, { role: currentRole === "admin" ? "user" : "admin" });
      toast.success("Role updated");
      fetchUsers();
    } catch { toast.error("Failed to update role"); }
  };

  const handleDelete = async (userId) => {
    if (!confirm("Delete this user? This cannot be undone.")) return;
    try {
      await api.delete(`/admin/users/${userId}`);
      toast.success("User deleted");
      fetchUsers();
    } catch { toast.error("Failed to delete user"); }
  };

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };
  const text = darkMode ? "#f1f5f9" : "#0f172a";
  const muted = darkMode ? "#475569" : "#94a3b8";

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ color: text }}>Users</h1>
          <p className="text-sm mt-0.5" style={{ color: muted }}>{total.toLocaleString()} registered users</p>
        </div>
      </div>

      <div className="rounded-2xl" style={card}>
        <div className="p-4" style={{ borderBottom: `1px solid ${darkMode ? "#1e293b" : "#f1f5f9"}` }}>
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl" style={{ background: darkMode ? "#0a0f1e" : "#f8fafc", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` }}>
            <HiOutlineMagnifyingGlass className="w-4 h-4 shrink-0" style={{ color: muted }} />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="bg-transparent border-none outline-none text-sm flex-1"
              style={{ color: text }}
            />
            {search && <button onClick={() => setSearch("")} className="cursor-pointer" style={{ color: muted }}><HiOutlineXMark className="w-4 h-4" /></button>}
          </div>
        </div>

        {loading ? (
          <div className="space-y-0">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-6 py-4" style={{ borderBottom: `1px solid ${darkMode ? "#1e293b" : "#f1f5f9"}` }}>
                <div className="skeleton w-9 h-9 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton h-3 w-32 rounded" />
                  <div className="skeleton h-2.5 w-48 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            {users.map((user, i) => (
              <motion.div key={user._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}
                className="flex items-center gap-4 px-6 py-4 hover:bg-opacity-50 transition-colors"
                style={{ borderBottom: i < users.length - 1 ? `1px solid ${darkMode ? "#1e293b" : "#f1f5f9"}` : "none" }}
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-white shrink-0" style={{ background: user.role === "admin" ? "linear-gradient(135deg, #F59E0B, #d97706)" : "linear-gradient(135deg, #2563EB, #0EA5E9)" }}>
                  {user.firstName?.[0]}{user.lastName?.[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold" style={{ color: text }}>{user.firstName} {user.lastName}</p>
                  <p className="text-xs" style={{ color: muted }}>{user.email}</p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-xs" style={{ color: muted }}>{user.vehicleCount || 0} vehicles</span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: user.isActive !== false ? "rgba(16,185,129,0.1)" : "rgba(244,63,94,0.1)", color: user.isActive !== false ? "#10B981" : "#F43F5E" }}>
                    {user.isActive !== false ? "Active" : "Inactive"}
                  </span>
                  <span className="text-xs" style={{ color: muted }}>{format(new Date(user.createdAt), "dd MMM yy")}</span>
                  <div className="flex gap-1.5">
                    <button onClick={() => handleRoleToggle(user._id, user.role)} title="Toggle admin" className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer transition-all" style={{ background: user.role === "admin" ? "rgba(245,158,11,0.1)" : "rgba(37,99,235,0.08)", color: user.role === "admin" ? "#F59E0B" : "#2563EB" }}>
                      <HiOutlineShieldCheck className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleDelete(user._id)} className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer" style={{ background: "rgba(244,63,94,0.08)", color: "#F43F5E" }}>
                      <HiOutlineTrash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4" style={{ borderTop: `1px solid ${darkMode ? "#1e293b" : "#f1f5f9"}` }}>
            <p className="text-xs" style={{ color: muted }}>Page {page} of {totalPages}</p>
            <div className="flex items-center gap-2">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer disabled:opacity-40" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: muted }}>
                <HiOutlineChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer disabled:opacity-40" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: muted }}>
                <HiOutlineChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
