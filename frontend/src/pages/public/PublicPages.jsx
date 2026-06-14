import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineCheckCircle, HiOutlineArrowRight } from "react-icons/hi2";

const dark = "#020617";
const textPrimary = "#f8fafc";
const textMuted = "#475569";
const border = "#1e293b";

function PageHero({ label, title, desc }) {
  return (
    <section
      className="pt-32 pb-20 text-center relative"
      style={{
        background: `radial-gradient(at 50% 0%, rgba(37,99,235,0.18) 0px, transparent 60%), ${dark}`,
      }}
    >
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-xs font-semibold uppercase tracking-wider"
          style={{
            background: "rgba(37,99,235,0.1)",
            border: "1px solid rgba(37,99,235,0.2)",
            color: "#60a5fa",
          }}
        >
          {label}
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14 }}
          className="text-base leading-relaxed"
          style={{ color: textMuted }}
        >
          {desc}
        </motion.p>
      </div>
    </section>
  );
}

export function Features() {
  return (
    <div style={{ background: dark }}>
      <PageHero
        label="Everything Included"
        title="Built for serious vehicle owners"
        desc="Every feature you need to manage, track, and optimize your vehicle ownership — built with precision and care."
      />
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            {
              title: "Multi-Vehicle Garage",
              desc: "Manage unlimited vehicles — from daily commuters to weekend sports cars and commercial fleets.",
            },
            {
              title: "Service Timeline",
              desc: "Beautiful interactive timeline of every service, repair, and maintenance event for each vehicle.",
            },
            {
              title: "Fuel Analytics",
              desc: "Track every fill-up, auto-calculate efficiency, and visualize fuel cost trends over time.",
            },
            {
              title: "Smart Reminders",
              desc: "Never miss a service by date or mileage. Set reminders that adapt to your driving patterns.",
            },
            {
              title: "Expense Tracking",
              desc: "Categorize and analyze all vehicle-related costs — fuel, service, insurance, parking, and more.",
            },
            {
              title: "Insurance Management",
              desc: "Store policy details, track renewal dates, and get early expiry alerts before they catch you off-guard.",
            },
            {
              title: "Document Vault",
              desc: "Securely store registration, insurance, warranties, and invoices. Access them anywhere, anytime.",
            },
            {
              title: "Health Score",
              desc: "AI-powered vehicle health score that gives you a clear picture of your vehicle's overall condition.",
            },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-6 rounded-2xl"
              style={{ background: "#0f172a", border: `1px solid ${border}` }}
            >
              <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: textMuted }}
              >
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "₹0",
      period: "forever",
      desc: "Perfect for single vehicle owners",
      features: [
        "Up to 2 vehicles",
        "Basic fuel logging",
        "Service history",
        "Email reminders",
        "Document storage (500MB)",
      ],
      cta: "Get started free",
      href: "/register",
      highlight: false,
    },
    {
      name: "Pro",
      price: "₹299",
      period: "per month",
      desc: "For enthusiasts and multi-vehicle owners",
      features: [
        "Unlimited vehicles",
        "Advanced analytics",
        "Smart reminders",
        "Priority notifications",
        "Document storage (10GB)",
        "Insurance tracking",
        "Export reports",
        "API access",
      ],
      cta: "Start Pro trial",
      href: "/register",
      highlight: true,
    },
    {
      name: "Fleet",
      price: "₹999",
      period: "per month",
      desc: "For businesses managing multiple vehicles",
      features: [
        "Everything in Pro",
        "Team management",
        "Fleet analytics",
        "Bulk import",
        "Custom integrations",
        "Dedicated support",
        "White-label option",
        "SLA guarantee",
      ],
      cta: "Contact sales",
      href: "/contact",
      highlight: false,
    },
  ];
  return (
    <div style={{ background: dark }}>
      <PageHero
        label="Simple pricing"
        title="Plans that grow with your garage"
        desc="Start free. Upgrade when you need more."
      />
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl p-6 flex flex-col"
              style={{
                background: plan.highlight ? "rgba(37,99,235,0.08)" : "#0f172a",
                border: plan.highlight
                  ? "1px solid rgba(37,99,235,0.3)"
                  : `1px solid ${border}`,
                boxShadow: plan.highlight
                  ? "0 0 40px rgba(37,99,235,0.12)"
                  : "none",
              }}
            >
              {plan.highlight && (
                <div
                  className="text-xs font-bold text-center py-1.5 px-3 rounded-full mb-4 self-start"
                  style={{
                    background: "linear-gradient(135deg, #2563EB, #0EA5E9)",
                    color: "white",
                  }}
                >
                  Most Popular
                </div>
              )}
              <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
              <p className="text-xs mb-4" style={{ color: textMuted }}>
                {plan.desc}
              </p>
              <div className="mb-5">
                <span className="text-4xl font-black text-white">
                  {plan.price}
                </span>
                <span className="text-sm ml-1" style={{ color: textMuted }}>
                  /{plan.period}
                </span>
              </div>
              <ul className="space-y-2.5 flex-1 mb-6">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2.5 text-sm"
                    style={{ color: "#94a3b8" }}
                  >
                    <HiOutlineCheckCircle
                      className="w-4 h-4 shrink-0"
                      style={{ color: "#10B981" }}
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to={plan.href}
                className="block text-center py-3 rounded-xl text-sm font-bold transition-all"
                style={
                  plan.highlight
                    ? {
                        background: "linear-gradient(135deg, #2563EB, #0EA5E9)",
                        color: "white",
                      }
                    : { background: "#1e293b", color: "#94a3b8" }
                }
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <div style={{ background: dark }}>
      <PageHero
        label="Our Story"
        title="Built by drivers, for drivers"
        desc="GarageHub Pro was born out of frustration with scattered service receipts, missed maintenance dates, and zero visibility into vehicle ownership costs."
      />
      <div className="max-w-3xl mx-auto px-6 py-20 space-y-10">
        {[
          {
            title: "The Problem",
            body: "Vehicle owners have always struggled with keeping track of service history, insurance renewals, fuel costs, and maintenance schedules. Information is scattered across receipts, notebooks, and memory.",
          },
          {
            title: "Our Solution",
            body: "GarageHub Pro brings everything into one beautifully designed platform. From the moment you add a vehicle to the day you sell it, we help you track every rupee spent and every kilometer driven.",
          },
          {
            title: "Our Mission",
            body: "To help every vehicle owner make informed decisions, reduce ownership costs, extend vehicle lifespan, and experience the joy of knowing exactly what's going on under the hood.",
          },
        ].map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <h2 className="text-2xl font-bold text-white mb-3">{s.title}</h2>
            <p
              className="text-base leading-relaxed"
              style={{ color: textMuted }}
            >
              {s.body}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <div style={{ background: dark }}>
      <PageHero
        label="Get in touch"
        title="We'd love to hear from you"
        desc="Have a question, feedback, or want to discuss enterprise options? We're here to help."
      />
      <div className="max-w-xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl p-8"
          style={{ background: "#0f172a", border: `1px solid ${border}` }}
        >
          <div className="space-y-4">
            {[
              { label: "Full Name", type: "text", placeholder: "Your name" },
              { label: "Email", type: "email", placeholder: "you@example.com" },
              {
                label: "Subject",
                type: "text",
                placeholder: "How can we help?",
              },
            ].map((f) => (
              <div key={f.label}>
                <label
                  className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                  style={{ color: "#64748b" }}
                >
                  {f.label}
                </label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                  style={{
                    background: "#0a0f1e",
                    border: "1.5px solid #1e293b",
                    color: "#f1f5f9",
                  }}
                />
              </div>
            ))}
            <div>
              <label
                className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                style={{ color: "#64748b" }}
              >
                Message
              </label>
              <textarea
                rows={5}
                placeholder="Your message..."
                className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none"
                style={{
                  background: "#0a0f1e",
                  border: "1.5px solid #1e293b",
                  color: "#f1f5f9",
                }}
              />
            </div>
            <button
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold text-white"
              style={{
                background: "linear-gradient(135deg, #2563EB, #0EA5E9)",
              }}
            >
              Send Message <HiOutlineArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function FAQItem({ faq, i }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      key={faq.q}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.05 }}
      onClick={() => setOpen(!open)}
      style={{
        background: "#0f172a",
        border: `1px solid ${border}`,
        borderRadius: 16,
        overflow: "hidden",
        cursor: "pointer",
        marginBottom: 10,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 20px",
          gap: 16,
        }}
      >
        <span style={{ fontSize: 14, fontWeight: 600, color: "#f1f5f9" }}>
          {faq.q}
        </span>
        <span
          style={{
            fontSize: 20,
            flexShrink: 0,
            color: "#2563EB",
            transform: open ? "rotate(45deg)" : "none",
            transition: "transform 0.2s",
            fontWeight: 300,
          }}
        >
          +
        </span>
      </div>
      {open && (
        <p
          style={{
            padding: "0 20px 16px",
            fontSize: 14,
            color: textMuted,
            lineHeight: 1.7,
          }}
        >
          {faq.a}
        </p>
      )}
    </motion.div>
  );
}

