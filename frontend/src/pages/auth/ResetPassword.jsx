import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { resetPassword } from "@redux/slices/authSlice";
import { HiOutlineLockClosed, HiOutlineEye, HiOutlineEyeSlash, HiOutlineArrowLeft } from "react-icons/hi2";
import { RiCarLine } from "react-icons/ri";

const schema = z.object({
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, { message: "Passwords do not match", path: ["confirmPassword"] });

export default function ResetPassword() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useParams();
  const { isLoading } = useSelector((s) => s.auth);
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    const result = await dispatch(resetPassword({ token, password: data.password }));
    if (!result.error) navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "radial-gradient(at 50% 30%, rgba(37,99,235,0.15) 0px, transparent 60%), #020617" }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)" }}>
            <RiCarLine className="w-5 h-5 text-white" />
          </div>
          <span className="text-base font-bold text-white tracking-tight">GarageHub Pro</span>
        </div>
        <div className="rounded-3xl p-8" style={{ background: "rgba(15,23,42,0.85)", border: "1px solid rgba(30,41,59,0.8)", backdropFilter: "blur(20px)", boxShadow: "0 24px 64px rgba(0,0,0,0.4)" }}>
          <div className="mb-7">
            <h1 className="text-2xl font-bold tracking-tight text-white mb-1.5">Create new password</h1>
            <p className="text-sm" style={{ color: "#475569" }}>Enter a strong new password for your account</p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {[
              { name: "password", label: "New Password", show: showPw, toggle: () => setShowPw(!showPw), placeholder: "Min 8 characters" },
              { name: "confirmPassword", label: "Confirm Password", show: showConfirm, toggle: () => setShowConfirm(!showConfirm), placeholder: "Repeat your password" },
            ].map((f) => (
              <div key={f.name}>
                <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "#64748b" }}>{f.label}</label>
                <div className="relative">
                  <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 pointer-events-none" style={{ color: "#334155" }} />
                  <input
                    type={f.show ? "text" : "password"}
                    placeholder={f.placeholder}
                    {...register(f.name)}
                    className="w-full pl-10 pr-11 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{ background: "#0a0f1e", border: errors[f.name] ? "1.5px solid #F43F5E" : "1.5px solid #1e293b", color: "#f1f5f9" }}
                    onFocus={(e) => { if (!errors[f.name]) e.target.style.borderColor = "#2563EB"; }}
                    onBlur={(e) => { if (!errors[f.name]) e.target.style.borderColor = "#1e293b"; }}
                  />
                  <button type="button" onClick={f.toggle} className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer" style={{ color: "#334155" }}>
                    {f.show ? <HiOutlineEyeSlash className="w-4.5 h-4.5" /> : <HiOutlineEye className="w-4.5 h-4.5" />}
                  </button>
                </div>
                {errors[f.name] && <p className="mt-1.5 text-xs" style={{ color: "#F43F5E" }}>{errors[f.name].message}</p>}
              </div>
            ))}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold text-white"
              style={{ background: isLoading ? "rgba(37,99,235,0.5)" : "linear-gradient(135deg, #2563EB, #0EA5E9)", boxShadow: "0 4px 20px rgba(37,99,235,0.3)", cursor: isLoading ? "not-allowed" : "pointer" }}
            >
              {isLoading ? <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} className="block w-4 h-4 rounded-full border-2 border-white/30 border-t-white" /> : "Reset password"}
            </button>
          </form>
          <div className="mt-6 pt-5" style={{ borderTop: "1px solid #1e293b" }}>
            <Link to="/login" className="flex items-center justify-center gap-2 text-sm font-semibold" style={{ color: "#475569" }}>
              <HiOutlineArrowLeft className="w-4 h-4" />
              Back to sign in
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
