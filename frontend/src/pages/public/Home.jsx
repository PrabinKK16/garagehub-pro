import { useRef } from "react";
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
  HiOutlineTruck,
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineSparkles,
  HiOutlineBoltSlash,
  HiOutlineCurrencyDollar,
  HiOutlineCalendarDays,
} from "react-icons/hi2";
import { RiCarLine, RiStarFill, RiShieldCheckLine } from "react-icons/ri";

const STATS = [
  { value: "50K+", label: "Vehicles Managed" },
  { value: "2.4M+", label: "Fuel Logs Recorded" },
  { value: "890K+", label: "Service Records" },
  { value: "18K+", label: "Active Users" },
];

const FEATURES = [
  {
    icon: HiOutlineTruck,
    title: "Vehicle Management",
    desc: "Manage your entire fleet in one place. Store specs, photos, documents, and complete ownership history for every vehicle.",
    color: "#2563EB",
  },
  {
    icon: HiOutlineWrenchScrewdriver,
    title: "Service Tracking",
    desc: "Never miss a service again. Log every oil change, tire rotation, and repair with an interactive timeline that tells your vehicle's story.",
    color: "#0EA5E9",
  },
  {
    icon: HiOutlineBeaker,
    title: "Fuel Analytics",
    desc: "Track every fill-up, monitor fuel efficiency trends, and get smart insights on your cost per kilometer over time.",
    color: "#06B6D4",
  },
  {
    icon: HiOutlineCreditCard,
    title: "Expense Management",
    desc: "Categorize and analyze every rupee spent on your vehicle. Monthly summaries, annual reports, and category breakdowns.",
    color: "#F59E0B",
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Insurance Tracking",
    desc: "Store all policy details, get renewal alerts before expiry, and upload your policy documents for easy access.",
    color: "#10B981",
  },
  {
    icon: HiOutlineBell,
    title: "Smart Reminders",
    desc: "Set reminders for any maintenance task by date or mileage. GarageHub Pro ensures you're always ahead of your schedule.",
    color: "#F43F5E",
  },
  {
    icon: HiOutlineChartBarSquare,
    title: "Premium Analytics",
    desc: "Visualize ownership costs, efficiency trends, and maintenance frequency with beautiful interactive charts and insights.",
    color: "#8B5CF6",
  },
  {
    icon: HiOutlineDocumentText,
    title: "Document Vault",
    desc: "Securely store and access all vehicle documents — registration, insurance, warranties, and invoices — from anywhere.",
    color: "#EC4899",
  },
];

const STEPS = [
  { step: "01", title: "Add Your Vehicle", desc: "Enter your vehicle details, upload photos, and set your starting odometer in under 2 minutes." },
  { step: "02", title: "Log Fuel & Service", desc: "Record every fill-up and service visit. The app automatically calculates efficiency and costs." },
  { step: "03", title: "Track Maintenance", desc: "Build a complete maintenance history with dates, mileage, costs, and service center records." },
  { step: "04", title: "Get Smart Reminders", desc: "Never miss an oil change or insurance renewal. Reminders arrive before you need them." },
  { step: "05", title: "Analyze & Save", desc: "Use analytics to identify patterns, reduce costs, and keep your vehicle in peak condition." },
];

const BENEFITS = [
  { icon: HiOutlineCurrencyDollar, title: "Save Money", desc: "Users save an average of ₹18,000/year by catching issues early and optimizing fuel consumption." },
  { icon: HiOutlineSparkles, title: "Increase Vehicle Lifespan", desc: "Regular maintenance tracking increases vehicle lifespan by up to 40% compared to untracked vehicles." },
  { icon: HiOutlineBell, title: "Never Miss Maintenance", desc: "Smart reminders ensure you're always on top of scheduled maintenance, keeping your warranty valid." },
  { icon: HiOutlineDocumentText, title: "Organize Documents", desc: "All your vehicle documents in one secure place. Access them anytime, anywhere from any device." },
  { icon: HiOutlineBoltSlash, title: "Improve Fuel Efficiency", desc: "Track and analyze fuel consumption patterns to identify driving habits that cost you money." },
  { icon: HiOutlineCalendarDays, title: "Plan Ahead", desc: "Predictive maintenance alerts help you plan service visits and budget for upcoming expenses." },
];

