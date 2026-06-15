import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

const slides = [
  {
    image: "https://images.unsplash.com/flagged/photo-1551854716-8b811be39e7e?w=1600&h=900&fit=crop&auto=format",
    alt: "South Indian bride in traditional gold jewellery",
    heading: "Timeless Beauty,",
    headingLine2: "Trusted Tradition",
    subheading: "காலத்தை கடந்த அழகு, நம்பிக்கையின் பாரம்பரியம்",
  },
  {
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=1600&h=900&fit=crop&auto=format",
    alt: "Beautiful bride in traditional attire",
    heading: "Every Bride Deserves",
    headingLine2: "Royal Elegance",
    subheading: "ஒவ்வொரு மணமகளுக்கும் அரச கம்பீரம்",
  },
  {
    image: "https://images.unsplash.com/photo-1769305171851-897e01aa095c?w=1600&h=900&fit=crop&auto=format",
    alt: "Elegant woman wearing fine jewellery",
    heading: "Crafting Elegance",
    headingLine2: "for Generations",
    subheading: "தலைமுறைகளை அலங்கரிக்கும் நம்பிக்கை",
  },
];

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTransitioning(true);
      setTimeout(() => {
        setCurrent((c) => (c + 1) % slides.length);
        setTransitioning(false);
      }, 600);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section id="home" className="relative w-full overflow-hidden" style={{ minHeight: "100svh" }}>
      {/* Background image */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{ opacity: transitioning ? 0 : 1 }}
      >
        <img
          src={slide.image}
          alt={slide.alt}
          className="w-full h-full object-cover object-center"
          style={{ objectPosition: "50% 20%" }}
        />
        {/* Layered overlays for cinematic effect */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to right, rgba(107,15,26,0.82) 0%, rgba(44,44,44,0.55) 50%, rgba(0,0,0,0.35) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to top, rgba(107,15,26,0.6) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Temple border ornament top */}
      <div className="absolute top-0 left-0 right-0 h-1" style={{ background: "linear-gradient(to right, transparent, var(--gold), transparent)" }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center" style={{ minHeight: "100svh" }}>
        <div className="max-w-2xl pt-24 pb-32">
          {/* Ornamental line */}
          <div className="flex items-center gap-3 mb-6">
            <div style={{ height: "1px", width: "40px", background: "var(--gold)" }} />
            <span style={{ color: "var(--gold-light)", fontFamily: "'Noto Serif Tamil', serif", fontSize: "0.8rem", letterSpacing: "0.15em" }}>
              1985 முதல் நம்பிக்கையின் பெயர்
            </span>
            <div style={{ height: "1px", width: "40px", background: "var(--gold)" }} />
          </div>

          {/* Main heading */}
          <h1
            className="mb-2"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#FFF8F0",
              fontWeight: 700,
              lineHeight: 1.1,
              textShadow: "0 4px 30px rgba(0,0,0,0.4)",
              opacity: transitioning ? 0 : 1,
              transform: transitioning ? "translateY(12px)" : "translateY(0)",
              transition: "opacity 0.6s, transform 0.6s",
            }}
          >
            {slide.heading}
          </h1>
          <h1
            className="mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "var(--gold-light)",
              fontWeight: 700,
              lineHeight: 1.1,
              fontStyle: "italic",
              textShadow: "0 4px 30px rgba(0,0,0,0.4)",
              opacity: transitioning ? 0 : 1,
              transform: transitioning ? "translateY(12px)" : "translateY(0)",
              transition: "opacity 0.7s 0.05s, transform 0.7s 0.05s",
            }}
          >
            {slide.headingLine2}
          </h1>

          {/* Tamil subtitle */}
          <p
            style={{
              fontFamily: "'Noto Serif Tamil', serif",
              color: "rgba(255,248,240,0.8)",
              fontSize: "1.05rem",
              marginBottom: "2.5rem",
              letterSpacing: "0.03em",
              opacity: transitioning ? 0 : 1,
              transition: "opacity 0.8s 0.1s",
            }}
          >
            {slide.subheading}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#collections"
              className="group inline-flex flex-col items-center px-8 py-3 transition-all duration-300"
              style={{
                background: "var(--gold)",
                color: "var(--maroon-dark)",
                borderRadius: "2px",
                textDecoration: "none",
                fontFamily: "'Lato', sans-serif",
                fontWeight: 700,
                letterSpacing: "0.08em",
                boxShadow: "0 4px 20px rgba(212,175,55,0.35)",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--gold-light)"; e.currentTarget.style.boxShadow = "0 6px 30px rgba(212,175,55,0.5)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(212,175,55,0.35)"; }}
            >
              <span style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.12em" }}>Explore Collections</span>
              <span style={{ fontFamily: "'Noto Sans Tamil', sans-serif", fontSize: "0.7rem", color: "var(--maroon)", opacity: 0.8 }}>புதிய கலெக்ஷன்கள்</span>
            </a>
            <a
              href="#locations"
              className="inline-flex flex-col items-center px-8 py-3 transition-all duration-300"
              style={{
                background: "transparent",
                color: "#FFF8F0",
                border: "1px solid rgba(212,175,55,0.6)",
                borderRadius: "2px",
                textDecoration: "none",
                fontFamily: "'Lato', sans-serif",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(212,175,55,0.12)"; e.currentTarget.style.borderColor = "var(--gold)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(212,175,55,0.6)"; }}
            >
              <span style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.12em" }}>Book Appointment</span>
              <span style={{ fontFamily: "'Noto Sans Tamil', sans-serif", fontSize: "0.7rem", color: "var(--gold-light)", opacity: 0.85 }}>நேரம் முன்பதிவு</span>
            </a>
          </div>
        </div>

        {/* Slide dots */}
        <div className="absolute bottom-10 left-6 md:left-12 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => { setTransitioning(true); setTimeout(() => { setCurrent(i); setTransitioning(false); }, 400); }}
              style={{
                width: i === current ? "28px" : "8px",
                height: "8px",
                borderRadius: "4px",
                background: i === current ? "var(--gold)" : "rgba(255,248,240,0.4)",
                border: "none",
                transition: "all 0.3s",
                cursor: "pointer",
              }}
            />
          ))}
        </div>

        {/* Scroll indicator */}
        <a
          href="#collections"
          className="absolute bottom-10 right-6 md:right-12 flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity"
          style={{ textDecoration: "none", color: "var(--gold-light)" }}
        >
          <span style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "'Lato', sans-serif" }}>Scroll</span>
          <ChevronDown size={18} className="animate-bounce" />
        </a>
      </div>

      {/* Bottom ornamental border */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, var(--gold), transparent)" }} />
    </section>
  );
}
