import { useState } from "react";
import { ArrowRight } from "lucide-react";

const collections = [
  {
    en: "Gold Collection",
    ta: "தங்க நகைகள்",
    desc: "Traditional craftsmanship meets modern elegance.",
    descTa: "பாரம்பரிய கலை, நவீன அழகியல்",
    image: "https://images.unsplash.com/photo-1611107683227-e9060eccd846?w=600&h=750&fit=crop&auto=format",
    alt: "Gold chain necklace collection",
    tag: "22K & 24K",
    accent: "var(--gold)",
  },
  {
    en: "Diamond Collection",
    ta: "வைர நகைகள்",
    desc: "Sparkle that lasts forever.",
    descTa: "என்றும் மினுங்கும் வைரங்கள்",
    image: "https://images.unsplash.com/photo-1633934542430-0905ccb5f050?w=600&h=750&fit=crop&auto=format",
    alt: "Diamond jewellery rings and necklace",
    tag: "Certified",
    accent: "#B9C4D4",
  },
  {
    en: "Temple Collection",
    ta: "கோவில் நகைகள்",
    desc: "Rooted in Tamil heritage.",
    descTa: "தமிழ் பாரம்பரியத்தின் கலை",
    image: "https://images.unsplash.com/photo-1772689773603-a8cdcc8b8ce5?w=600&h=750&fit=crop&auto=format",
    alt: "Ornate temple architecture with gold details",
    tag: "Heritage",
    accent: "var(--gold-dark)",
  },
  {
    en: "Bridal Collection",
    ta: "மணமகள் சிறப்பு",
    desc: "Designed for life's most memorable moments.",
    descTa: "உயிரின் மிக முக்கியமான தருணத்திற்காக",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=600&h=750&fit=crop&auto=format",
    alt: "Bridal gold and beaded necklace",
    tag: "Exclusive",
    accent: "var(--maroon-light)",
  },
];

function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-4 my-4">
      <div style={{ height: "1px", flex: 1, maxWidth: "80px", background: "linear-gradient(to right, transparent, var(--gold))" }} />
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2 L12 8 L18 8 L13 12 L15 18 L10 14 L5 18 L7 12 L2 8 L8 8 Z" fill="var(--gold)" opacity="0.8" />
      </svg>
      <div style={{ height: "1px", flex: 1, maxWidth: "80px", background: "linear-gradient(to left, transparent, var(--gold))" }} />
    </div>
  );
}

export function Collections() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="collections" className="py-20 md:py-28" style={{ background: "var(--ivory)" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="text-center mb-16">
          <p style={{ color: "var(--gold-dark)", fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            Our Finest
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: "var(--maroon)", marginBottom: "0.5rem" }}>
            Featured Collections
          </h2>
          <p style={{ fontFamily: "'Noto Serif Tamil', serif", color: "var(--gold-dark)", fontSize: "1rem" }}>
            சிறந்த நகைத் தொகுப்புகள்
          </p>
          <GoldDivider />
          <p style={{ color: "var(--muted-foreground)", maxWidth: "520px", margin: "0 auto", fontFamily: "'Lato', sans-serif", lineHeight: 1.7 }}>
            Each piece crafted with devotion, carrying the soul of Tamil artistry and the promise of enduring quality.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((col, i) => (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="group relative overflow-hidden cursor-pointer"
              style={{
                borderRadius: "4px",
                boxShadow: hovered === i
                  ? "0 20px 60px rgba(107,15,26,0.2), 0 0 0 1px var(--gold)"
                  : "0 4px 20px rgba(107,15,26,0.08)",
                transition: "all 0.4s ease",
                transform: hovered === i ? "translateY(-6px)" : "translateY(0)",
              }}
            >
              {/* Image container */}
              <div className="relative overflow-hidden" style={{ height: "340px", background: "#2C2C2C" }}>
                <img
                  src={col.image}
                  alt={col.alt}
                  className="w-full h-full object-cover transition-transform duration-700"
                  style={{ transform: hovered === i ? "scale(1.08)" : "scale(1)" }}
                />
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-400"
                  style={{
                    background: "linear-gradient(to top, rgba(107,15,26,0.85) 0%, rgba(44,44,44,0.2) 60%, transparent 100%)",
                    opacity: hovered === i ? 1 : 0.6,
                  }}
                />
                {/* Tag */}
                <div
                  className="absolute top-4 left-4 px-3 py-1"
                  style={{
                    background: "rgba(212,175,55,0.9)",
                    color: "var(--maroon-dark)",
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    borderRadius: "2px",
                  }}
                >
                  {col.tag}
                </div>
                {/* Tamil name overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p style={{ fontFamily: "'Noto Serif Tamil', serif", color: "var(--gold-light)", fontSize: "0.85rem", marginBottom: "0.25rem" }}>
                    {col.ta}
                  </p>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#FFF8F0", fontSize: "1.3rem", lineHeight: 1.2 }}>
                    {col.en}
                  </h3>
                </div>
              </div>

              {/* Card body */}
              <div
                className="p-5"
                style={{
                  background: "var(--card)",
                  borderTop: `2px solid ${col.accent}`,
                }}
              >
                <p style={{ color: "var(--muted-foreground)", fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", lineHeight: 1.6, marginBottom: "0.5rem" }}>
                  {col.desc}
                </p>
                <p style={{ fontFamily: "'Noto Sans Tamil', sans-serif", color: "var(--gold-dark)", fontSize: "0.72rem", marginBottom: "1rem" }}>
                  {col.descTa}
                </p>
                <button
                  className="flex items-center gap-2 transition-all duration-200"
                  style={{
                    color: "var(--maroon)",
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "var(--gold-dark)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "var(--maroon)"; }}
                >
                  View Collection <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
