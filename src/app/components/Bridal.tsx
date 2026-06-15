import { useState } from "react";

const bridalItems = [
  {
    name: "Necklace Sets",
    nameTa: "மாலை தொகுப்புகள்",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=500&h=600&fit=crop&auto=format",
    alt: "Gold bridal necklace set",
  },
  {
    name: "Haram Collections",
    nameTa: "ஹாரம் தொகுப்புகள்",
    image: "https://images.unsplash.com/photo-1611107683227-e9060eccd846?w=500&h=600&fit=crop&auto=format",
    alt: "Gold haram collection",
  },
  {
    name: "Bangles",
    nameTa: "வளையல்கள்",
    image: "https://images.unsplash.com/photo-1608042314453-ae338d80c427?w=500&h=600&fit=crop&auto=format",
    alt: "Gold bangles",
  },
  {
    name: "Oddiyanam",
    nameTa: "ஒட்டியாணம்",
    image: "https://images.unsplash.com/photo-1592317295760-5c1f677dfc78?w=500&h=600&fit=crop&auto=format",
    alt: "Bridal waist belt oddiyanam",
  },
  {
    name: "Jhumkas",
    nameTa: "ஜும்கி காதணி",
    image: "https://images.unsplash.com/photo-1633934542430-0905ccb5f050?w=500&h=600&fit=crop&auto=format",
    alt: "Gold jhumka earrings",
  },
];

export function Bridal() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="bridal" style={{ background: "var(--maroon)", paddingTop: "80px", paddingBottom: "80px", position: "relative", overflow: "hidden" }}>
      {/* Decorative motif */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(212,175,55,0.08) 0%, transparent 60%), radial-gradient(circle at 80% 50%, rgba(212,175,55,0.06) 0%, transparent 60%)`,
        }}
      />
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, var(--gold), transparent)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, var(--gold), transparent)" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p style={{ color: "var(--gold)", fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "0.75rem", opacity: 0.85 }}>
            Exclusive Bridal Collection
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#FFF8F0", marginBottom: "0.5rem", lineHeight: 1.2 }}>
            Every Tamil Bride Deserves<br />
            <span style={{ color: "var(--gold-light)", fontStyle: "italic" }}>Royal Elegance</span>
          </h2>
          <p style={{ fontFamily: "'Noto Serif Tamil', serif", color: "var(--gold-light)", fontSize: "1rem", opacity: 0.85, marginBottom: "0.75rem" }}>
            ஒவ்வொரு தமிழ் மணமகளுக்கும் அரச கம்பீரம்
          </p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div style={{ height: "1px", width: "60px", background: "linear-gradient(to right, transparent, var(--gold))" }} />
            <div style={{ width: "6px", height: "6px", background: "var(--gold)", borderRadius: "50%" }} />
            <div style={{ height: "1px", width: "60px", background: "linear-gradient(to left, transparent, var(--gold))" }} />
          </div>
        </div>

        {/* Mosaic gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {bridalItems.map((item, i) => (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="relative overflow-hidden cursor-pointer"
              style={{
                borderRadius: "3px",
                aspectRatio: i === 0 || i === 4 ? "3/4" : "3/4",
                boxShadow: hovered === i
                  ? "0 16px 50px rgba(0,0,0,0.5), 0 0 0 1px var(--gold)"
                  : "0 6px 20px rgba(0,0,0,0.3)",
                transition: "all 0.4s ease",
                transform: hovered === i ? "scale(1.03)" : "scale(1)",
              }}
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700"
                style={{ transform: hovered === i ? "scale(1.1)" : "scale(1)", background: "#3A1A1F" }}
              />
              {/* Overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-300 flex flex-col justify-end p-4"
                style={{
                  background: "linear-gradient(to top, rgba(107,15,26,0.9) 0%, transparent 60%)",
                  opacity: hovered === i ? 1 : 0.7,
                }}
              >
                <p style={{ fontFamily: "'Noto Sans Tamil', sans-serif", color: "var(--gold-light)", fontSize: "0.65rem", marginBottom: "2px" }}>
                  {item.nameTa}
                </p>
                <p style={{ fontFamily: "'Playfair Display', serif", color: "#FFF8F0", fontSize: "0.9rem", fontWeight: 600 }}>
                  {item.name}
                </p>
              </div>
              {/* Gold corner accent */}
              <div
                className="absolute top-0 right-0 transition-opacity duration-300"
                style={{
                  width: "40px",
                  height: "40px",
                  background: "linear-gradient(to bottom-left, rgba(212,175,55,0.6), transparent)",
                  opacity: hovered === i ? 1 : 0,
                }}
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            className="px-10 py-4 transition-all duration-300"
            style={{
              background: "var(--gold)",
              color: "var(--maroon-dark)",
              fontFamily: "'Lato', sans-serif",
              fontWeight: 700,
              fontSize: "0.85rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              border: "none",
              borderRadius: "2px",
              cursor: "pointer",
              boxShadow: "0 4px 20px rgba(212,175,55,0.3)",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "var(--gold-light)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(212,175,55,0.5)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(212,175,55,0.3)"; }}
          >
            Explore Bridal Collection — மணமகள் நகைகள்
          </button>
        </div>
      </div>
    </section>
  );
}
