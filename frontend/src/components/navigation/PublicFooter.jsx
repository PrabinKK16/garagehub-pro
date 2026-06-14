import { Link } from "react-router-dom";
import { RiCarLine, RiTwitterXLine, RiGithubLine, RiLinkedinLine, RiInstagramLine } from "react-icons/ri";

const gradText = {
  background: "linear-gradient(135deg, #2563EB, #0EA5E9)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const COLS = [
  { title: "Product", links: [{ label: "Features", href: "/features" }, { label: "Pricing", href: "/pricing" }, { label: "Changelog", href: "#" }, { label: "Roadmap", href: "#" }] },
  { title: "Company", links: [{ label: "About", href: "/about" }, { label: "Contact", href: "/contact" }, { label: "Blog", href: "#" }, { label: "Careers", href: "#" }] },
  { title: "Support", links: [{ label: "FAQ", href: "/faq" }, { label: "Documentation", href: "#" }, { label: "Status", href: "#" }, { label: "Community", href: "#" }] },
  { title: "Legal", links: [{ label: "Privacy Policy", href: "/privacy" }, { label: "Terms of Service", href: "/terms" }, { label: "Cookie Policy", href: "#" }, { label: "GDPR", href: "#" }] },
];

const SOCIALS = [
  { icon: RiTwitterXLine, href: "#", label: "X / Twitter" },
  { icon: RiGithubLine, href: "#", label: "GitHub" },
  { icon: RiLinkedinLine, href: "#", label: "LinkedIn" },
  { icon: RiInstagramLine, href: "#", label: "Instagram" },
];

export default function PublicFooter() {
  return (
    <footer style={{ borderTop: "1px solid #1e293b", background: "#020617", padding: "56px 24px 32px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Main grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
          {/* Brand col */}
          <div>
            <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none", marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: "linear-gradient(135deg, #2563EB, #0EA5E9)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <RiCarLine style={{ width: 17, height: 17, color: "#fff" }} />
              </div>
              <span style={{ fontSize: 16, fontWeight: 800, color: "#f1f5f9" }}>
                GarageHub <span style={gradText}>Pro</span>
              </span>
            </Link>
            <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.7, maxWidth: 220, marginBottom: 20 }}>
              The premium vehicle ownership platform for drivers who care about every kilometer.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label}
                  style={{ width: 34, height: 34, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", color: "#475569", background: "#0f172a", border: "1px solid #1e293b", transition: "all 0.15s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#60a5fa"; e.currentTarget.style.borderColor = "#2563EB"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "#475569"; e.currentTarget.style.borderColor = "#1e293b"; }}>
                  <Icon style={{ width: 15, height: 15 }} />
                </a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {COLS.map((col) => (
            <div key={col.title}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#334155", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>
                {col.title}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links.map((link) => (
                  <Link key={link.label} to={link.href}
                    style={{ fontSize: 13, color: "#475569", textDecoration: "none", transition: "color 0.15s" }}
                    onMouseEnter={(e) => e.currentTarget.style.color = "#94a3b8"}
                    onMouseLeave={(e) => e.currentTarget.style.color = "#475569"}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid #1e293b", paddingTop: 24, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontSize: 12, color: "#334155" }}>© {new Date().getFullYear()} GarageHub Pro. All rights reserved.</span>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10B981" }} />
            <span style={{ fontSize: 12, color: "#334155" }}>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
