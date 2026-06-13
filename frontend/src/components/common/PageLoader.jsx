import { motion } from "framer-motion";
import { RiCarLine } from "react-icons/ri";

export default function PageLoader() {
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ background: "#020617" }}
    >
      <div className="flex flex-col items-center gap-5">
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)",
            boxShadow: "0 0 40px rgba(37,99,235,0.4)",
          }}
        >
          <RiCarLine className="w-7 h-7 text-white" />
        </motion.div>

        <div className="flex flex-col items-center gap-2">
          <span
            className="text-base font-bold tracking-tight"
            style={{ color: "#f1f5f9" }}
          >
            GarageHub Pro
          </span>
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "#2563EB" }}
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
