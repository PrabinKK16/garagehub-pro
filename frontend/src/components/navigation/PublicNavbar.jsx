import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";
import { RiCarLine } from "react-icons/ri";

const NAV_LINKS = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const gradText = {
  background: "linear-gradient(135deg, #2563EB, #0EA5E9)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

export default function PublicNavbar() {
  const { isAuthenticated } = useSelector((s) => s.auth);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const navBg = scrolled
    ? "rgba(2,6,23,0.92)"
    : location.pathname === "/" ? "transparent" : "rgba(2,6,23,0.75)";

  return (
    <>
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        background: navBg,
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(30,41,59,0.8)" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}>
        <nav style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #2563EB, #0EA5E9)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <RiCarLine style={{ width: 20, height: 20, color: "#fff" }} />
            </div>
            <span style={{ fontSize: 17, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.02em" }}>
              GarageHub <span style={gradText}>Pro</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <ul style={{ display: "flex", alignItems: "center", gap: 4, listStyle: "none", margin: 0, padding: 0 }}
            className="hidden md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <NavLink to={link.href} style={({ isActive }) => ({
                  display: "block", padding: "6px 14px", borderRadius: 8, fontSize: 14, fontWeight: 500,
                  color: isActive ? "#60a5fa" : "rgba(255,255,255,0.7)",
                  textDecoration: "none", transition: "all 0.15s",
                })}
                  onMouseEnter={(e) => { if (!e.currentTarget.classList.contains("active")) e.currentTarget.style.color = "#fff"; e.currentTarget.style.background = "rgba(255,255,255,0.08)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {isAuthenticated ? (
              <Link to="/dashboard" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 600, padding: "8px 18px", borderRadius: 10, color: "#fff", background: "linear-gradient(135deg, #2563EB, #0EA5E9)", textDecoration: "none" }}>
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="hidden md:block" style={{ fontSize: 14, fontWeight: 500, padding: "8px 16px", borderRadius: 10, color: "rgba(255,255,255,0.75)", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "#fff"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,0.75)"}>
                  Sign in
                </Link>
                <Link to="/register" style={{ display: "inline-flex", alignItems: "center", fontSize: 14, fontWeight: 600, padding: "8px 18px", borderRadius: 10, color: "#fff", background: "linear-gradient(135deg, #2563EB, #0EA5E9)", boxShadow: "0 2px 12px rgba(37,99,235,0.4)", textDecoration: "none" }}>
                  Get started
                </Link>
              </>
            )}

            {/* Mobile hamburger */}
            <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}
              style={{ width: 36, height: 36, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.08)", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.8)" }}
              aria-label="Toggle menu">
              {mobileOpen ? <HiOutlineXMark style={{ width: 20, height: 20 }} /> : <HiOutlineBars3 style={{ width: 20, height: 20 }} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ position: "fixed", inset: 0, zIndex: 40, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
              onClick={() => setMobileOpen(false)} />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              style={{ position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 50, width: 280, background: "#0f172a", borderLeft: "1px solid #1e293b", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px", borderBottom: "1px solid #1e293b" }}>
                <span style={{ fontWeight: 700, fontSize: 15, color: "#f1f5f9" }}>Menu</span>
                <button onClick={() => setMobileOpen(false)}
                  style={{ width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: "#1e293b", border: "none", cursor: "pointer", color: "#94a3b8" }}>
                  <HiOutlineXMark style={{ width: 16, height: 16 }} />
                </button>
              </div>
              <nav style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 4 }}>
                {NAV_LINKS.map((link) => (
                  <NavLink key={link.href} to={link.href} style={({ isActive }) => ({
                    padding: "12px 16px", borderRadius: 10, fontSize: 14, fontWeight: 500,
                    color: isActive ? "#60a5fa" : "#94a3b8", textDecoration: "none",
                    background: isActive ? "rgba(37,99,235,0.1)" : "transparent",
                  })}>
                    {link.label}
                  </NavLink>
                ))}
              </nav>
              <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10, borderTop: "1px solid #1e293b" }}>
                <Link to="/login" style={{ textAlign: "center", padding: "11px", borderRadius: 10, fontSize: 14, fontWeight: 600, color: "#94a3b8", background: "#1e293b", textDecoration: "none" }}>
                  Sign in
                </Link>
                <Link to="/register" style={{ textAlign: "center", padding: "11px", borderRadius: 10, fontSize: 14, fontWeight: 700, color: "#fff", background: "linear-gradient(135deg, #2563EB, #0EA5E9)", textDecoration: "none" }}>
                  Get started free
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
