import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { useDropzone } from "react-dropzone";
import { setPageTitle } from "@redux/slices/uiSlice";
import { format } from "date-fns";
import api from "@services/api";
import toast from "react-hot-toast";
import {
  HiOutlineDocumentText, HiOutlinePlus, HiOutlineXMark, HiOutlineArrowDownTray,
  HiOutlineEye, HiOutlineTrash, HiOutlinePhoto, HiOutlineDocument,
} from "react-icons/hi2";

const DOC_TYPES = ["Insurance", "Registration Certificate", "Pollution Certificate", "Warranty Card", "Service Invoice", "Purchase Invoice", "Loan Document", "Other"];
const TYPE_COLORS = { Insurance: "#10B981", "Registration Certificate": "#2563EB", "Pollution Certificate": "#06B6D4", "Warranty Card": "#F59E0B", "Service Invoice": "#0EA5E9", "Purchase Invoice": "#8B5CF6", "Loan Document": "#F43F5E", Other: "#64748b" };

function UploadModal({ open, onClose, vehicleId, onSuccess, darkMode }) {
  const [file, setFile] = useState(null);
  const [docType, setDocType] = useState("");
  const [label, setLabel] = useState("");
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback((files) => { if (files[0]) setFile(files[0]); }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, maxFiles: 1, accept: { "image/*": [], "application/pdf": [] } });

  const handleUpload = async () => {
    if (!file || !docType) { toast.error("Select a document type and file"); return; }
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("documentType", docType);
      formData.append("label", label || docType);
      await api.post(`/vehicles/${vehicleId}/documents`, formData, { headers: { "Content-Type": "multipart/form-data" } });
      toast.success("Document uploaded");
      onSuccess();
      onClose();
      setFile(null); setDocType(""); setLabel("");
    } catch { toast.error("Upload failed"); }
    finally { setUploading(false); }
  };

  if (!open) return null;
  const inp = { background: darkMode ? "#0a0f1e" : "#f8fafc", border: `1.5px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, color: darkMode ? "#f1f5f9" : "#0f172a", width: "100%", padding: "0.75rem 0.875rem", borderRadius: "0.75rem", fontSize: "0.875rem", outline: "none" };

  return (
    <AnimatePresence>
      {open && <>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={onClose} />
        <motion.div initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl p-6" style={{ background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, boxShadow: "0 24px 64px rgba(0,0,0,0.35)" }}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>Upload Document</h2>
              <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: darkMode ? "#64748b" : "#94a3b8" }}><HiOutlineXMark className="w-4 h-4" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Document Type</label>
                <select value={docType} onChange={(e) => setDocType(e.target.value)} style={inp}>
                  <option value="">Select type...</option>
                  {DOC_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Label (optional)</label>
                <input type="text" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="e.g. FY 2024-25 Insurance" style={inp} />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>File</label>
                {file ? (
                  <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: darkMode ? "#0a0f1e" : "#f8fafc", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` }}>
                    <HiOutlineDocument className="w-5 h-5 shrink-0" style={{ color: "#2563EB" }} />
                    <span className="text-sm flex-1 truncate" style={{ color: darkMode ? "#94a3b8" : "#64748b" }}>{file.name}</span>
                    <button onClick={() => setFile(null)} className="cursor-pointer" style={{ color: darkMode ? "#475569" : "#94a3b8" }}><HiOutlineXMark className="w-4 h-4" /></button>
                  </div>
                ) : (
                  <div {...getRootProps()} className="flex flex-col items-center justify-center h-28 rounded-xl cursor-pointer" style={{ border: `2px dashed ${isDragActive ? "#2563EB" : darkMode ? "#1e293b" : "#e2e8f0"}`, background: darkMode ? "#0a0f1e" : "#f8fafc" }}>
                    <input {...getInputProps()} />
                    <HiOutlineArrowDownTray className="w-6 h-6 mb-2" style={{ color: "#2563EB" }} />
                    <p className="text-xs font-semibold" style={{ color: darkMode ? "#475569" : "#64748b" }}>Drop file or click to upload</p>
                    <p className="text-xs mt-0.5" style={{ color: darkMode ? "#334155" : "#94a3b8" }}>PDF, JPG, PNG up to 10MB</p>
                  </div>
                )}
              </div>
              <div className="flex gap-3 pt-1">
                <button onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: darkMode ? "#94a3b8" : "#64748b" }}>Cancel</button>
                <button onClick={handleUpload} disabled={uploading || !file || !docType} className="flex-1 py-3 rounded-xl text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", opacity: (uploading || !file || !docType) ? 0.6 : 1, cursor: (uploading || !file || !docType) ? "not-allowed" : "pointer" }}>
                  {uploading ? "Uploading..." : "Upload"}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </>}
    </AnimatePresence>
  );
}

