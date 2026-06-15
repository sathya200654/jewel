import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, RefreshCw } from "lucide-react";

const rates = [
  {
    label: "22K Gold",
    labelTa: "22 கேரட் தங்கம்",
    price: 6850,
    change: +120,
    unit: "per gram",
    icon: "✦",
    color: "var(--gold)",
  },
  {
    label: "24K Gold",
    labelTa: "24 கேரட் தங்கம்",
    price: 7450,
    change: +135,
    unit: "per gram",
    icon: "✦",
    color: "var(--gold-light)",
  },
  {
    label: "Silver",
    labelTa: "வெள்ளி",
    price: 92,
    change: -3,
    unit: "per gram",
    icon: "◆",
    color: "#C0C0C0",
  },
];

export function GoldRate() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const formatted = time.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const dateStr = time.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <section id="gold-rate" style={{ background: "var(--charcoal)", padding: "80px 0", position: "relative", overflow: "hidden" }}>
      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.12) 0%, transparent 70%)`,
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, var(--gold), transparent)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, var(--gold), transparent)" }} />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <p style={{ color: "var(--gold)", fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            Live Market
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#FFF8F0", marginBottom: "0.4rem" }}>
            Today's Gold Rate
          </h2>
          <p style={{ fontFamily: "'Noto Serif Tamil', serif", color: "var(--gold-light)", fontSize: "1rem", opacity: 0.85 }}>
            இன்றைய தங்க விலை
          </p>
          {/* Live timestamp */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px #22c55e", animation: "pulse 2s infinite" }} />
            <span style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,248,240,0.5)", fontSize: "0.78rem" }}>
              Live • {dateStr} • {formatted} IST
            </span>
            <RefreshCw size={13} color="rgba(255,248,240,0.4)" />
          </div>
        </div>

        {/* Rate cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {rates.map((rate, i) => (
            <div
              key={i}
              className="relative overflow-hidden"
              style={{
                background: "rgba(255,248,240,0.04)",
                border: `1px solid rgba(212,175,55,0.2)`,
                borderRadius: "4px",
                padding: "2rem",
                backdropFilter: "blur(10px)",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(212,175,55,0.07)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(212,175,55,0.5)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 40px rgba(212,175,55,0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(255,248,240,0.04)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(212,175,55,0.2)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              {/* Shimmer accent top */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(to right, transparent, ${rate.color}, transparent)` }} />

              <div className="flex justify-between items-start mb-4">
                <div>
                  <p style={{ fontFamily: "'Noto Sans Tamil', sans-serif", color: "rgba(255,248,240,0.5)", fontSize: "0.72rem", marginBottom: "2px" }}>
                    {rate.labelTa}
                  </p>
                  <p style={{ fontFamily: "'Lato', sans-serif", color: "#FFF8F0", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.04em" }}>
                    {rate.label}
                  </p>
                </div>
                <span style={{ fontSize: "1.5rem", color: rate.color, opacity: 0.7 }}>{rate.icon}</span>
              </div>

              <div className="flex items-end gap-3 mb-3">
                <p style={{ fontFamily: "'Playfair Display', serif", color: rate.color, fontSize: "2.2rem", fontWeight: 700, lineHeight: 1 }}>
                  ₹{rate.price.toLocaleString("en-IN")}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <span style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,248,240,0.45)", fontSize: "0.72rem" }}>
                  {rate.unit}
                </span>
                <div
                  className="flex items-center gap-1 px-2 py-1 rounded"
                  style={{
                    background: rate.change > 0 ? "rgba(34,197,94,0.12)" : "rgba(239,68,68,0.12)",
                    color: rate.change > 0 ? "#22c55e" : "#ef4444",
                  }}
                >
                  {rate.change > 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                  <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.72rem", fontWeight: 700 }}>
                    {rate.change > 0 ? "+" : ""}{rate.change}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer + CTA */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-6 px-1">
          <p style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,248,240,0.35)", fontSize: "0.72rem" }}>
            * Prices are indicative and may vary. Please visit your nearest store for exact rates.
          </p>
          <button
            style={{
              background: "transparent",
              border: "1px solid rgba(212,175,55,0.5)",
              color: "var(--gold-light)",
              fontFamily: "'Lato', sans-serif",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "0.6rem 1.6rem",
              borderRadius: "2px",
              cursor: "pointer",
              transition: "all 0.3s",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(212,175,55,0.12)"; e.currentTarget.style.borderColor = "var(--gold)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(212,175,55,0.5)"; }}
          >
            Gold Savings Scheme — தங்க சேமிப்பு திட்டம்
          </button>
        </div>
      </div>
    </section>
  );
}
