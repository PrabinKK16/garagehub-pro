import { Link } from "react-router-dom";
import { RiCarLine, RiTwitterXLine, RiGithubLine, RiLinkedinLine, RiInstagramLine } from "react-icons/ri";

const FOOTER_LINKS = {
  Product: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Changelog", href: "#" },
    { label: "Roadmap", href: "#" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
  ],
  Support: [
    { label: "FAQ", href: "/faq" },
    { label: "Documentation", href: "#" },
    { label: "Status", href: "#" },
    { label: "Community", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "#" },
    { label: "GDPR", href: "#" },
  ],
};

const SOCIAL_LINKS = [
  { icon: RiTwitterXLine, href: "#", label: "X / Twitter" },
  { icon: RiGithubLine, href: "#", label: "GitHub" },
  { icon: RiLinkedinLine, href: "#", label: "LinkedIn" },
  { icon: RiInstagramLine, href: "#", label: "Instagram" },
];

export default function PublicFooter() {
  return (
    <footer
      className="border-t"
      style={{ borderColor: "#1e293b", background: "#020617" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)" }}
              >
                <RiCarLine className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                GarageHub <span style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Pro</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: "#475569" }}>
              The premium vehicle ownership platform for drivers who care about every kilometer. Track, analyze, and optimize your vehicle ownership experience.
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
                  style={{ color: "#475569", background: "#0f172a", border: "1px solid #1e293b" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#60a5fa"; e.currentTarget.style.borderColor = "#2563EB"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "#475569"; e.currentTarget.style.borderColor = "#1e293b"; }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "#334155" }}>
                {title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm transition-colors duration-150"
                      style={{ color: "#475569" }}
                      onMouseEnter={(e) => e.currentTarget.style.color = "#94a3b8"}
                      onMouseLeave={(e) => e.currentTarget.style.color = "#475569"}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t"
          style={{ borderColor: "#1e293b" }}
        >
          <p className="text-xs" style={{ color: "#334155" }}>
            © {new Date().getFullYear()} GarageHub Pro. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#10B981" }} />
            <span className="text-xs" style={{ color: "#334155" }}>
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
