import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { login } from "@redux/slices/authSlice";
import { HiOutlineEnvelope, HiOutlineLockClosed, HiOutlineEye, HiOutlineEyeSlash } from "react-icons/hi2";
import { RiCarLine } from "react-icons/ri";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const grad = "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)";
const gradText = { background: grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" };

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((s) => s.auth);
  const [showPw, setShowPw] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    const result = await dispatch(login(data));
    if (!result.error) navigate("/dashboard");
  };

  const inp = (err) => ({
    width: "100%", padding: "12px 14px 12px 42px", borderRadius: 12, fontSize: 14, outline: "none",
    background: "#0a0f1e", border: `1.5px solid ${err ? "#F43F5E" : "#1e293b"}`, color: "#f1f5f9",
    transition: "border-color 0.2s",
  });

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: "radial-gradient(at 20% 30%, rgba(37,99,235,0.18) 0px, transparent 55%), radial-gradient(at 80% 70%, rgba(14,165,233,0.14) 0px, transparent 55%), #020617" }}>
      {/* Left panel */}
      <div style={{ flex: 1, padding: "48px", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "30%", left: "20%", width: 300, height: 300, borderRadius: "50%", background: "#2563EB", opacity: 0.15, filter: "blur(80px)", pointerEvents: "none" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: 11, background: grad, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <RiCarLine style={{ width: 20, height: 20, color: "#fff" }} />
          </div>
          <span style={{ fontSize: 17, fontWeight: 800, color: "#f1f5f9" }}>GarageHub Pro</span>
        </div>
        <div style={{ position: "relative" }}>
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            style={{ fontSize: 40, fontWeight: 800, color: "#f8fafc", letterSpacing: "-0.04em", lineHeight: 1.1, marginBottom: 16 }}>
            Every kilometer,<br /><span style={gradText}>perfectly tracked.</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontSize: 15, color: "#475569", lineHeight: 1.7, marginBottom: 32 }}>
            Join 18,000+ vehicle owners who trust GarageHub Pro to manage their service history, fuel costs, insurance, and maintenance.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[{ v: "50K+", l: "Vehicles" }, { v: "2.4M+", l: "Fuel Logs" }, { v: "890K+", l: "Service Records" }, { v: "18K+", l: "Active Users" }].map((s) => (
              <div key={s.l} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "14px 16px" }}>
                <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: "-0.03em", ...gradText }}>{s.v}</div>
                <div style={{ fontSize: 12, color: "#475569", marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>
        <p style={{ fontSize: 12, color: "#334155" }}>© {new Date().getFullYear()} GarageHub Pro. All rights reserved.</p>
      </div>

      {/* Right panel */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 48 }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          style={{ width: "100%", maxWidth: 420 }}>
          <div style={{ background: "rgba(15,23,42,0.85)", border: "1px solid rgba(30,41,59,0.9)", borderRadius: 24, padding: 36, backdropFilter: "blur(20px)", boxShadow: "0 24px 64px rgba(0,0,0,0.4)" }}>
            <h1 style={{ fontSize: 24, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.03em", marginBottom: 6 }}>Welcome back</h1>
            <p style={{ fontSize: 14, color: "#475569", marginBottom: 28 }}>Sign in to your garage dashboard</p>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div style={{ marginBottom: 18 }}>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Email address</label>
                <div style={{ position: "relative" }}>
                  <HiOutlineEnvelope style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", width: 17, height: 17, color: "#334155" }} />
                  <input type="email" placeholder="you@example.com" {...register("email")} style={inp(errors.email)}
                    onFocus={(e) => { if (!errors.email) e.target.style.borderColor = "#2563EB"; }}
                    onBlur={(e) => { if (!errors.email) e.target.style.borderColor = "#1e293b"; }} />
                </div>
                {errors.email && <p style={{ marginTop: 6, fontSize: 12, color: "#F43F5E" }}>{errors.email.message}</p>}
              </div>

              <div style={{ marginBottom: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <label style={{ fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em" }}>Password</label>
                  <Link to="/forgot-password" style={{ fontSize: 12, fontWeight: 600, color: "#2563EB", textDecoration: "none" }}>Forgot password?</Link>
                </div>
                <div style={{ position: "relative" }}>
                  <HiOutlineLockClosed style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", width: 17, height: 17, color: "#334155" }} />
                  <input type={showPw ? "text" : "password"} placeholder="••••••••" {...register("password")} style={{ ...inp(errors.password), paddingRight: 44 }}
                    onFocus={(e) => { if (!errors.password) e.target.style.borderColor = "#2563EB"; }}
                    onBlur={(e) => { if (!errors.password) e.target.style.borderColor = "#1e293b"; }} />
                  <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#334155" }}>
                    {showPw ? <HiOutlineEyeSlash style={{ width: 17, height: 17 }} /> : <HiOutlineEye style={{ width: 17, height: 17 }} />}
                  </button>
                </div>
                {errors.password && <p style={{ marginTop: 6, fontSize: 12, color: "#F43F5E" }}>{errors.password.message}</p>}
              </div>

              <button type="submit" disabled={isLoading} style={{ width: "100%", padding: "13px", borderRadius: 12, border: "none", cursor: isLoading ? "not-allowed" : "pointer", fontSize: 15, fontWeight: 700, color: "#fff", background: isLoading ? "rgba(37,99,235,0.5)" : grad, boxShadow: isLoading ? "none" : "0 4px 20px rgba(37,99,235,0.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                {isLoading ? (
                  <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    style={{ display: "block", width: 18, height: 18, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff" }} />
                ) : "Sign in →"}
              </button>
            </form>

            <p style={{ textAlign: "center", fontSize: 14, color: "#334155", marginTop: 20 }}>
              Don't have an account?{" "}
              <Link to="/register" style={{ fontWeight: 700, color: "#2563EB", textDecoration: "none" }}>Create one free</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
