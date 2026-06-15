import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Ramaswamy",
    nameTa: "பிரியா ராமஸ்வாமி",
    location: "Madurai",
    rating: 5,
    review: "The bridal collection was absolutely stunning. Every piece felt like it was made just for me. The craftsmanship and the attention to detail were beyond my expectations.",
    reviewTa: "மணமகள் நகைகள் மிகவும் அழகாக இருந்தன. ஒவ்வொரு நகையும் என்னுடையதாகவே உணர்ந்தேன்.",
    image: "P",
    years: "Customer since 2018",
  },
  {
    name: "Anitha Sundaram",
    nameTa: "அனிதா சுந்தரம்",
    location: "Chennai",
    rating: 5,
    review: "I have been buying from Kamala Jewellers for over 10 years. Their gold rate is always transparent and the quality is unmatched. Truly a brand you can trust.",
    reviewTa: "கமலா ஜுவல்லர்ஸில் 10 ஆண்டுகளாக வாங்குகிறேன். நம்பகமான நகை கடை.",
    image: "A",
    years: "Customer since 2014",
  },
  {
    name: "Kavitha Murugan",
    nameTa: "கவிதா முருகன்",
    location: "Coimbatore",
    rating: 5,
    review: "The Temple jewellery collection is breathtaking. Each piece tells a story of Tamil heritage. My mother and I were both moved by the artistry on display.",
    reviewTa: "கோவில் நகை தொகுப்பு மிகவும் அற்புதமாக இருந்தது. தமிழ் கலையின் சிறப்பை காட்டுகிறது.",
    image: "K",
    years: "Customer since 2020",
  },
  {
    name: "Meenakshi Pillai",
    nameTa: "மீனாட்சி பிள்ளை",
    location: "Tirunelveli",
    rating: 5,
    review: "The Gold Savings Scheme was a game-changer for my family. Easy instalments and we got beautiful jewellery at the end. Highly recommend to every family!",
    reviewTa: "தங்க சேமிப்பு திட்டம் எங்கள் குடும்பத்திற்கு மிகவும் பயனுள்ளதாக இருந்தது.",
    image: "M",
    years: "Customer since 2019",
  },
];

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [animating, setAnimating] = useState(false);

  const go = (dir: 1 | -1) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setIdx((p) => (p + dir + testimonials.length) % testimonials.length);
      setAnimating(false);
    }, 350);
  };

  useEffect(() => {
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [idx]);

  const t = testimonials[idx];

  return (
    <section className="py-20 md:py-28" style={{ background: "var(--ivory)", position: "relative" }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(212,175,55,0.4), transparent)" }} />

      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <p style={{ color: "var(--gold-dark)", fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            What Our Customers Say
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: "var(--maroon)", marginBottom: "0.4rem" }}>
            Voices of Trust
          </h2>
          <p style={{ fontFamily: "'Noto Serif Tamil', serif", color: "var(--gold-dark)", fontSize: "1rem" }}>
            நம்பிக்கையின் குரல்கள்
          </p>
        </div>

        {/* Testimonial card */}
        <div
          className="relative"
          style={{
            background: "var(--card)",
            border: "1px solid rgba(212,175,55,0.2)",
            borderRadius: "4px",
            padding: "3rem",
            boxShadow: "0 20px 60px rgba(107,15,26,0.08)",
            opacity: animating ? 0 : 1,
            transform: animating ? "translateY(10px)" : "translateY(0)",
            transition: "opacity 0.35s, transform 0.35s",
          }}
        >
          {/* Top gold accent */}
          <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "120px", height: "2px", background: "linear-gradient(to right, transparent, var(--gold), transparent)" }} />

          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Avatar */}
            <div className="flex flex-col items-center gap-2 min-w-[80px]">
              <div
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--maroon), var(--maroon-light))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--gold-light)",
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.8rem",
                  fontWeight: 700,
                  border: "2px solid rgba(212,175,55,0.4)",
                  boxShadow: "0 4px 16px rgba(107,15,26,0.2)",
                }}
              >
                {t.image}
              </div>
              <div className="flex gap-0.5 mt-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={13} fill="var(--gold)" stroke="none" />
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">
              <Quote size={28} style={{ color: "var(--gold)", opacity: 0.3, marginBottom: "0.75rem" }} />
              <p style={{ fontFamily: "'Playfair Display', serif", color: "var(--charcoal)", fontSize: "1.05rem", lineHeight: 1.8, fontStyle: "italic", marginBottom: "1rem" }}>
                "{t.review}"
              </p>
              <p style={{ fontFamily: "'Noto Serif Tamil', serif", color: "var(--muted-foreground)", fontSize: "0.85rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                "{t.reviewTa}"
              </p>
              <div>
                <p style={{ fontFamily: "'Playfair Display', serif", color: "var(--maroon)", fontWeight: 700, fontSize: "1rem" }}>
                  {t.name}
                </p>
                <p style={{ fontFamily: "'Noto Sans Tamil', sans-serif", color: "var(--gold-dark)", fontSize: "0.72rem" }}>
                  {t.nameTa}
                </p>
                <p style={{ fontFamily: "'Lato', sans-serif", color: "var(--muted-foreground)", fontSize: "0.75rem", marginTop: "2px" }}>
                  {t.location} • {t.years}
                </p>
              </div>
            </div>
          </div>

          {/* Nav arrows */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setAnimating(true); setTimeout(() => { setIdx(i); setAnimating(false); }, 350); }}
                  style={{
                    width: i === idx ? "24px" : "8px",
                    height: "8px",
                    borderRadius: "4px",
                    background: i === idx ? "var(--gold)" : "rgba(107,15,26,0.2)",
                    border: "none",
                    transition: "all 0.3s",
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>
            <div className="flex gap-2">
              {([[-1, ChevronLeft], [1, ChevronRight]] as const).map(([dir, Icon], i) => (
                <button
                  key={i}
                  onClick={() => go(dir as 1 | -1)}
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    border: "1px solid rgba(107,15,26,0.2)",
                    background: "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    color: "var(--maroon)",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "var(--maroon)"; e.currentTarget.style.color = "var(--gold-light)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--maroon)"; }}
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