const TESTIMONIALS = [
  {
    name: "Arjun Mehta",
    role: "Fleet Manager, Mumbai",
    avatar: "AM",
    rating: 5,
    text: "GarageHub Pro completely changed how I manage our company's 12 vehicles. The analytics alone saved us over ₹2 lakhs last year.",
  },
  {
    name: "Priya Sharma",
    role: "Car Enthusiast, Bangalore",
    avatar: "PS",
    rating: 5,
    text: "The service timeline feature is incredible. I can see every single thing done to my car since the day I bought it. Absolutely premium experience.",
  },
  {
    name: "Rahul Verma",
    role: "Software Engineer, Pune",
    avatar: "RV",
    rating: 5,
    text: "Finally an app that treats vehicle management seriously. The UI is beautiful, everything works perfectly. Worth every rupee.",
  },
  {
    name: "Sneha Iyer",
    role: "Doctor, Chennai",
    avatar: "SI",
    rating: 5,
    text: "I used to forget service dates all the time. With GarageHub Pro's reminders, my car has never been better maintained. Highly recommend.",
  },
];

const FAQS = [
  { q: "How many vehicles can I add?", a: "You can add unlimited vehicles on our Pro plan. The free tier supports up to 2 vehicles." },
  { q: "Is my data secure?", a: "Yes. All data is encrypted at rest and in transit. We use bank-grade security with JWT authentication and secure cloud storage." },
  { q: "Can I export my data?", a: "Absolutely. You can export all your vehicle data, service history, fuel logs, and expense reports as PDF or CSV at any time." },
  { q: "Does it work offline?", a: "The web app requires an internet connection. Mobile apps with offline support are coming soon." },
  { q: "What file formats are supported for documents?", a: "We support PDF, JPG, PNG, and WEBP for document uploads. Files are stored securely on Cloudinary." },
  { q: "Is there a mobile app?", a: "Mobile apps for iOS and Android are currently in development. The web app is fully responsive and works great on mobile browsers." },
];

