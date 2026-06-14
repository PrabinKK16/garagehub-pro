import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { register as registerUser } from "@redux/slices/authSlice";
import { HiOutlineEnvelope, HiOutlineLockClosed, HiOutlineEye, HiOutlineEyeSlash, HiOutlineUser, HiOutlineArrowLeft, HiOutlineCheckCircle } from "react-icons/hi2";
import { RiCarLine } from "react-icons/ri";

const s1 = z.object({ firstName: z.string().min(2), lastName: z.string().min(2) });
const s2 = z.object({ email: z.string().email(), password: z.string().min(8), confirmPassword: z.string() }).refine((d) => d.password === d.confirmPassword, { message: "Passwords do not match", path: ["confirmPassword"] });

const grad = "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)";
const BENEFITS = ["Complete service history", "Smart maintenance reminders", "Fuel efficiency analytics", "Secure document vault", "Insurance renewal tracking"];

function PasswordStrength({ pw }) {
  if (!pw) return null;
  const checks = [pw.length >= 8, /[A-Z]/.test(pw), /[0-9]/.test(pw), /[^A-Za-z0-9]/.test(pw)];
  const score = checks.filter(Boolean).length;
  const color = score <= 1 ? "#F43F5E" : score <= 2 ? "#F59E0B" : score <= 3 ? "#0EA5E9" : "#10B981";
  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 6 }}>
        {[1,2,3,4].map(i => <div key={i} style={{ flex: 1, height: 3, borderRadius: 99, background: i <= score ? color : "#1e293b", transition: "background 0.3s" }} />)}
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {["8+ chars", "Uppercase", "Number", "Symbol"].map((l, i) => (
          <span key={l} style={{ fontSize: 11, display: "flex", alignItems: "center", gap: 4, color: checks[i] ? "#10B981" : "#334155" }}>
            <HiOutlineCheckCircle style={{ width: 12, height: 12 }} />{l}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((s) => s.auth);
  const [step, setStep] = useState(0);
  const [showPw, setShowPw] = useState(false);
  const [showCf, setShowCf] = useState(false);
  const [fd, setFd] = useState({});

  const f1 = useForm({ resolver: zodResolver(s1) });
  const f2 = useForm({ resolver: zodResolver(s2) });
  const pw = f2.watch("password");

  const inp = (err) => ({ width: "100%", padding: "12px 14px 12px 42px", borderRadius: 12, fontSize: 14, outline: "none", background: "#0a0f1e", border: `1.5px solid ${err ? "#F43F5E" : "#1e293b"}`, color: "#f1f5f9", transition: "border-color 0.2s" });

  const step1 = (data) => { setFd(prev => ({ ...prev, ...data })); setStep(1); };
  const step2 = async (data) => {
    const r = await dispatch(registerUser({ ...fd, email: data.email, password: data.password }));
    if (!r.error) { setStep(2); setTimeout(() => navigate("/dashboard"), 1600); }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: "radial-gradient(at 80% 20%, rgba(37,99,235,0.18) 0px, transparent 55%), radial-gradient(at 20% 80%, rgba(14,165,233,0.14) 0px, transparent 55%), #020617" }}>
      {/* Left */}
      <div style={{ flex: 1, padding: 48, display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "15%", right: "20%", width: 280, height: 280, borderRadius: "50%", background: "#2563EB", opacity: 0.15, filter: "blur(80px)", pointerEvents: "none" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: 11, background: grad, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <RiCarLine style={{ width: 20, height: 20, color: "#fff" }} />
          </div>
          <span style={{ fontSize: 17, fontWeight: 800, color: "#f1f5f9" }}>GarageHub Pro</span>
        </div>
        <div style={{ position: "relative" }}>
          <h2 style={{ fontSize: 40, fontWeight: 800, color: "#f8fafc", letterSpacing: "-0.04em", lineHeight: 1.1, marginBottom: 16 }}>
            Your vehicles deserve<br />
            <span style={{ background: grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>better care.</span>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {BENEFITS.map((b) => (
              <div key={b} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(16,185,129,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <HiOutlineCheckCircle style={{ width: 12, height: 12, color: "#10B981" }} />
                </div>
                <span style={{ fontSize: 14, color: "#64748b" }}>{b}</span>
              </div>
            ))}
          </div>
        </div>
        <p style={{ fontSize: 12, color: "#334155" }}>© {new Date().getFullYear()} GarageHub Pro. All rights reserved.</p>
      </div>

      {/* Right */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 48 }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} style={{ width: "100%", maxWidth: 420 }}>
          {/* Steps */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
            {["Personal Info", "Account Setup", "All Set!"].map((s, i) => (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: i <= step ? grad : "#1e293b", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: i <= step ? "#fff" : "#334155", flexShrink: 0, transition: "all 0.3s" }}>
                  {i < step ? <HiOutlineCheckCircle style={{ width: 14, height: 14 }} /> : i + 1}
                </div>
                {i < 2 && <div style={{ flex: 1, height: 1.5, background: i < step ? "#2563EB" : "#1e293b", transition: "background 0.5s" }} />}
              </div>
            ))}
          </div>

          <div style={{ background: "rgba(15,23,42,0.85)", border: "1px solid rgba(30,41,59,0.9)", borderRadius: 24, padding: 36, backdropFilter: "blur(20px)", boxShadow: "0 24px 64px rgba(0,0,0,0.4)" }}>
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="s0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h1 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.03em", marginBottom: 6 }}>Create your account</h1>
                  <p style={{ fontSize: 14, color: "#475569", marginBottom: 24 }}>Start your vehicle ownership journey</p>
                  <form onSubmit={f1.handleSubmit(step1)} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                      {[{ n: "firstName", l: "First Name", ph: "Arjun" }, { n: "lastName", l: "Last Name", ph: "Mehta" }].map((f) => (
                        <div key={f.n}>
                          <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>{f.l}</label>
                          <div style={{ position: "relative" }}>
                            <HiOutlineUser style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", width: 15, height: 15, color: "#334155" }} />
                            <input type="text" placeholder={f.ph} {...f1.register(f.n)} style={inp(f1.formState.errors[f.n])}
                              onFocus={(e) => { if (!f1.formState.errors[f.n]) e.target.style.borderColor = "#2563EB"; }}
                              onBlur={(e) => { if (!f1.formState.errors[f.n]) e.target.style.borderColor = "#1e293b"; }} />
                          </div>
                          {f1.formState.errors[f.n] && <p style={{ marginTop: 4, fontSize: 12, color: "#F43F5E" }}>{f1.formState.errors[f.n].message}</p>}
                        </div>
                      ))}
                    </div>
                    <button type="submit" style={{ width: "100%", padding: "13px", borderRadius: 12, border: "none", cursor: "pointer", fontSize: 15, fontWeight: 700, color: "#fff", background: grad, boxShadow: "0 4px 20px rgba(37,99,235,0.4)" }}>
                      Continue →
                    </button>
                  </form>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <button onClick={() => setStep(0)} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#475569", background: "none", border: "none", cursor: "pointer", marginBottom: 16, padding: 0 }}>
                    <HiOutlineArrowLeft style={{ width: 14, height: 14 }} /> Back
                  </button>
                  <h1 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.03em", marginBottom: 6 }}>Set up your login</h1>
                  <p style={{ fontSize: 14, color: "#475569", marginBottom: 24 }}>Welcome, {fd.firstName}! Choose your credentials.</p>
                  <form onSubmit={f2.handleSubmit(step2)} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <div>
                      <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Email</label>
                      <div style={{ position: "relative" }}>
                        <HiOutlineEnvelope style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", width: 15, height: 15, color: "#334155" }} />
                        <input type="email" placeholder="you@example.com" {...f2.register("email")} style={inp(f2.formState.errors.email)}
                          onFocus={(e) => { if (!f2.formState.errors.email) e.target.style.borderColor = "#2563EB"; }}
                          onBlur={(e) => { if (!f2.formState.errors.email) e.target.style.borderColor = "#1e293b"; }} />
                      </div>
                      {f2.formState.errors.email && <p style={{ marginTop: 4, fontSize: 12, color: "#F43F5E" }}>{f2.formState.errors.email.message}</p>}
                    </div>
                    {[
                      { n: "password", l: "Password", show: showPw, toggle: () => setShowPw(!showPw) },
                      { n: "confirmPassword", l: "Confirm Password", show: showCf, toggle: () => setShowCf(!showCf) },
                    ].map((f) => (
                      <div key={f.n}>
                        <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>{f.l}</label>
                        <div style={{ position: "relative" }}>
                          <HiOutlineLockClosed style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", width: 15, height: 15, color: "#334155" }} />
                          <input type={f.show ? "text" : "password"} {...f2.register(f.n)} style={{ ...inp(f2.formState.errors[f.n]), paddingRight: 44 }}
                            onFocus={(e) => { if (!f2.formState.errors[f.n]) e.target.style.borderColor = "#2563EB"; }}
                            onBlur={(e) => { if (!f2.formState.errors[f.n]) e.target.style.borderColor = "#1e293b"; }} />
                          <button type="button" onClick={f.toggle} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#334155" }}>
                            {f.show ? <HiOutlineEyeSlash style={{ width: 15, height: 15 }} /> : <HiOutlineEye style={{ width: 15, height: 15 }} />}
                          </button>
                        </div>
                        {f.n === "password" && <PasswordStrength pw={pw} />}
                        {f2.formState.errors[f.n] && <p style={{ marginTop: 4, fontSize: 12, color: "#F43F5E" }}>{f2.formState.errors[f.n].message}</p>}
                      </div>
                    ))}
                    <button type="submit" disabled={isLoading} style={{ width: "100%", padding: "13px", borderRadius: 12, border: "none", cursor: isLoading ? "not-allowed" : "pointer", fontSize: 15, fontWeight: 700, color: "#fff", background: isLoading ? "rgba(37,99,235,0.5)" : grad, boxShadow: "0 4px 20px rgba(37,99,235,0.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                      {isLoading ? <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} style={{ display: "block", width: 18, height: 18, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff" }} /> : "Create account →"}
                    </button>
                  </form>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="s2" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: "center", padding: "16px 0" }}>
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.1, type: "spring", bounce: 0.5 }}
                    style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(16,185,129,0.12)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                    <HiOutlineCheckCircle style={{ width: 36, height: 36, color: "#10B981" }} />
                  </motion.div>
                  <h2 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", marginBottom: 8 }}>You're all set!</h2>
                  <p style={{ fontSize: 14, color: "#475569" }}>Welcome, {fd.firstName}! Redirecting to dashboard...</p>
                  <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 1.5 }}
                    style={{ height: 3, borderRadius: 99, background: grad, marginTop: 24, maxWidth: 240, marginLeft: "auto", marginRight: "auto" }} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {step < 2 && (
            <p style={{ textAlign: "center", fontSize: 14, color: "#334155", marginTop: 20 }}>
              Already have an account?{" "}
              <Link to="/login" style={{ fontWeight: 700, color: "#2563EB", textDecoration: "none" }}>Sign in</Link>
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
