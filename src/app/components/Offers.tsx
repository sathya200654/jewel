const offers = [
  {
    title: "Akshaya Tritiya",
    titleTa: "அட்சய திருதியை",
    desc: "Celebrate prosperity with 0% making charges on all gold ornaments. The most auspicious day to invest in gold.",
    icon: "☀️",
    badge: "SPECIAL",
    bg: "linear-gradient(135deg, rgba(212,175,55,0.12), rgba(180,140,20,0.06))",
    border: "rgba(212,175,55,0.35)",
    highlight: "var(--gold)",
  },
  {
    title: "Diwali Collection",
    titleTa: "தீபாவளி சிறப்பு",
    desc: "Illuminate your festivities with our exclusive Diwali jewellery range. Exclusive designs for the festival of lights.",
    icon: "🪔",
    badge: "LIMITED",
    bg: "linear-gradient(135deg, rgba(107,15,26,0.08), rgba(180,60,40,0.05))",
    border: "rgba(107,15,26,0.25)",
    highlight: "var(--maroon-light)",
  },
  {
    title: "Pongal Special",
    titleTa: "பொங்கல் சிறப்பு",
    desc: "Heritage Tamil designs crafted for the harvest festival. Celebrate Pongal with traditional gold jewellery.",
    icon: "🌾",
    badge: "SEASONAL",
    bg: "linear-gradient(135deg, rgba(120,100,30,0.08), rgba(212,175,55,0.06))",
    border: "rgba(180,140,20,0.3)",
    highlight: "var(--gold-dark)",
  },
  {
    title: "Wedding Season",
    titleTa: "திருமண காலம்",
    desc: "Exclusive discounts on complete bridal sets. Make the most important day of her life truly unforgettable.",
    icon: "💍",
    badge: "YEAR-ROUND",
    bg: "linear-gradient(135deg, rgba(212,175,55,0.08), rgba(107,15,26,0.06))",
    border: "rgba(212,175,55,0.25)",
    highlight: "var(--gold)",
  },
];

function KolamPattern() {
  return (
    <svg viewBox="0 0 80 80" className="w-full h-full opacity-10" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="40" r="38" stroke="#D4AF37" strokeWidth="0.5" />
      <circle cx="40" cy="40" r="30" stroke="#D4AF37" strokeWidth="0.5" />
      <circle cx="40" cy="40" r="22" stroke="#D4AF37" strokeWidth="0.5" />
      <circle cx="40" cy="40" r="4" fill="#D4AF37" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = 40 + 5 * Math.cos(rad);
        const y1 = 40 + 5 * Math.sin(rad);
        const x2 = 40 + 37 * Math.cos(rad);
        const y2 = 40 + 37 * Math.sin(rad);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D4AF37" strokeWidth="0.4" />;
      })}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const x = 40 + 29 * Math.cos(rad);
        const y = 40 + 29 * Math.sin(rad);
        return <circle key={i} cx={x} cy={y} r="1.5" fill="#D4AF37" />;
      })}
    </svg>
  );
}

export function Offers() {
  return (
    <section id="offers" className="py-20 md:py-28 relative" style={{ background: "var(--charcoal)", overflow: "hidden" }}>
      {/* Kolam background decorations */}
      <div className="absolute -top-10 -left-10 w-48 h-48 pointer-events-none">
        <KolamPattern />
      </div>
      <div className="absolute -bottom-10 -right-10 w-48 h-48 pointer-events-none" style={{ transform: "rotate(45deg)" }}>
        <KolamPattern />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, var(--gold), transparent)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, var(--gold), transparent)" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p style={{ color: "var(--gold)", fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "0.75rem", opacity: 0.85 }}>
            Festive Season
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#FFF8F0", marginBottom: "0.4rem" }}>
            Festival Offers & Collections
          </h2>
          <p style={{ fontFamily: "'Noto Serif Tamil', serif", color: "var(--gold-light)", fontSize: "1rem", opacity: 0.85 }}>
            திருவிழா சிறப்பு சலுகைகள்
          </p>
          <div className="flex items-center justify-center gap-4 mt-5">
            <div style={{ height: "1px", width: "60px", background: "linear-gradient(to right, transparent, var(--gold))" }} />
            <span style={{ color: "var(--gold)", fontSize: "1rem" }}>✦</span>
            <div style={{ height: "1px", width: "60px", background: "linear-gradient(to left, transparent, var(--gold))" }} />
          </div>
        </div>

        {/* Offers grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {offers.map((offer, i) => (
            <div
              key={i}
              className="relative p-7 overflow-hidden group transition-all duration-300"
              style={{
                background: offer.bg,
                border: `1px solid ${offer.border}`,
                borderRadius: "4px",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 50px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              {/* Badge */}
              <div
                className="absolute top-4 right-4 px-2 py-0.5"
                style={{
                  background: offer.highlight,
                  color: i === 1 ? "#FFF8F0" : "var(--charcoal)",
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "0.6rem",
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  borderRadius: "2px",
                }}
              >
                {offer.badge}
              </div>

              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{offer.icon}</div>
              <p style={{ fontFamily: "'Noto Serif Tamil', serif", color: offer.highlight, fontSize: "0.75rem", marginBottom: "0.25rem", opacity: 0.85 }}>
                {offer.titleTa}
              </p>
              <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#FFF8F0", fontSize: "1.2rem", marginBottom: "0.75rem", lineHeight: 1.3 }}>
                {offer.title}
              </h3>
              <p style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,248,240,0.6)", fontSize: "0.84rem", lineHeight: 1.7 }}>
                {offer.desc}
              </p>

              {/* Hover CTA */}
              <div
                className="mt-5 transition-all duration-300"
                style={{
                  opacity: 0,
                }}
                ref={(el) => {
                  if (el) {
                    el.parentElement?.addEventListener("mouseenter", () => { el.style.opacity = "1"; });
                    el.parentElement?.addEventListener("mouseleave", () => { el.style.opacity = "0"; });
                  }
                }}
              >
                <button
                  style={{
                    background: "none",
                    border: `1px solid ${offer.highlight}`,
                    color: offer.highlight,
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    padding: "0.5rem 1.2rem",
                    borderRadius: "2px",
                    cursor: "pointer",
                    textTransform: "uppercase",
                  }}
                >
                  Explore Offer
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