function FadeUp({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FAQItem({ q, a, index }) {
  const [open, setOpen] = useRef(false);
  const [isOpen, setIsOpen] = require("react").useState(false);
  return (
    <div
      className="rounded-2xl overflow-hidden cursor-pointer"
      style={{ border: "1px solid #1e293b", background: isOpen ? "rgba(37,99,235,0.04)" : "#0f172a" }}
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex items-center justify-between px-6 py-4 gap-4">
        <span className="text-sm font-semibold" style={{ color: "#e2e8f0" }}>{q}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-xl shrink-0 font-light"
          style={{ color: "#2563EB" }}
        >
          +
        </motion.span>
      </div>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden"
      >
        <p className="px-6 pb-5 text-sm leading-relaxed" style={{ color: "#475569" }}>{a}</p>
      </motion.div>
    </div>
  );
}

export default function Home() {
  return (
    <div style={{ background: "#020617" }}>
      <section
        className="relative min-h-screen flex items-center pt-16 overflow-hidden"
        style={{
          background: "radial-gradient(at 15% 25%, rgba(37,99,235,0.25) 0px, transparent 55%), radial-gradient(at 85% 15%, rgba(14,165,233,0.2) 0px, transparent 55%), radial-gradient(at 50% 80%, rgba(6,182,212,0.12) 0px, transparent 55%), #020617",
        }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%232563EB' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />

        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full opacity-20 blur-3xl pointer-events-none" style={{ background: "#2563EB" }} />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full opacity-15 blur-3xl pointer-events-none" style={{ background: "#0EA5E9" }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-xs font-semibold uppercase tracking-wider"
              style={{ background: "rgba(37,99,235,0.12)", border: "1px solid rgba(37,99,235,0.25)", color: "#60a5fa" }}
            >
              <RiShieldCheckLine className="w-3.5 h-3.5" />
              Premium Vehicle Ownership Platform
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.08]"
              style={{ color: "#f8fafc" }}
            >
              Your Garage,{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 50%, #38BDF8 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Intelligently
              </span>{" "}
              Managed
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl mx-auto"
              style={{ color: "#64748b" }}
            >
              Track fuel, monitor service history, manage insurance, set reminders, and analyze ownership costs — all in one beautifully crafted platform built for serious vehicle owners.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            >
              <Link
                to="/register"
                className="flex items-center gap-2 text-base font-semibold px-7 py-3.5 rounded-xl text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)",
                  boxShadow: "0 4px 24px rgba(37,99,235,0.4)",
                }}
              >
                Start for free
                <HiOutlineArrowRight className="w-4.5 h-4.5" />
              </Link>
              <Link
                to="/features"
                className="flex items-center gap-2 text-base font-semibold px-7 py-3.5 rounded-xl transition-all duration-200"
                style={{ color: "#94a3b8", border: "1px solid #1e293b", background: "rgba(30,41,59,0.5)" }}
              >
                Explore features
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="relative mx-auto rounded-2xl overflow-hidden"
              style={{
                maxWidth: "900px",
                border: "1px solid rgba(37,99,235,0.2)",
                boxShadow: "0 0 80px rgba(37,99,235,0.15), 0 40px 80px rgba(0,0,0,0.5)",
                background: "#0f172a",
              }}
            >
              <div className="flex items-center gap-1.5 px-4 py-3" style={{ borderBottom: "1px solid #1e293b" }}>
                {["#F43F5E", "#F59E0B", "#10B981"].map((c) => (
                  <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />
                ))}
                <div className="flex-1 mx-4 h-6 rounded-lg" style={{ background: "#1e293b" }} />
              </div>
              <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Health Score", value: "92", unit: "/100", color: "#10B981" },
                  { label: "Total Expenses", value: "₹84K", unit: "this year", color: "#2563EB" },
                  { label: "Fuel Efficiency", value: "14.2", unit: "km/l avg", color: "#0EA5E9" },
                  { label: "Next Service", value: "12", unit: "days away", color: "#F59E0B" },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl p-4" style={{ background: "#1e293b" }}>
                    <p className="text-xs mb-2" style={{ color: "#475569" }}>{item.label}</p>
                    <p className="text-2xl font-bold" style={{ color: item.color }}>{item.value}</p>
                    <p className="text-xs mt-1" style={{ color: "#334155" }}>{item.unit}</p>
                  </div>
                ))}
              </div>
              <div className="px-6 pb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 rounded-xl p-4" style={{ background: "#1e293b" }}>
                  <p className="text-xs font-semibold mb-3" style={{ color: "#64748b" }}>Fuel Cost Trend — 2024</p>
                  <div className="flex items-end gap-2 h-16">
                    {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 95, 68].map((h, i) => (
                      <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 11 ? "linear-gradient(180deg, #2563EB, #0EA5E9)" : "#334155" }} />
                    ))}
                  </div>
                </div>
                <div className="rounded-xl p-4" style={{ background: "#1e293b" }}>
                  <p className="text-xs font-semibold mb-3" style={{ color: "#64748b" }}>Reminders</p>
                  {[
                    { label: "Oil Change", days: "3 days", color: "#F43F5E" },
                    { label: "Insurance", days: "14 days", color: "#F59E0B" },
                    { label: "Tire Rotation", days: "28 days", color: "#10B981" },
                  ].map((r) => (
                    <div key={r.label} className="flex items-center justify-between mb-2">
                      <span className="text-xs" style={{ color: "#94a3b8" }}>{r.label}</span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: `${r.color}18`, color: r.color }}>{r.days}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: "#0a0f1e", borderTop: "1px solid #1e293b", borderBottom: "1px solid #1e293b" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {STATS.map((stat, i) => (
              <FadeUp key={stat.label} delay={i * 0.08} className="text-center">
                <p
                  className="text-4xl lg:text-5xl font-bold mb-1 tracking-tight"
                  style={{
                    background: "linear-gradient(135deg, #2563EB, #0EA5E9)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {stat.value}
                </p>
                <p className="text-sm" style={{ color: "#475569" }}>{stat.label}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32" style={{ background: "#020617" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs font-semibold uppercase tracking-wider" style={{ background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.2)", color: "#60a5fa" }}>
              Everything you need
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ color: "#f8fafc" }}>
              Built for serious{" "}
              <span style={{ background: "linear-gradient(135deg, #2563EB, #38BDF8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                vehicle owners
              </span>
            </h2>
            <p className="text-base max-w-xl mx-auto leading-relaxed" style={{ color: "#475569" }}>
              Every feature was designed with one goal: give you complete control and visibility over your vehicle ownership experience.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((feature, i) => (
              <FadeUp key={feature.title} delay={i * 0.06}>
                <div
                  className="group h-full rounded-2xl p-6 transition-all duration-300 cursor-default"
                  style={{ background: "#0f172a", border: "1px solid #1e293b" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${feature.color}40`;
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = `0 8px 32px ${feature.color}12`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#1e293b";
                    e.currentTarget.style.transform = "";
                    e.currentTarget.style.boxShadow = "";
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${feature.color}15` }}
                  >
                    <feature.icon className="w-5.5 h-5.5" style={{ color: feature.color }} />
                  </div>
                  <h3 className="text-sm font-bold mb-2" style={{ color: "#e2e8f0" }}>{feature.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#475569" }}>{feature.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32" style={{ background: "#0a0f1e", borderTop: "1px solid #1e293b" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs font-semibold uppercase tracking-wider" style={{ background: "rgba(14,165,233,0.1)", border: "1px solid rgba(14,165,233,0.2)", color: "#38bdf8" }}>
              Simple process
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ color: "#f8fafc" }}>
              Up and running in{" "}
              <span style={{ background: "linear-gradient(135deg, #0EA5E9, #38BDF8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                minutes
              </span>
            </h2>
          </FadeUp>

          <div className="relative">
            <div
              className="absolute left-6 top-0 bottom-0 w-px hidden lg:block"
              style={{ background: "linear-gradient(180deg, transparent, #1e293b 10%, #1e293b 90%, transparent)" }}
            />
            <div className="flex flex-col gap-8">
              {STEPS.map((step, i) => (
                <FadeUp key={step.step} delay={i * 0.1}>
                  <div className="lg:pl-16 flex items-start gap-6 group">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold shrink-0 transition-all duration-300 group-hover:scale-105"
                      style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", color: "white", boxShadow: "0 4px 20px rgba(37,99,235,0.3)" }}
                    >
                      {step.step}
                    </div>
                    <div className="pt-2">
                      <h3 className="text-base font-bold mb-1" style={{ color: "#e2e8f0" }}>{step.title}</h3>
                      <p className="text-sm leading-relaxed" style={{ color: "#475569" }}>{step.desc}</p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32" style={{ background: "#020617", borderTop: "1px solid #1e293b" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ color: "#f8fafc" }}>
              Why owners{" "}
              <span style={{ background: "linear-gradient(135deg, #2563EB, #38BDF8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                love it
              </span>
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((benefit, i) => (
              <FadeUp key={benefit.title} delay={i * 0.07}>
                <div
                  className="flex items-start gap-4 p-6 rounded-2xl h-full"
                  style={{ background: "#0f172a", border: "1px solid #1e293b" }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(37,99,235,0.1)" }}>
                    <benefit.icon className="w-5 h-5" style={{ color: "#2563EB" }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold mb-1.5" style={{ color: "#e2e8f0" }}>{benefit.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "#475569" }}>{benefit.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32" style={{ background: "#0a0f1e", borderTop: "1px solid #1e293b" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ color: "#f8fafc" }}>
              Trusted by{" "}
              <span style={{ background: "linear-gradient(135deg, #2563EB, #38BDF8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                18,000+ drivers
              </span>
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <FadeUp key={t.name} delay={i * 0.08}>
                <div
                  className="p-6 rounded-2xl h-full flex flex-col gap-5"
                  style={{ background: "#0f172a", border: "1px solid #1e293b" }}
                >
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <RiStarFill key={j} className="w-4 h-4" style={{ color: "#F59E0B" }} />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed flex-1" style={{ color: "#94a3b8" }}>"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                      style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)" }}
                    >
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: "#e2e8f0" }}>{t.name}</p>
                      <p className="text-xs" style={{ color: "#475569" }}>{t.role}</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32" style={{ background: "#020617", borderTop: "1px solid #1e293b" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ color: "#f8fafc" }}>
              Frequently asked
            </h2>
          </FadeUp>
          <div className="flex flex-col gap-3">
            {FAQS.map((faq, i) => (
              <FadeUp key={faq.q} delay={i * 0.05}>
                <FAQItem q={faq.q} a={faq.a} index={i} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-24 lg:py-32 relative overflow-hidden"
        style={{ background: "radial-gradient(at 50% 0%, rgba(37,99,235,0.2) 0px, transparent 60%), #0a0f1e", borderTop: "1px solid #1e293b" }}
      >
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-semibold uppercase tracking-wider" style={{ background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.2)", color: "#60a5fa" }}>
              <RiCarLine className="w-3.5 h-3.5" />
              Start today — it's free
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold tracking-tight mb-5 leading-tight" style={{ color: "#f8fafc" }}>
              Take control of your
              <br />
              <span style={{ background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 50%, #38BDF8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                vehicle ownership
              </span>
            </h2>
            <p className="text-base mb-10 max-w-lg mx-auto" style={{ color: "#475569" }}>
              Join 18,000+ vehicle owners who track smarter, spend less, and keep their cars in peak condition with GarageHub Pro.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="flex items-center gap-2 text-base font-semibold px-8 py-4 rounded-xl text-white"
                style={{ background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)", boxShadow: "0 4px 24px rgba(37,99,235,0.4)" }}
              >
                Create free account
                <HiOutlineArrowRight className="w-4.5 h-4.5" />
              </Link>
              <Link
                to="/pricing"
                className="text-base font-semibold px-8 py-4 rounded-xl transition-all duration-200"
                style={{ color: "#475569", border: "1px solid #1e293b" }}
              >
                View pricing
              </Link>
            </div>
            <div className="flex items-center justify-center gap-6 mt-8">
              {["No credit card required", "Free forever plan", "Cancel anytime"].map((text) => (
                <div key={text} className="flex items-center gap-1.5">
                  <HiOutlineCheckCircle className="w-4 h-4" style={{ color: "#10B981" }} />
                  <span className="text-xs" style={{ color: "#475569" }}>{text}</span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
