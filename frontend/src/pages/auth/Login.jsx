import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { login } from "@redux/slices/authSlice";
import {
  HiOutlineEnvelope,
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineArrowRight,
} from "react-icons/hi2";
import { RiCarLine } from "react-icons/ri";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((s) => s.auth);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    const result = await dispatch(login(data));
    if (!result.error) navigate("/dashboard");
  };

  return (
    <div
      className="min-h-screen flex"
      style={{
        background:
          "radial-gradient(at 20% 30%, rgba(37,99,235,0.18) 0px, transparent 55%), radial-gradient(at 80% 70%, rgba(14,165,233,0.14) 0px, transparent 55%), #020617",
      }}
    >
      <div className="hidden lg:flex flex-1 flex-col justify-between p-12 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(at 30% 40%, rgba(37,99,235,0.2) 0px, transparent 60%), radial-gradient(at 70% 60%, rgba(14,165,233,0.15) 0px, transparent 60%), #020617",
          }}
        />
        <div className="absolute top-1/3 left-1/3 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none" style={{ background: "#2563EB" }} />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full blur-3xl opacity-15 pointer-events-none" style={{ background: "#0EA5E9" }} />

        <div className="relative flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)" }}
          >
            <RiCarLine className="w-5.5 h-5.5 text-white" />
          </div>
          <span className="text-lg font-bold text-white tracking-tight">GarageHub Pro</span>
        </div>

        <div className="relative space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white leading-tight tracking-tight mb-4">
              Every kilometer,
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #2563EB, #38BDF8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                perfectly tracked.
              </span>
            </h2>
            <p className="text-base leading-relaxed" style={{ color: "#475569" }}>
              Join 18,000+ vehicle owners who trust GarageHub Pro to manage their service history, fuel costs, insurance, and maintenance reminders.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { value: "50K+", label: "Vehicles" },
              { value: "2.4M+", label: "Fuel Logs" },
              { value: "890K+", label: "Service Records" },
              { value: "18K+", label: "Active Users" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <p
                  className="text-2xl font-bold tracking-tight"
                  style={{
                    background: "linear-gradient(135deg, #2563EB, #38BDF8)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {s.value}
                </p>
                <p className="text-xs mt-0.5" style={{ color: "#475569" }}>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <p className="relative text-xs" style={{ color: "#334155" }}>
          © {new Date().getFullYear()} GarageHub Pro. All rights reserved.
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex items-center gap-2.5 mb-8 justify-center">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)" }}
            >
              <RiCarLine className="w-5 h-5 text-white" />
            </div>
            <span className="text-base font-bold text-white tracking-tight">GarageHub Pro</span>
          </div>

          <div
            className="rounded-3xl p-8"
            style={{
              background: "rgba(15,23,42,0.8)",
              border: "1px solid rgba(30,41,59,0.8)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 24px 64px rgba(0,0,0,0.4)",
            }}
          >
            <div className="mb-8">
              <h1 className="text-2xl font-bold tracking-tight text-white mb-1.5">Welcome back</h1>
              <p className="text-sm" style={{ color: "#475569" }}>
                Sign in to your garage dashboard
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "#64748b" }}>
                  Email address
                </label>
                <div className="relative">
                  <HiOutlineEnvelope
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 pointer-events-none"
                    style={{ color: "#334155" }}
                  />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    {...register("email")}
                    className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{
                      background: "#0a0f1e",
                      border: errors.email ? "1.5px solid #F43F5E" : "1.5px solid #1e293b",
                      color: "#f1f5f9",
                    }}
                    onFocus={(e) => { if (!errors.email) e.target.style.borderColor = "#2563EB"; }}
                    onBlur={(e) => { if (!errors.email) e.target.style.borderColor = "#1e293b"; }}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 text-xs" style={{ color: "#F43F5E" }}>{errors.email.message}</p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider" style={{ color: "#64748b" }}>
                    Password
                  </label>
                  <Link to="/forgot-password" className="text-xs font-semibold transition-colors" style={{ color: "#2563EB" }}>
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <HiOutlineLockClosed
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 pointer-events-none"
                    style={{ color: "#334155" }}
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    {...register("password")}
                    className="w-full pl-10 pr-11 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{
                      background: "#0a0f1e",
                      border: errors.password ? "1.5px solid #F43F5E" : "1.5px solid #1e293b",
                      color: "#f1f5f9",
                    }}
                    onFocus={(e) => { if (!errors.password) e.target.style.borderColor = "#2563EB"; }}
                    onBlur={(e) => { if (!errors.password) e.target.style.borderColor = "#1e293b"; }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer"
                    style={{ color: "#334155" }}
                  >
                    {showPassword
                      ? <HiOutlineEyeSlash className="w-4.5 h-4.5" />
                      : <HiOutlineEye className="w-4.5 h-4.5" />
                    }
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-xs" style={{ color: "#F43F5E" }}>{errors.password.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl text-sm font-bold text-white transition-all duration-200 mt-2"
                style={{
                  background: isLoading ? "rgba(37,99,235,0.5)" : "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)",
                  boxShadow: isLoading ? "none" : "0 4px 20px rgba(37,99,235,0.35)",
                  cursor: isLoading ? "not-allowed" : "pointer",
                }}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                      className="block w-4 h-4 rounded-full border-2 border-white/30 border-t-white"
                    />
                    Signing in...
                  </span>
                ) : (
                  <>
                    Sign in
                    <HiOutlineArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-sm mt-6" style={{ color: "#334155" }}>
              Don't have an account?{" "}
              <Link to="/register" className="font-semibold transition-colors" style={{ color: "#2563EB" }}>
                Create one free
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
