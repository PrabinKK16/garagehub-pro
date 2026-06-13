import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineArrowLeft } from "react-icons/hi2";
import { RiCarLine } from "react-icons/ri";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "#020617" }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-md">
        <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6" style={{ background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.2)" }}>
          <RiCarLine className="w-10 h-10" style={{ color: "#2563EB" }} />
        </div>
        <h1 className="text-7xl font-black mb-4" style={{ background: "linear-gradient(135deg, #2563EB, #38BDF8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>404</h1>
        <h2 className="text-2xl font-bold text-white mb-3 tracking-tight">Page not found</h2>
        <p className="text-sm mb-8" style={{ color: "#475569" }}>Looks like you've taken a wrong turn. This page doesn't exist.</p>
        <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)" }}>
          <HiOutlineArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}
