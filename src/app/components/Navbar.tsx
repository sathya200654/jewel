import { useState, useEffect } from "react";
import { Search, Heart, ShoppingBag, User, Menu, X, Phone } from "lucide-react";

const navItems = [
  { en: "Home", ta: "முகப்பு", href: "#home" },
  { en: "Collections", ta: "நகைத் தொகுப்புகள்", href: "#collections" },
  { en: "Bridal", ta: "மணமகள்", href: "#bridal" },
  { en: "Gold Coins", ta: "தங்க நாணயங்கள்", href: "#gold-rate" },
  { en: "Offers", ta: "சலுகைகள்", href: "#offers" },
  { en: "About Us", ta: "எங்களை பற்றி", href: "#why-us" },
  { en: "Contact", ta: "தொடர்புக்கு", href: "#locations" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHover, setActiveHover] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top strip */}
      <div
        style={{ background: "var(--maroon)", color: "var(--gold-light)" }}
        className="text-center py-2 text-sm tracking-widest hidden md:block"
      >
        <span className="flex items-center justify-center gap-6">
          <span style={{ fontFamily: "'Lato', sans-serif" }}>
            ✦ BIS Hallmarked Jewellery &nbsp;|&nbsp; BIS சான்றளிக்கப்பட்ட நகைகள் ✦
          </span>
          <span className="flex items-center gap-1 opacity-80">
            <Phone size={13} /> +91 98765 43210
          </span>
        </span>
      </div>

      {/* Main navbar */}
      <nav
        className="sticky top-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(255,248,240,0.97)"
            : "rgba(255,248,240,0.95)",
          backdropFilter: "blur(16px)",
          borderBottom: `1px solid rgba(212,175,55,${scrolled ? "0.3" : "0.15"})`,
          boxShadow: scrolled ? "0 4px 30px rgba(107,15,26,0.10)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#home" className="flex flex-col leading-none group">
              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "var(--maroon)",
                  letterSpacing: "0.04em",
                }}
                className="text-xl md:text-2xl font-bold tracking-wide group-hover:opacity-80 transition-opacity"
              >
                🌸 Kamala Jewellers
              </span>
              <span
                style={{
                  fontFamily: "'Noto Serif Tamil', serif",
                  color: "var(--gold-dark)",
                  fontSize: "0.7rem",
                }}
                className="tracking-wider"
              >
                கமலா ஜுவல்லர்ஸ்
              </span>
            </a>

            {/* Desktop nav links */}
            <ul className="hidden lg:flex items-center gap-1">
              {navItems.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.href}
                    onMouseEnter={() => setActiveHover(i)}
                    onMouseLeave={() => setActiveHover(null)}
                    className="relative flex flex-col items-center px-3 py-2 group"
                    style={{ textDecoration: "none" }}
                  >
                    <span
                      style={{
                        fontFamily: "'Lato', sans-serif",
                        color: activeHover === i ? "var(--maroon)" : "var(--charcoal)",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                        transition: "color 0.2s",
                      }}
                    >
                      {item.en}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Noto Sans Tamil', sans-serif",
                        color: "var(--gold-dark)",
                        fontSize: "0.6rem",
                        opacity: 0.85,
                      }}
                    >
                      {item.ta}
                    </span>
                    <span
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: "50%",
                        transform: "translateX(-50%)",
                        height: "2px",
                        background: "var(--gold)",
                        borderRadius: "1px",
                        width: activeHover === i ? "70%" : "0%",
                        transition: "width 0.3s ease",
                      }}
                    />
                  </a>
                </li>
              ))}
            </ul>

            {/* Icons */}
            <div className="flex items-center gap-3">
              {[Search, Heart, ShoppingBag, User].map((Icon, i) => (
                <button
                  key={i}
                  className="p-2 rounded-full transition-all duration-200 hidden md:flex items-center justify-center"
                  style={{
                    color: "var(--maroon)",
                    background: "transparent",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(212,175,55,0.15)";
                    (e.currentTarget as HTMLButtonElement).style.color = "var(--gold-dark)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                    (e.currentTarget as HTMLButtonElement).style.color = "var(--maroon)";
                  }}
                >
                  <Icon size={20} />
                </button>
              ))}
              {/* Mobile menu button */}
              <button
                className="lg:hidden p-2"
                style={{ color: "var(--maroon)" }}
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className="lg:hidden overflow-hidden transition-all duration-300"
          style={{
            maxHeight: mobileOpen ? "600px" : "0px",
            background: "var(--ivory)",
          }}
        >
          <div className="px-4 py-4 flex flex-col gap-1 border-t" style={{ borderColor: "rgba(212,175,55,0.2)" }}>
            {navItems.map((item, i) => (
              <a
                key={i}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex justify-between items-center px-4 py-3 rounded-lg"
                style={{ textDecoration: "none", transition: "background 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(212,175,55,0.1)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <span style={{ color: "var(--charcoal)", fontFamily: "'Lato', sans-serif", fontWeight: 600, fontSize: "0.95rem" }}>
                  {item.en}
                </span>
                <span style={{ color: "var(--gold-dark)", fontFamily: "'Noto Sans Tamil', sans-serif", fontSize: "0.75rem" }}>
                  {item.ta}
                </span>
              </a>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
