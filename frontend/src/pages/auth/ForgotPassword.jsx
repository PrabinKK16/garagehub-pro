import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { forgotPassword } from "@redux/slices/authSlice";
import { HiOutlineEnvelope, HiOutlineArrowLeft, HiOutlineCheckCircle } from "react-icons/hi2";
import { RiCarLine } from "react-icons/ri";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
});

export default function ForgotPassword() {
  const dispatch = useDispatch();
  const { isLoading } = useSelector((s) => s.auth);
  const [sent, setSent] = useState(false);

  const { register, handleSubmit, formState: { errors }, getValues } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    const result = await dispatch(forgotPassword(data));
    if (!result.error) setSent(true);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ background: "radial-gradient(at 50% 30%, rgba(37,99,235,0.15) 0px, transparent 60%), #020617" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-md"
      >
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)" }}>
            <RiCarLine className="w-5 h-5 text-white" />
          </div>
          <span className="text-base font-bold text-white tracking-tight">GarageHub Pro</span>
        </div>

        <div className="rounded-3xl p-8" style={{ background: "rgba(15,23,42,0.85)", border: "1px solid rgba(30,41,59,0.8)", backdropFilter: "blur(20px)", boxShadow: "0 24px 64px rgba(0,0,0,0.4)" }}>
          {!sent ? (
            <>
              <div className="mb-7">
                <h1 className="text-2xl font-bold tracking-tight text-white mb-1.5">Reset your password</h1>
                <p className="text-sm" style={{ color: "#475569" }}>Enter your email and we'll send you a reset link</p>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "#64748b" }}>Email address</label>
                  <div className="relative">
                    <HiOutlineEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 pointer-events-none" style={{ color: "#334155" }} />
                    <input
                      type="email"
                      placeholder="you@example.com"
                      {...register("email")}
                      className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                      style={{ background: "#0a0f1e", border: errors.email ? "1.5px solid #F43F5E" : "1.5px solid #1e293b", color: "#f1f5f9" }}
                      onFocus={(e) => { if (!errors.email) e.target.style.borderColor = "#2563EB"; }}
                      onBlur={(e) => { if (!errors.email) e.target.style.borderColor = "#1e293b"; }}
                    />
                  </div>
                  {errors.email && <p className="mt-1.5 text-xs" style={{ color: "#F43F5E" }}>{errors.email.message}</p>}
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold text-white transition-all duration-200"
                  style={{ background: isLoading ? "rgba(37,99,235,0.5)" : "linear-gradient(135deg, #2563EB, #0EA5E9)", boxShadow: "0 4px 20px rgba(37,99,235,0.3)", cursor: isLoading ? "not-allowed" : "pointer" }}
                >
                  {isLoading ? (
                    <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} className="block w-4 h-4 rounded-full border-2 border-white/30 border-t-white" />
                  ) : "Send reset link"}
                </button>
              </form>
            </>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(16,185,129,0.12)" }}>
                <HiOutlineCheckCircle className="w-8 h-8" style={{ color: "#10B981" }} />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Check your inbox</h2>
              <p className="text-sm mb-1" style={{ color: "#475569" }}>We sent a reset link to</p>
              <p className="text-sm font-semibold mb-6" style={{ color: "#60a5fa" }}>{getValues("email")}</p>
              <p className="text-xs" style={{ color: "#334155" }}>Didn't receive it? Check spam or <button onClick={() => setSent(false)} className="underline cursor-pointer" style={{ color: "#2563EB" }}>try again</button></p>
            </motion.div>
          )}
          <div className="mt-6 pt-5" style={{ borderTop: "1px solid #1e293b" }}>
            <Link to="/login" className="flex items-center justify-center gap-2 text-sm font-semibold transition-colors" style={{ color: "#475569" }}>
              <HiOutlineArrowLeft className="w-4 h-4" />
              Back to sign in
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
