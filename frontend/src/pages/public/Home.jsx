import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import {
  HiOutlineWrenchScrewdriver,
  HiOutlineBeaker,
  HiOutlineCreditCard,
  HiOutlineShieldCheck,
  HiOutlineBell,
  HiOutlineChartBarSquare,
  HiOutlineDocumentText,
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineStar,
} from "react-icons/hi2";
import { RiCarLine, RiShieldCheckLine } from "react-icons/ri";

const FEATURES = [
  { icon: RiCarLine, title: "Vehicle Management", desc: "Manage your entire fleet in one place. Store specs, photos, documents, and complete ownership history for every vehicle.", color: "#2563EB" },
  { icon: HiOutlineWrenchScrewdriver, title: "Service Tracking", desc: "Never miss a service again. Log every oil change, tire rotation, and repair with an interactive timeline.", color: "#0EA5E9" },
  { icon: HiOutlineBeaker, title: "Fuel Analytics", desc: "Track every fill-up, monitor fuel efficiency trends, and get smart insights on your cost per kilometer.", color: "#06B6D4" },
  { icon: HiOutlineCreditCard, title: "Expense Management", desc: "Categorize and analyze every rupee spent on your vehicle. Monthly summaries, annual reports, and category breakdowns.", color: "#8B5CF6" },
  { icon: HiOutlineShieldCheck, title: "Insurance Manager", desc: "Store all your insurance policies in one place. Get renewal reminders before they expire.", color: "#10B981" },
  { icon: HiOutlineBell, title: "Smart Reminders", desc: "Set maintenance reminders by date or mileage. Never forget an oil change or registration renewal.", color: "#F59E0B" },
  { icon: HiOutlineChartBarSquare, title: "Analytics Dashboard", desc: "Visualize your ownership costs with beautiful charts. Track trends and optimize your vehicle expenses.", color: "#F43F5E" },
  { icon: HiOutlineDocumentText, title: "Document Vault", desc: "Securely store all your vehicle documents — RC, insurance, warranty cards, and service invoices.", color: "#EC4899" },
];

const STATS = [
  { value: "50K+", label: "Vehicles Managed" },
  { value: "2.4M+", label: "Fuel Logs Recorded" },
  { value: "890K+", label: "Service Records" },
  { value: "18K+", label: "Active Users" },
];

const STEPS = [
  { n: "01", title: "Add your vehicle", desc: "Enter your vehicle details, upload photos, and set up your garage in under 2 minutes." },
  { n: "02", title: "Log your history", desc: "Add past services, fuel logs, insurance details, and documents to build your vehicle's complete profile." },
  { n: "03", title: "Get insights", desc: "See analytics, receive reminders, and make smarter decisions about your vehicle maintenance." },
  { n: "04", title: "Stay in control", desc: "Never miss a service, renewal, or important update. Your vehicle's health is always at your fingertips." },
];

const TESTIMONIALS = [
  { name: "Arjun Mehta", role: "Software Engineer, Bangalore", avatar: "AM", rating: 5, text: "GarageHub Pro completely changed how I manage my cars. The service history tracking alone is worth it — I finally have a complete record of everything done on my vehicles." },
  { name: "Priya Sharma", role: "Business Owner, Mumbai", avatar: "PS", rating: 5, text: "I used to forget service dates all the time. With GarageHub Pro's reminders, my car has never been better maintained. Highly recommend." },
  { name: "Vikram Singh", role: "Doctor, Chennai", avatar: "SI", rating: 5, text: "The fuel analytics feature is incredible. I discovered I was spending 30% more than necessary and optimized my driving habits. Saved thousands already." },
];

const FAQS = [
  { q: "How many vehicles can I add?", a: "You can add unlimited vehicles on our Pro plan. The free tier supports up to 2 vehicles." },
  { q: "Is my data secure?", a: "Yes. All data is encrypted at rest and in transit. We use bank-grade security with JWT authentication and secure cloud storage." },
  { q: "Can I export my data?", a: "Absolutely. You can export all your vehicle data, service history, fuel logs, and expense reports as PDF or CSV at any time." },
  { q: "Does it work offline?", a: "The web app requires an internet connection. Mobile apps with offline support are coming soon." },
  { q: "What file formats are supported for documents?", a: "We support PDF, JPG, PNG, and WEBP for document uploads. Files are stored securely on Cloudinary." },
  { q: "Is there a mobile app?", a: "Mobile apps for iOS and Android are currently in development. The web app is fully responsive and works great on mobile browsers." },
];

