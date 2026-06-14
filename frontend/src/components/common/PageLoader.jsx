import { motion } from "framer-motion";
import { RiCarLine } from "react-icons/ri";

export default function PageLoader() {
  return (
    <div style={{ position: "fixed", inset: 0, background: "#020617", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: 56, height: 56, borderRadius: 16, background: "linear-gradient(135deg, #2563EB, #0EA5E9)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 40px rgba(37,99,235,0.4)" }}>
          <RiCarLine style={{ width: 28, height: 28, color: "#fff" }} />
        </motion.div>
        <div style={{ display: "flex", gap: 6 }}>
          {[0, 1, 2].map((i) => (
            <motion.div key={i} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
              style={{ width: 6, height: 6, borderRadius: "50%", background: "#2563EB" }} />
          ))}
        </div>
      </div>
    </div>
  );
}