export function FAQ() {
  const faqs = [
    {
      q: "How many vehicles can I add?",
      a: "Free plan supports up to 2 vehicles. Pro plan supports unlimited vehicles.",
    },
    {
      q: "Is my data secure?",
      a: "All data is encrypted in transit and at rest. We use bank-grade security protocols.",
    },
    {
      q: "Can I export my data?",
      a: "Yes. Export all vehicle records as PDF or CSV from your dashboard at any time.",
    },
    {
      q: "Is there a mobile app?",
      a: "Mobile apps for iOS and Android are in development. The web app is fully mobile-responsive.",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept all major credit/debit cards, UPI, and net banking through Razorpay.",
    },
    {
      q: "Can I cancel anytime?",
      a: "Absolutely. No contracts, no commitments. Cancel your subscription at any time.",
    },
  ];
  return (
    <div style={{ background: dark }}>
      <PageHero
        label="FAQ"
        title="Frequently asked questions"
        desc="Everything you need to know about GarageHub Pro."
      />
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "80px 24px" }}>
        {faqs.map((faq, i) => (
          <FAQItem key={faq.q} faq={faq} i={i} />
        ))}
      </div>
    </div>
  );
}

export function PrivacyPolicy() {
  return (
    <div style={{ background: dark }}>
      <PageHero
        label="Legal"
        title="Privacy Policy"
        desc="How we collect, use, and protect your data."
      />
      <div className="max-w-3xl mx-auto px-6 py-20 space-y-8">
        {[
          {
            title: "Information We Collect",
            body: "We collect information you provide directly to us, including your name, email address, and vehicle information when you create an account and use our services.",
          },
          {
            title: "How We Use Your Information",
            body: "We use the information we collect to provide, maintain, and improve our services, process transactions, send notifications, and respond to your requests.",
          },
          {
            title: "Data Security",
            body: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, disclosure, alteration, or destruction.",
          },
          {
            title: "Data Retention",
            body: "We retain your information for as long as your account is active or as needed to provide you with our services. You can request deletion of your account and associated data at any time.",
          },
          {
            title: "Contact Us",
            body: "If you have any questions about this Privacy Policy, please contact us at privacy@garagehubpro.com",
          },
        ].map((s) => (
          <div key={s.title}>
            <h2 className="text-xl font-bold text-white mb-3">{s.title}</h2>
            <p className="text-sm leading-relaxed" style={{ color: textMuted }}>
              {s.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TermsOfService() {
  return (
    <div style={{ background: dark }}>
      <PageHero
        label="Legal"
        title="Terms of Service"
        desc="The rules and guidelines for using GarageHub Pro."
      />
      <div className="max-w-3xl mx-auto px-6 py-20 space-y-8">
        {[
          {
            title: "Acceptance of Terms",
            body: "By accessing and using GarageHub Pro, you accept and agree to be bound by the terms and provisions of this agreement.",
          },
          {
            title: "Use License",
            body: "GarageHub Pro grants you a personal, non-exclusive, non-transferable, limited license to use our services for personal and non-commercial purposes.",
          },
          {
            title: "User Responsibilities",
            body: "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.",
          },
          {
            title: "Limitation of Liability",
            body: "GarageHub Pro shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use our services.",
          },
          {
            title: "Contact",
            body: "For questions about these Terms, contact us at legal@garagehubpro.com",
          },
        ].map((s) => (
          <div key={s.title}>
            <h2 className="text-xl font-bold text-white mb-3">{s.title}</h2>
            <p className="text-sm leading-relaxed" style={{ color: textMuted }}>
              {s.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
