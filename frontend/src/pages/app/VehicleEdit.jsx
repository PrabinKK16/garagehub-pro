import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDropzone } from "react-dropzone";
import { fetchVehicleById, updateVehicle } from "@redux/slices/vehicleSlice";
import { HiOutlineArrowLeft, HiOutlinePhoto, HiOutlineXMark, HiOutlineArrowRight } from "react-icons/hi2";
import { format } from "date-fns";

const schema = z.object({
  name: z.string().min(2),
  make: z.string().min(1),
  model: z.string().min(1),
  year: z.coerce.number().min(1900).max(new Date().getFullYear() + 1),
  fuelType: z.enum(["Petrol", "Diesel", "Electric", "Hybrid", "CNG"]),
  registrationNumber: z.string().min(2),
  odometer: z.coerce.number().min(0).optional(),
  variant: z.string().optional(),
  transmission: z.string().optional(),
  vinNumber: z.string().optional(),
  purchaseDate: z.string().optional(),
  purchasePrice: z.coerce.number().min(0).optional(),
  notes: z.string().optional(),
});

const FIELD_CONFIG = {
  name: { label: "Vehicle Name", placeholder: "e.g. My Swift", type: "text" },
  make: { label: "Make", placeholder: "e.g. Maruti Suzuki", type: "text" },
  model: { label: "Model", placeholder: "e.g. Swift", type: "text" },
  year: { label: "Year", placeholder: "2022", type: "number" },
  variant: { label: "Variant", placeholder: "e.g. ZXi AMT", type: "text" },
  fuelType: { label: "Fuel Type", type: "select", options: ["Petrol", "Diesel", "Electric", "Hybrid", "CNG"] },
  transmission: { label: "Transmission", type: "select", options: ["", "Manual", "Automatic", "CVT", "AMT", "DCT"] },
  vinNumber: { label: "VIN Number", placeholder: "Vehicle Identification Number", type: "text" },
  registrationNumber: { label: "Registration Number", placeholder: "e.g. MH12AB1234", type: "text" },
  odometer: { label: "Current Odometer (km)", placeholder: "e.g. 12500", type: "number" },
  purchaseDate: { label: "Purchase Date", type: "date" },
  purchasePrice: { label: "Purchase Price (₹)", placeholder: "e.g. 850000", type: "number" },
  notes: { label: "Notes", placeholder: "Any additional notes...", type: "textarea" },
};

const SECTIONS = [
  { title: "Basic Info", fields: ["name", "make", "model", "year", "variant"] },
  { title: "Technical", fields: ["fuelType", "transmission", "vinNumber", "registrationNumber", "odometer"] },
  { title: "Purchase", fields: ["purchaseDate", "purchasePrice", "notes"] },
];

