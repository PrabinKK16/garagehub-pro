import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { register as registerUser } from "@redux/slices/authSlice";
import {
  HiOutlineEnvelope,
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineUser,
  HiOutlineArrowRight,
  HiOutlineArrowLeft,
  HiOutlineCheckCircle,
} from "react-icons/hi2";
import { RiCarLine } from "react-icons/ri";

const step1Schema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
});

const step2Schema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

const STEPS = ["Personal Info", "Account Setup", "All Set!"];

function PasswordStrength({ password }) {
  const checks = [
    { label: "8+ characters", ok: password?.length >= 8 },
    { label: "Uppercase", ok: /[A-Z]/.test(password || "") },
    { label: "Number", ok: /[0-9]/.test(password || "") },
    { label: "Special char", ok: /[^A-Za-z0-9]/.test(password || "") },
  ];
  const strength = checks.filter((c) => c.ok).length;
  const color = strength <= 1 ? "#F43F5E" : strength <= 2 ? "#F59E0B" : strength <= 3 ? "#0EA5E9" : "#10B981";
  const label = ["Weak", "Fair", "Good", "Strong"][strength - 1] || "";

  if (!password) return null;

  return (
    <div className="mt-2.5 space-y-2">
      <div className="flex gap-1.5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="flex-1 h-1 rounded-full transition-all duration-300"
            style={{ background: i <= strength ? color : "#1e293b" }}
          />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <div className="flex gap-3 flex-wrap">
          {checks.map((c) => (
            <span key={c.label} className="flex items-center gap-1 text-xs" style={{ color: c.ok ? "#10B981" : "#334155" }}>
              <HiOutlineCheckCircle className="w-3 h-3" />
              {c.label}
            </span>
          ))}
        </div>
        {label && <span className="text-xs font-semibold" style={{ color }}>{label}</span>}
      </div>
    </div>
  );
}

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((s) => s.auth);
  const [step, setStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [formData, setFormData] = useState({});

  const form1 = useForm({ resolver: zodResolver(step1Schema) });
  const form2 = useForm({ resolver: zodResolver(step2Schema) });
  const watchedPassword = form2.watch("password");

  const handleStep1 = (data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(1);
  };

  const handleStep2 = async (data) => {
    const payload = { ...formData, email: data.email, password: data.password };
    const result = await dispatch(registerUser(payload));
    if (!result.error) {
      setStep(2);
      setTimeout(() => navigate("/dashboard"), 1600);
    }
  };

  return (
    <div
      className="min-h-screen flex"
      style={{
        background:
          "radial-gradient(at 80% 20%, rgba(37,99,235,0.18) 0px, transparent 55%), radial-gradient(at 20% 80%, rgba(14,165,233,0.14) 0px, transparent 55%), #020617",
      }}
    >
      <div className="hidden lg:flex flex-1 flex-col justify-between p-12 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(at 40% 50%, rgba(37,99,235,0.18) 0px, transparent 60%), #020617",
          }}
        />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none" style={{ background: "#2563EB" }} />

        <div className="relative flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)" }}
          >
            <RiCarLine className="w-5.5 h-5.5 text-white" />
          </div>
          <span className="text-lg font-bold text-white tracking-tight">GarageHub Pro</span>
        </div>

        <div className="relative space-y-5">
          <h2 className="text-4xl font-bold text-white tracking-tight leading-tight">
            Your vehicles deserve
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #2563EB, #38BDF8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              better care.
            </span>
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "#475569" }}>
            Start tracking your vehicle's health, service history, and ownership costs in minutes. Free forever plan included.
          </p>

          <div className="space-y-3 pt-2">
            {[
              "Complete vehicle service history",
              "Smart maintenance reminders",
              "Fuel efficiency analytics",
              "Secure document vault",
              "Insurance renewal tracking",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(16,185,129,0.15)" }}>
                  <HiOutlineCheckCircle className="w-3 h-3" style={{ color: "#10B981" }} />
                </div>
                <span className="text-sm" style={{ color: "#64748b" }}>{item}</span>
              </div>
            ))}
          </div>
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

          <div className="flex items-center gap-2 mb-6">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div
                  className="flex items-center gap-2 shrink-0"
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300"
                    style={{
                      background: i <= step ? "linear-gradient(135deg, #2563EB, #0EA5E9)" : "rgba(30,41,59,0.8)",
                      color: i <= step ? "white" : "#334155",
                    }}
                  >
                    {i < step ? <HiOutlineCheckCircle className="w-4 h-4" /> : i + 1}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="hidden sm:block text-xs font-medium truncate" style={{ color: i <= step ? "#60a5fa" : "#334155" }}>
                      {s}
                    </div>
                  )}
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className="flex-1 h-px transition-all duration-500"
                    style={{ background: i < step ? "linear-gradient(90deg, #2563EB, #0EA5E9)" : "#1e293b" }}
                  />
                )}
              </div>
            ))}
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
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="mb-7">
                    <h1 className="text-2xl font-bold tracking-tight text-white mb-1.5">Create your account</h1>
                    <p className="text-sm" style={{ color: "#475569" }}>Start your vehicle ownership journey</p>
                  </div>

                  <form onSubmit={form1.handleSubmit(handleStep1)} className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { name: "firstName", label: "First Name", placeholder: "Arjun" },
                        { name: "lastName", label: "Last Name", placeholder: "Mehta" },
                      ].map((f) => (
                        <div key={f.name}>
                          <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "#64748b" }}>
                            {f.label}
                          </label>
                          <div className="relative">
                            <HiOutlineUser className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: "#334155" }} />
                            <input
                              type="text"
                              placeholder={f.placeholder}
                              {...form1.register(f.name)}
                              className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                              style={{
                                background: "#0a0f1e",
                                border: form1.formState.errors[f.name] ? "1.5px solid #F43F5E" : "1.5px solid #1e293b",
                                color: "#f1f5f9",
                              }}
                              onFocus={(e) => { if (!form1.formState.errors[f.name]) e.target.style.borderColor = "#2563EB"; }}
                              onBlur={(e) => { if (!form1.formState.errors[f.name]) e.target.style.borderColor = "#1e293b"; }}
                            />
                          </div>
                          {form1.formState.errors[f.name] && (
                            <p className="mt-1 text-xs" style={{ color: "#F43F5E" }}>{form1.formState.errors[f.name].message}</p>
                          )}
                        </div>
                      ))}
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl text-sm font-bold text-white transition-all duration-200"
                      style={{
                        background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)",
                        boxShadow: "0 4px 20px rgba(37,99,235,0.35)",
                      }}
                    >
                      Continue
                      <HiOutlineArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="mb-7">
                    <button
                      onClick={() => setStep(0)}
                      className="flex items-center gap-1.5 text-xs font-semibold mb-4 cursor-pointer transition-colors"
                      style={{ color: "#475569" }}
                      onMouseEnter={(e) => e.currentTarget.style.color = "#94a3b8"}
                      onMouseLeave={(e) => e.currentTarget.style.color = "#475569"}
                    >
                      <HiOutlineArrowLeft className="w-3.5 h-3.5" />
                      Back
                    </button>
                    <h1 className="text-2xl font-bold tracking-tight text-white mb-1.5">Set up your login</h1>
                    <p className="text-sm" style={{ color: "#475569" }}>
                      Welcome, {formData.firstName}! Choose your credentials.
                    </p>
                  </div>

                  <form onSubmit={form2.handleSubmit(handleStep2)} className="space-y-5">
                    <div>
                      <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "#64748b" }}>
                        Email address
                      </label>
                      <div className="relative">
                        <HiOutlineEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 pointer-events-none" style={{ color: "#334155" }} />
                        <input
                          type="email"
                          placeholder="you@example.com"
                          {...form2.register("email")}
                          className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                          style={{
                            background: "#0a0f1e",
                            border: form2.formState.errors.email ? "1.5px solid #F43F5E" : "1.5px solid #1e293b",
                            color: "#f1f5f9",
                          }}
                          onFocus={(e) => { if (!form2.formState.errors.email) e.target.style.borderColor = "#2563EB"; }}
                          onBlur={(e) => { if (!form2.formState.errors.email) e.target.style.borderColor = "#1e293b"; }}
                        />
                      </div>
                      {form2.formState.errors.email && (
                        <p className="mt-1.5 text-xs" style={{ color: "#F43F5E" }}>{form2.formState.errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "#64748b" }}>
                        Password
                      </label>
                      <div className="relative">
                        <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 pointer-events-none" style={{ color: "#334155" }} />
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a strong password"
                          {...form2.register("password")}
                          className="w-full pl-10 pr-11 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                          style={{
                            background: "#0a0f1e",
                            border: form2.formState.errors.password ? "1.5px solid #F43F5E" : "1.5px solid #1e293b",
                            color: "#f1f5f9",
                          }}
                          onFocus={(e) => { if (!form2.formState.errors.password) e.target.style.borderColor = "#2563EB"; }}
                          onBlur={(e) => { if (!form2.formState.errors.password) e.target.style.borderColor = "#1e293b"; }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer"
                          style={{ color: "#334155" }}
                        >
                          {showPassword ? <HiOutlineEyeSlash className="w-4.5 h-4.5" /> : <HiOutlineEye className="w-4.5 h-4.5" />}
                        </button>
                      </div>
                      <PasswordStrength password={watchedPassword} />
                      {form2.formState.errors.password && (
                        <p className="mt-1.5 text-xs" style={{ color: "#F43F5E" }}>{form2.formState.errors.password.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "#64748b" }}>
                        Confirm Password
                      </label>
                      <div className="relative">
                        <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 pointer-events-none" style={{ color: "#334155" }} />
                        <input
                          type={showConfirm ? "text" : "password"}
                          placeholder="Confirm your password"
                          {...form2.register("confirmPassword")}
                          className="w-full pl-10 pr-11 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                          style={{
                            background: "#0a0f1e",
                            border: form2.formState.errors.confirmPassword ? "1.5px solid #F43F5E" : "1.5px solid #1e293b",
                            color: "#f1f5f9",
                          }}
                          onFocus={(e) => { if (!form2.formState.errors.confirmPassword) e.target.style.borderColor = "#2563EB"; }}
                          onBlur={(e) => { if (!form2.formState.errors.confirmPassword) e.target.style.borderColor = "#1e293b"; }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirm(!showConfirm)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer"
                          style={{ color: "#334155" }}
                        >
                          {showConfirm ? <HiOutlineEyeSlash className="w-4.5 h-4.5" /> : <HiOutlineEye className="w-4.5 h-4.5" />}
                        </button>
                      </div>
                      {form2.formState.errors.confirmPassword && (
                        <p className="mt-1.5 text-xs" style={{ color: "#F43F5E" }}>{form2.formState.errors.confirmPassword.message}</p>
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
                          Creating account...
                        </span>
                      ) : (
                        <>
                          Create account
                          <HiOutlineArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>

                  <p className="text-center text-xs mt-5 leading-relaxed" style={{ color: "#334155" }}>
                    By creating an account, you agree to our{" "}
                    <Link to="/terms" className="underline" style={{ color: "#475569" }}>Terms</Link>
                    {" "}and{" "}
                    <Link to="/privacy" className="underline" style={{ color: "#475569" }}>Privacy Policy</Link>
                  </p>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
                  className="text-center py-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.1, type: "spring", bounce: 0.5 }}
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ background: "rgba(16,185,129,0.15)" }}
                  >
                    <HiOutlineCheckCircle className="w-10 h-10" style={{ color: "#10B981" }} />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">You're all set!</h2>
                  <p className="text-sm" style={{ color: "#475569" }}>
                    Welcome to GarageHub Pro, {formData.firstName}. Redirecting to your dashboard...
                  </p>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.5 }}
                    className="h-1 rounded-full mt-8 mx-auto max-w-xs"
                    style={{ background: "linear-gradient(90deg, #2563EB, #0EA5E9)" }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {step < 2 && (
            <p className="text-center text-sm mt-5" style={{ color: "#334155" }}>
              Already have an account?{" "}
              <Link to="/login" className="font-semibold" style={{ color: "#2563EB" }}>
                Sign in
              </Link>
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
