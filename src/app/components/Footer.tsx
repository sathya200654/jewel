import { Instagram, Facebook, MessageCircle, Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { en: "Collections", ta: "நகைத் தொகுப்புகள்", href: "#collections" },
  { en: "Gold Rate", ta: "தங்க விலை", href: "#gold-rate" },
  { en: "Bridal", ta: "மணமகள் நகைகள்", href: "#bridal" },
  { en: "Offers", ta: "சலுகைகள்", href: "#offers" },
  { en: "About Us", ta: "எங்களை பற்றி", href: "#why-us" },
  { en: "Contact", ta: "தொடர்புக்கு", href: "#locations" },
];

const socials = [
  { icon: Instagram, label: "Instagram", color: "#E1306C" },
  { icon: Facebook, label: "Facebook", color: "#1877F2" },
  { icon: MessageCircle, label: "WhatsApp", color: "#25D366" },
];

function GoldDivider() {
  return (
    <div className="flex items-center gap-3 my-2">
      <div style={{ height: "1px", flex: 1, background: "rgba(212,175,55,0.2)" }} />
      <div style={{ width: "4px", height: "4px", background: "var(--gold)", borderRadius: "50%", opacity: 0.6 }} />
      <div style={{ height: "1px", flex: 1, background: "rgba(212,175,55,0.2)" }} />
    </div>
  );
}

export function Footer() {
  return (
    <footer style={{ background: "var(--maroon-dark)", color: "#FFF8F0", position: "relative", overflow: "hidden" }}>
      {/* Top gold accent */}
      <div style={{ height: "2px", background: "linear-gradient(to right, transparent, var(--gold), var(--gold-light), var(--gold), transparent)" }} />

      {/* Decorative background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at 0% 100%, rgba(212,175,55,0.07) 0%, transparent 60%), radial-gradient(ellipse at 100% 0%, rgba(212,175,55,0.05) 0%, transparent 60%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Main footer content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700, color: "#FFF8F0", letterSpacing: "0.04em", marginBottom: "2px" }}>
                🌸 Kamala Jewellers
              </p>
              <p style={{ fontFamily: "'Noto Serif Tamil', serif", color: "var(--gold-light)", fontSize: "0.8rem" }}>
                கமலா ஜுவல்லர்ஸ்
              </p>
            </div>
            <GoldDivider />
            <p style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,248,240,0.6)", fontSize: "0.84rem", lineHeight: 1.8, marginTop: "1rem", marginBottom: "0.5rem" }}>
              Crafting Elegance for Generations
            </p>
            <p style={{ fontFamily: "'Noto Serif Tamil', serif", color: "rgba(212,175,55,0.8)", fontSize: "0.78rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              தலைமுறைகளை அலங்கரிக்கும் நம்பிக்கை
            </p>

            {/* Socials */}
            <div className="flex gap-3">
              {socials.map((s, i) => (
                <button
                  key={i}
                  title={s.label}
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "50%",
                    background: "rgba(255,248,240,0.08)",
                    border: "1px solid rgba(212,175,55,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    color: "rgba(255,248,240,0.6)",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = s.color; e.currentTarget.style.borderColor = s.color; e.currentTarget.style.color = "white"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,248,240,0.08)"; e.currentTarget.style.borderColor = "rgba(212,175,55,0.2)"; e.currentTarget.style.color = "rgba(255,248,240,0.6)"; }}
                >
                  <s.icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold-light)", fontSize: "1rem", marginBottom: "1rem" }}>
              Quick Links
            </h4>
            <GoldDivider />
            <ul className="mt-4 flex flex-col gap-3">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    style={{ textDecoration: "none", transition: "all 0.2s" }}
                    onMouseEnter={(e) => { (e.currentTarget.querySelector(".en") as HTMLElement).style.color = "var(--gold-light)"; }}
                    onMouseLeave={(e) => { (e.currentTarget.querySelector(".en") as HTMLElement).style.color = "rgba(255,248,240,0.65)"; }}
                  >
                    <span className="en block" style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,248,240,0.65)", fontSize: "0.87rem", transition: "color 0.2s" }}>
                      {link.en}
                    </span>
                    <span style={{ fontFamily: "'Noto Sans Tamil', sans-serif", color: "rgba(212,175,55,0.5)", fontSize: "0.65rem" }}>
                      {link.ta}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold-light)", fontSize: "1rem", marginBottom: "1rem" }}>
              Contact Us
            </h4>
            <GoldDivider />
            <div className="mt-4 flex flex-col gap-4">
              {[
                { Icon: Phone, text: "+91 98765 43210", sub: "Mon–Sun, 9 AM – 9 PM" },
                { Icon: Mail, text: "info@kamalajewellers.com", sub: "We respond within 24 hrs" },
                { Icon: MapPin, text: "Madurai, Chennai, Coimbatore, Tirunelveli", sub: "4 showrooms across Tamil Nadu" },
              ].map(({ Icon, text, sub }, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: "rgba(212,175,55,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={14} style={{ color: "var(--gold-light)" }} />
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,248,240,0.75)", fontSize: "0.82rem" }}>{text}</p>
                    <p style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,248,240,0.4)", fontSize: "0.7rem" }}>{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold-light)", fontSize: "1rem", marginBottom: "1rem" }}>
              Stay Connected
            </h4>
            <GoldDivider />
            <p style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,248,240,0.55)", fontSize: "0.83rem", lineHeight: 1.7, marginTop: "1rem", marginBottom: "1.25rem" }}>
              Get exclusive offers, new collections, and gold rate alerts in your inbox.
            </p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email address"
                style={{
                  background: "rgba(255,248,240,0.07)",
                  border: "1px solid rgba(212,175,55,0.25)",
                  borderRadius: "2px",
                  padding: "0.6rem 1rem",
                  color: "#FFF8F0",
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "0.83rem",
                  outline: "none",
                  width: "100%",
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "var(--gold)"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(212,175,55,0.25)"; }}
              />
              <button
                style={{
                  background: "var(--gold)",
                  color: "var(--maroon-dark)",
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.78rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  padding: "0.65rem",
                  borderRadius: "2px",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  width: "100%",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "var(--gold-light)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "var(--gold)"; }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(212,175,55,0.15)", paddingTop: "2rem", paddingBottom: "2rem" }}>
          {/* Quote */}
          <div className="text-center mb-6">
            <p style={{ fontFamily: "'Playfair Display', serif", color: "rgba(255,248,240,0.45)", fontSize: "0.92rem", fontStyle: "italic", lineHeight: 1.8 }}>
              "Jewelry is not just ornamentation, it is tradition passed through generations."
            </p>
            <p style={{ fontFamily: "'Noto Serif Tamil', serif", color: "rgba(212,175,55,0.4)", fontSize: "0.78rem", marginTop: "0.4rem" }}>
              "நகை என்பது அலங்காரம் மட்டுமல்ல, தலைமுறைகள் கடந்து வரும் பாரம்பரியம்."
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-2">
            <p style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,248,240,0.3)", fontSize: "0.75rem" }}>
              © 2025 Kamala Jewellers. All rights reserved. BIS Hallmarked.
            </p>
            <div className="flex gap-4">
              {["Privacy Policy", "Terms of Service", "Sitemap"].map((link, i) => (
                <a
                  key={i}
                  href="#"
                  style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,248,240,0.3)", fontSize: "0.72rem", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "var(--gold-light)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,248,240,0.3)"; }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