const wrap = { maxWidth: 1280, margin: "0 auto", padding: "0 24px" };
const gradText = { background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 50%, #38BDF8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" };

function FadeUp({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] }} style={style}>
      {children}
    </motion.div>
  );
}

function FAQItem({ q, a }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div onClick={() => setIsOpen(!isOpen)} style={{ border: "1px solid #1e293b", background: isOpen ? "rgba(37,99,235,0.04)" : "#0f172a", borderRadius: 16, overflow: "hidden", cursor: "pointer", marginBottom: 10 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px", gap: 16 }}>
        <span style={{ color: "#e2e8f0", fontWeight: 600, fontSize: 15 }}>{q}</span>
        <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.2 }} style={{ color: "#2563EB", fontSize: 22, flexShrink: 0, fontWeight: 300 }}>+</motion.span>
      </div>
      <motion.div initial={false} animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }} transition={{ duration: 0.25 }} style={{ overflow: "hidden" }}>
        <p style={{ padding: "0 24px 20px", color: "#64748b", fontSize: 14, lineHeight: 1.7 }}>{a}</p>
      </motion.div>
    </div>
  );
}

export default function Home() {
  return (
    <div style={{ background: "#020617" }}>

      {/* ── Hero ── */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 80, position: "relative", overflow: "hidden", background: "radial-gradient(at 15% 25%, rgba(37,99,235,0.25) 0px, transparent 55%), radial-gradient(at 85% 15%, rgba(14,165,233,0.2) 0px, transparent 55%), #020617" }}>
        <div style={{ position: "absolute", top: "25%", left: "25%", width: 256, height: 256, borderRadius: "50%", background: "#2563EB", opacity: 0.15, filter: "blur(80px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "33%", right: "25%", width: 192, height: 192, borderRadius: "50%", background: "#0EA5E9", opacity: 0.12, filter: "blur(60px)", pointerEvents: "none" }} />
        <div style={{ ...wrap, width: "100%", padding: "80px 24px" }}>
          <div style={{ maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 99, marginBottom: 32, background: "rgba(37,99,235,0.12)", border: "1px solid rgba(37,99,235,0.25)", color: "#60a5fa", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              <RiShieldCheckLine style={{ width: 14, height: 14 }} />
              Premium Vehicle Ownership Platform
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              style={{ fontSize: "clamp(40px, 7vw, 72px)", fontWeight: 800, letterSpacing: "-0.04em", marginBottom: 24, lineHeight: 1.08, color: "#f8fafc" }}>
              Your Garage,{" "}
              <span style={gradText}>Intelligently</span>{" "}Managed
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              style={{ fontSize: "clamp(16px, 2vw, 20px)", lineHeight: 1.7, marginBottom: 40, color: "#64748b", maxWidth: 600, margin: "0 auto 40px" }}>
              Track fuel, monitor service history, manage insurance, set reminders, and analyze ownership costs — all in one beautifully crafted platform built for serious vehicle owners.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
              style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 16, marginBottom: 64 }}>
              <Link to="/register" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 16, fontWeight: 600, padding: "14px 28px", borderRadius: 12, color: "#fff", background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)", boxShadow: "0 4px 24px rgba(37,99,235,0.4)", textDecoration: "none" }}>
                Start for free <HiOutlineArrowRight />
              </Link>
              <Link to="/features" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 16, fontWeight: 600, padding: "14px 28px", borderRadius: 12, color: "#94a3b8", border: "1px solid #1e293b", background: "rgba(30,41,59,0.5)", textDecoration: "none" }}>
                Explore features
              </Link>
            </motion.div>
            {/* App Preview */}
            <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45 }}
              style={{ maxWidth: 860, margin: "0 auto", border: "1px solid rgba(37,99,235,0.2)", borderRadius: 20, overflow: "hidden", background: "#0a0f1e", boxShadow: "0 32px 80px rgba(0,0,0,0.5)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "12px 16px", borderBottom: "1px solid #1e293b", background: "#0f172a" }}>
                {["#F43F5E","#F59E0B","#10B981"].map((c,i) => <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
                <div style={{ flex: 1, background: "#1e293b", borderRadius: 6, padding: "4px 12px", marginLeft: 8 }}>
                  <span style={{ fontSize: 11, color: "#334155" }}>app.garagehubpro.com/dashboard</span>
                </div>
              </div>
              <div style={{ padding: "20px 24px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
                  {[
                    { label: "Health Score", value: "92", sub: "/100", color: "#10B981" },
                    { label: "Total Expenses", value: "₹84K", sub: "this year", color: "#0EA5E9" },
                    { label: "Fuel Efficiency", value: "14.2", sub: "km/L avg", color: "#2563EB" },
                    { label: "Next Service", value: "12", sub: "days away", color: "#F59E0B" },
                  ].map((s) => (
                    <div key={s.label} style={{ background: "#1e293b", borderRadius: 12, padding: "14px 16px" }}>
                      <div style={{ fontSize: 11, color: "#475569", marginBottom: 6 }}>{s.label}</div>
                      <div style={{ fontSize: 22, fontWeight: 800, color: s.color, letterSpacing: "-0.02em" }}>{s.value}<span style={{ fontSize: 12, color: "#475569", fontWeight: 400 }}>{s.sub}</span></div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 12 }}>
                  <div style={{ background: "#1e293b", borderRadius: 12, padding: "14px 16px" }}>
                    <div style={{ fontSize: 11, color: "#475569", marginBottom: 12 }}>Fuel Cost Trend — 2024</div>
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 60 }}>
                      {[35, 55, 42, 68, 52, 75, 62, 80, 58, 72, 65, 88].map((h, i) => (
                        <div key={i} style={{ flex: 1, height: `${h}%`, background: i === 11 ? "#2563EB" : "#334155", borderRadius: "3px 3px 0 0" }} />
                      ))}
                    </div>
                  </div>
                  <div style={{ background: "#1e293b", borderRadius: 12, padding: "14px 16px" }}>
                    <div style={{ fontSize: 11, color: "#475569", marginBottom: 12 }}>Reminders</div>
                    {[{ label: "Oil Change", days: "3 days", color: "#F43F5E" }, { label: "Insurance", days: "14 days", color: "#F59E0B" }, { label: "Tire Rotation", days: "28 days", color: "#10B981" }].map((r) => (
                      <div key={r.label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                        <span style={{ fontSize: 12, color: "#94a3b8" }}>{r.label}</span>
                        <span style={{ fontSize: 12, fontWeight: 600, color: r.color }}>{r.days}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ padding: "48px 0", borderTop: "1px solid #1e293b", borderBottom: "1px solid #1e293b", background: "rgba(15,23,42,0.8)" }}>
        <div style={wrap}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, textAlign: "center" }}>
            {STATS.map((s, i) => (
              <FadeUp key={s.label} delay={i * 0.08}>
                <div style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, letterSpacing: "-0.04em", ...gradText }}>{s.value}</div>
                <div style={{ fontSize: 14, color: "#475569", marginTop: 6 }}>{s.label}</div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section style={{ padding: "96px 0" }}>
        <div style={wrap}>
          <FadeUp style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 14px", borderRadius: 99, marginBottom: 16, background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.2)", color: "#60a5fa", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Everything you need
            </div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 16, color: "#f8fafc" }}>
              Built for serious <span style={gradText}>vehicle owners</span>
            </h2>
            <p style={{ fontSize: 16, color: "#475569", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
              Every feature was designed with one goal: give you complete control and visibility over your vehicle ownership experience.
            </p>
          </FadeUp>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {FEATURES.map((f, i) => (
              <FadeUp key={f.title} delay={i * 0.06}>
                <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: 24, height: "100%", transition: "border-color 0.2s" }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(37,99,235,0.4)"}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = "#1e293b"}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: `${f.color}18`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                    <f.icon style={{ width: 22, height: 22, color: f.color }} />
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: "#e2e8f0", marginBottom: 10 }}>{f.title}</h3>
                  <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.7 }}>{f.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section style={{ padding: "96px 0", background: "rgba(15,23,42,0.5)" }}>
        <div style={wrap}>
          <FadeUp style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 14px", borderRadius: 99, marginBottom: 16, background: "rgba(14,165,233,0.1)", border: "1px solid rgba(14,165,233,0.2)", color: "#38bdf8", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Simple process
            </div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-0.03em", color: "#f8fafc" }}>
              Up and running in <span style={gradText}>minutes</span>
            </h2>
          </FadeUp>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 32 }}>
            {STEPS.map((s, i) => (
              <FadeUp key={s.n} delay={i * 0.1}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ width: 56, height: 56, borderRadius: "50%", background: "linear-gradient(135deg, #2563EB, #0EA5E9)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 18, fontWeight: 800, color: "#fff" }}>{s.n}</div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: "#e2e8f0", marginBottom: 12 }}>{s.title}</h3>
                  <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.7 }}>{s.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section style={{ padding: "96px 0" }}>
        <div style={wrap}>
          <FadeUp style={{ textAlign: "center", marginBottom: 64 }}>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-0.03em", color: "#f8fafc" }}>
              Loved by <span style={gradText}>vehicle owners</span>
            </h2>
          </FadeUp>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {TESTIMONIALS.map((t, i) => (
              <FadeUp key={t.name} delay={i * 0.1}>
                <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: 28, height: "100%" }}>
                  <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                    {Array(t.rating).fill(0).map((_, j) => <HiOutlineStar key={j} style={{ width: 16, height: 16, color: "#F59E0B" }} />)}
                  </div>
                  <p style={{ fontSize: 14, color: "#94a3b8", lineHeight: 1.8, marginBottom: 20 }}>"{t.text}"</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg, #2563EB, #0EA5E9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff", flexShrink: 0 }}>{t.avatar}</div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#e2e8f0" }}>{t.name}</div>
                      <div style={{ fontSize: 12, color: "#475569" }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: "96px 0", background: "rgba(15,23,42,0.5)" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 24px" }}>
          <FadeUp style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, letterSpacing: "-0.03em", color: "#f8fafc" }}>
              Frequently asked questions
            </h2>
          </FadeUp>
          {FAQS.map((faq, i) => <FadeUp key={faq.q} delay={i * 0.05}><FAQItem q={faq.q} a={faq.a} /></FadeUp>)}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "96px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 500, height: 300, background: "radial-gradient(ellipse, rgba(37,99,235,0.2) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", maxWidth: 640, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 14px", borderRadius: 99, marginBottom: 24, background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.2)", color: "#60a5fa", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            <RiCarLine style={{ width: 13, height: 13 }} /> Start today — it's free
          </div>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 800, letterSpacing: "-0.04em", color: "#f8fafc", marginBottom: 16, lineHeight: 1.1 }}>
            Take control of your{" "}<span style={gradText}>vehicle ownership</span>
          </h2>
          <p style={{ fontSize: 17, color: "#475569", marginBottom: 40, lineHeight: 1.7 }}>
            Join 18,000+ vehicle owners who track smarter, spend less, and keep their cars in peak condition with GarageHub Pro.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center", marginBottom: 32 }}>
            <Link to="/register" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 16, fontWeight: 700, padding: "14px 32px", borderRadius: 12, color: "#fff", background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)", boxShadow: "0 4px 28px rgba(37,99,235,0.45)", textDecoration: "none" }}>
              Create free account <HiOutlineArrowRight />
            </Link>
            <Link to="/pricing" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 16, fontWeight: 600, padding: "14px 32px", borderRadius: 12, color: "#94a3b8", border: "1px solid #1e293b", textDecoration: "none" }}>
              View pricing
            </Link>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "center" }}>
            {["No credit card required", "Free forever plan", "Cancel anytime"].map((t) => (
              <span key={t} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#475569" }}>
                <HiOutlineCheckCircle style={{ color: "#10B981", width: 16, height: 16 }} />{t}
              </span>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}