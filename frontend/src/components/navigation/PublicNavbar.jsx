import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { toggleDarkMode } from "@redux/slices/uiSlice";
import {
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlineBars3,
  HiOutlineXMark,
  HiOutlineChevronDown,
} from "react-icons/hi2";
import { RiCarLine } from "react-icons/ri";

const NAV_LINKS = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function PublicNavbar() {
  const dispatch = useDispatch();
  const { darkMode } = useSelector((s) => s.ui);
  const { isAuthenticated } = useSelector((s) => s.auth);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isHomePage = location.pathname === "/";

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? darkMode
              ? "rgba(2, 6, 23, 0.85)"
              : "rgba(255, 255, 255, 0.85)"
            : isHomePage
            ? "transparent"
            : darkMode
            ? "rgba(2, 6, 23, 0.6)"
            : "rgba(255, 255, 255, 0.6)",
          backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
          borderBottom: scrolled
            ? darkMode
              ? "1px solid rgba(30, 41, 59, 0.8)"
              : "1px solid rgba(226, 232, 240, 0.8)"
            : "1px solid transparent",
          boxShadow: scrolled ? "0 1px 20px rgba(0,0,0,0.08)" : "none",
        }}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)" }}
            >
              <RiCarLine className="w-5 h-5 text-white" />
            </div>
            <span
              className="text-lg font-bold tracking-tight"
              style={{
                color: isHomePage && !scrolled ? "white" : darkMode ? "#f1f5f9" : "#0f172a",
              }}
            >
              GarageHub
              <span
                style={{
                  background: "linear-gradient(135deg, #2563EB, #0EA5E9)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {" "}Pro
              </span>
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    [
                      "relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                      isActive
                        ? "text-[#2563EB] dark:text-[#60a5fa]"
                        : isHomePage && !scrolled
                        ? "text-white/80 hover:text-white hover:bg-white/10"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800",
                    ].join(" ")
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <button
              onClick={() => dispatch(toggleDarkMode())}
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 cursor-pointer"
              style={{
                color: isHomePage && !scrolled ? "rgba(255,255,255,0.8)" : darkMode ? "#94a3b8" : "#64748b",
                background: isHomePage && !scrolled ? "rgba(255,255,255,0.1)" : darkMode ? "rgba(30,41,59,0.6)" : "rgba(241,245,249,0.8)",
              }}
              aria-label="Toggle dark mode"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={darkMode ? "moon" : "sun"}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.18 }}
                >
                  {darkMode ? <HiOutlineSun className="w-4.5 h-4.5" /> : <HiOutlineMoon className="w-4.5 h-4.5" />}
                </motion.span>
              </AnimatePresence>
            </button>

            <div className="hidden md:flex items-center gap-2.5">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="btn-primary text-sm px-4 py-2 rounded-lg"
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200"
                    style={{
                      color: isHomePage && !scrolled ? "rgba(255,255,255,0.85)" : darkMode ? "#94a3b8" : "#475569",
                    }}
                  >
                    Sign in
                  </Link>
                  <Link
                    to="/register"
                    className="btn-primary text-sm px-4 py-2"
                  >
                    Get started
                  </Link>
                </>
              )}
            </div>

            <button
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 cursor-pointer"
              style={{
                color: isHomePage && !scrolled ? "rgba(255,255,255,0.8)" : darkMode ? "#94a3b8" : "#64748b",
                background: isHomePage && !scrolled ? "rgba(255,255,255,0.1)" : darkMode ? "rgba(30,41,59,0.6)" : "rgba(241,245,249,0.8)",
              }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen
                ? <HiOutlineXMark className="w-5 h-5" />
                : <HiOutlineBars3 className="w-5 h-5" />
              }
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 md:hidden flex flex-col"
              style={{
                background: darkMode ? "#0f172a" : "#ffffff",
                borderLeft: darkMode ? "1px solid #1e293b" : "1px solid #e2e8f0",
                boxShadow: "-8px 0 40px rgba(0,0,0,0.15)",
              }}
            >
              <div className="flex items-center justify-between p-5 border-b"
                style={{ borderColor: darkMode ? "#1e293b" : "#e2e8f0" }}>
                <span className="font-bold text-base"
                  style={{ color: darkMode ? "#f1f5f9" : "#0f172a" }}>
                  Menu
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer"
                  style={{ color: darkMode ? "#94a3b8" : "#64748b", background: darkMode ? "#1e293b" : "#f1f5f9" }}
                >
                  <HiOutlineXMark className="w-4.5 h-4.5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto p-4 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.href}
                    to={link.href}
                    className={({ isActive }) =>
                      [
                        "px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                        isActive
                          ? "bg-blue-50 dark:bg-blue-950/50 text-[#2563EB]"
                          : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100",
                      ].join(" ")
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>

              <div className="p-4 flex flex-col gap-2.5 border-t"
                style={{ borderColor: darkMode ? "#1e293b" : "#e2e8f0" }}>
                {isAuthenticated ? (
                  <Link to="/dashboard" className="btn-primary text-sm text-center py-2.5">
                    Dashboard
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="text-sm font-semibold text-center py-2.5 rounded-lg transition-all duration-200"
                      style={{ color: darkMode ? "#94a3b8" : "#475569", background: darkMode ? "#1e293b" : "#f1f5f9" }}
                    >
                      Sign in
                    </Link>
                    <Link to="/register" className="btn-primary text-sm text-center py-2.5">
                      Get started free
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