export default function Documents({ vehicleId: propVehicleId, embedded = false }) {
  const { vehicleId: paramId } = useParams();
  const vehicleId = propVehicleId || paramId;
  const dispatch = useDispatch();
  const { darkMode } = useSelector((s) => s.ui);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchDocs = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/vehicles/${vehicleId}/documents`);
      setDocuments(res.data.documents || []);
    } catch { toast.error("Failed to load documents"); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    if (!embedded) dispatch(setPageTitle("Documents"));
    fetchDocs();
  }, [vehicleId, embedded]);

  const handleDelete = async (docId) => {
    try {
      await api.delete(`/vehicles/${vehicleId}/documents/${docId}`);
      toast.success("Document deleted");
      fetchDocs();
    } catch { toast.error("Failed to delete"); }
  };

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>Document Vault</h2>
          <p className="text-xs mt-0.5" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>{documents.length} documents stored securely</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", boxShadow: "0 4px 12px rgba(37,99,235,0.3)" }}>
          <HiOutlinePlus className="w-4 h-4" /> Upload
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{[1,2,3,4].map(i => <div key={i} className="skeleton rounded-2xl h-28" />)}</div>
      ) : documents.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "rgba(37,99,235,0.08)" }}>
            <HiOutlineDocumentText className="w-8 h-8" style={{ color: "#2563EB" }} />
          </div>
          <div className="text-center">
            <p className="text-sm font-bold" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>No documents yet</p>
            <p className="text-xs mt-1" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>Upload insurance, registration, and other vehicle documents</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {documents.map((doc, i) => {
            const color = TYPE_COLORS[doc.documentType] || "#64748b";
            const isImage = doc.fileUrl?.match(/\.(jpg|jpeg|png|webp|gif)/i);
            return (
              <motion.div key={doc._id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-2xl p-4 flex items-center gap-4" style={card}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 overflow-hidden" style={{ background: `${color}12` }}>
                  {isImage && doc.fileUrl
                    ? <img src={doc.fileUrl} alt={doc.label} className="w-full h-full object-cover" />
                    : <HiOutlineDocumentText className="w-6 h-6" style={{ color }} />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>{doc.label || doc.documentType}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs font-semibold px-1.5 py-0.5 rounded-full" style={{ background: `${color}12`, color }}>{doc.documentType}</span>
                    {doc.uploadedAt && <span className="text-xs" style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>{format(new Date(doc.uploadedAt), "dd MMM yyyy")}</span>}
                  </div>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  {doc.fileUrl && (
                    <>
                      <a href={doc.fileUrl} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(37,99,235,0.08)", color: "#2563EB" }}>
                        <HiOutlineEye className="w-3.5 h-3.5" />
                      </a>
                      <a href={doc.fileUrl} download className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(16,185,129,0.08)", color: "#10B981" }}>
                        <HiOutlineArrowDownTray className="w-3.5 h-3.5" />
                      </a>
                    </>
                  )}
                  <button onClick={() => handleDelete(doc._id)} className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer" style={{ background: "rgba(244,63,94,0.08)", color: "#F43F5E" }}>
                    <HiOutlineTrash className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
      <UploadModal open={modalOpen} onClose={() => setModalOpen(false)} vehicleId={vehicleId} onSuccess={fetchDocs} darkMode={darkMode} />
    </div>
  );
}