export default function VehicleEdit() {
  const { vehicleId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentVehicle: vehicle, isUpdating } = useSelector((s) => s.vehicle);
  const { darkMode } = useSelector((s) => s.ui);
  const [coverPreview, setCoverPreview] = useState(null);
  const [coverFile, setCoverFile] = useState(null);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({ resolver: zodResolver(schema) });

  useEffect(() => {
    dispatch(fetchVehicleById(vehicleId));
  }, [vehicleId, dispatch]);

  useEffect(() => {
    if (vehicle) {
      reset({
        ...vehicle,
        purchaseDate: vehicle.purchaseDate ? format(new Date(vehicle.purchaseDate), "yyyy-MM-dd") : "",
      });
      if (vehicle.coverImage) setCoverPreview(vehicle.coverImage);
    }
  }, [vehicle, reset]);

  const onDrop = useCallback((files) => {
    const file = files[0];
    if (file) { setCoverFile(file); setCoverPreview(URL.createObjectURL(file)); }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { "image/*": [] }, maxFiles: 1 });

  const onSubmit = async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([k, v]) => { if (v !== undefined && v !== "") formData.append(k, v); });
    if (coverFile) formData.append("coverImage", coverFile);
    const result = await dispatch(updateVehicle({ id: vehicleId, data: formData }));
    if (!result.error) navigate(`/garage/${vehicleId}`);
  };

  const inputStyle = (hasError) => ({
    background: darkMode ? "#0a0f1e" : "#f8fafc",
    border: `1.5px solid ${hasError ? "#F43F5E" : darkMode ? "#1e293b" : "#e2e8f0"}`,
    color: darkMode ? "#f1f5f9" : "#0f172a",
  });

  const cardStyle = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };

  if (!vehicle) return <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="skeleton rounded-2xl h-48"/>)}</div>;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link to={`/garage/${vehicleId}`} className="flex items-center gap-1.5 text-sm font-medium" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>
          <HiOutlineArrowLeft className="w-4 h-4" />
          Back to Vehicle
        </Link>
      </div>
      <div>
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>Edit Vehicle</h1>
        <p className="text-sm mt-0.5" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>{vehicle.make} {vehicle.model} · {vehicle.year}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="rounded-2xl p-6" style={cardStyle}>
          <h3 className="text-sm font-bold mb-4" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>Cover Image</h3>
          {coverPreview ? (
            <div className="relative rounded-xl overflow-hidden h-48">
              <img src={coverPreview} alt="Cover" className="w-full h-full object-cover" />
              <button type="button" onClick={() => { setCoverPreview(null); setCoverFile(null); }} className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer" style={{ background: "rgba(0,0,0,0.5)" }}>
                <HiOutlineXMark className="w-4 h-4 text-white" />
              </button>
            </div>
          ) : (
            <div {...getRootProps()} className="flex flex-col items-center justify-center h-48 rounded-xl cursor-pointer transition-all duration-200" style={{ border: `2px dashed ${isDragActive ? "#2563EB" : darkMode ? "#1e293b" : "#e2e8f0"}`, background: darkMode ? "#0a0f1e" : "#f8fafc" }}>
              <input {...getInputProps()} />
              <HiOutlinePhoto className="w-8 h-8 mb-2" style={{ color: "#2563EB" }} />
              <p className="text-sm font-semibold" style={{ color: darkMode ? "#475569" : "#64748b" }}>Upload new cover image</p>
            </div>
          )}
        </div>

        {SECTIONS.map((section, si) => (
          <div key={section.title} className="rounded-2xl p-6" style={cardStyle}>
            <h3 className="text-sm font-bold mb-5" style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>{section.title}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {section.fields.map((field) => {
                const config = FIELD_CONFIG[field];
                const error = errors[field];
                return (
                  <div key={field} className={config.type === "textarea" ? "sm:col-span-2" : ""}>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: darkMode ? "#475569" : "#94a3b8" }}>{config.label}</label>
                    {config.type === "select" ? (
                      <select {...register(field)} className="w-full px-3.5 py-3 rounded-xl text-sm outline-none" style={inputStyle(error)}>
                        {config.options.map((o) => <option key={o} value={o}>{o || "Select..."}</option>)}
                      </select>
                    ) : config.type === "textarea" ? (
                      <textarea {...register(field)} placeholder={config.placeholder} rows={3} className="w-full px-3.5 py-3 rounded-xl text-sm outline-none resize-none" style={inputStyle(error)} />
                    ) : (
                      <input type={config.type} placeholder={config.placeholder} {...register(field)} className="w-full px-3.5 py-3 rounded-xl text-sm outline-none transition-all duration-200" style={inputStyle(error)} onFocus={(e) => { if (!error) e.target.style.borderColor = "#2563EB"; }} onBlur={(e) => { if (!error) e.target.style.borderColor = darkMode ? "#1e293b" : "#e2e8f0"; }} />
                    )}
                    {error && <p className="mt-1.5 text-xs" style={{ color: "#F43F5E" }}>{error.message}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div className="flex items-center gap-3 justify-end">
          <Link to={`/garage/${vehicleId}`} className="px-5 py-3 rounded-xl text-sm font-semibold" style={{ background: darkMode ? "#1e293b" : "#f1f5f9", color: darkMode ? "#94a3b8" : "#64748b" }}>
            Cancel
          </Link>
          <button type="submit" disabled={isUpdating} className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white" style={{ background: isUpdating ? "rgba(37,99,235,0.5)" : "linear-gradient(135deg, #2563EB, #0EA5E9)", cursor: isUpdating ? "not-allowed" : "pointer" }}>
            {isUpdating ? <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} className="block w-4 h-4 rounded-full border-2 border-white/30 border-t-white" /> : <><span>Save Changes</span><HiOutlineArrowRight className="w-4 h-4" /></>}
          </button>
        </div>
      </form>
    </div>
  );
}
