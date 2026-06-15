import { useState } from "react";
import { MapPin, Phone, Clock, ChevronRight } from "lucide-react";

const locations = [
  {
    city: "Madurai",
    cityTa: "மதுரை",
    address: "12, Masi Street, Near Meenakshi Temple, Madurai – 625 001",
    phone: "+91 98765 43210",
    hours: "9:00 AM – 9:00 PM",
    tag: "Flagship Store",
    color: "var(--gold)",
  },
  {
    city: "Chennai",
    cityTa: "சென்னை",
    address: "47, Usman Road, T. Nagar, Chennai – 600 017",
    phone: "+91 98765 43211",
    hours: "9:30 AM – 9:30 PM",
    tag: "Main Branch",
    color: "var(--maroon-light)",
  },
  {
    city: "Coimbatore",
    cityTa: "கோயம்புத்தூர்",
    address: "23, DB Road, R.S. Puram, Coimbatore – 641 002",
    phone: "+91 98765 43212",
    hours: "9:00 AM – 8:30 PM",
    tag: "Branch",
    color: "var(--gold-dark)",
  },
  {
    city: "Tirunelveli",
    cityTa: "திருநெல்வேலி",
    address: "8, Junction Road, Tirunelveli – 627 001",
    phone: "+91 98765 43213",
    hours: "9:00 AM – 8:00 PM",
    tag: "Branch",
    color: "var(--gold)",
  },
];

export function Locations() {
  const [active, setActive] = useState(0);

  return (
    <section id="locations" className="py-20 md:py-28" style={{ background: "var(--warm-cream)", position: "relative" }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(212,175,55,0.4), transparent)" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <p style={{ color: "var(--gold-dark)", fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            Visit Us
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: "var(--maroon)", marginBottom: "0.4rem" }}>
            Our Showrooms Across Tamil Nadu
          </h2>
          <p style={{ fontFamily: "'Noto Serif Tamil', serif", color: "var(--gold-dark)", fontSize: "1rem" }}>
            தமிழ்நாடு முழுவதும் எங்கள் நகை அரங்குகள்
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Map placeholder */}
          <div
            className="relative overflow-hidden"
            style={{
              borderRadius: "4px",
              minHeight: "400px",
              background: "linear-gradient(135deg, #f5e8c8, #e8d4a0)",
              border: "1px solid rgba(212,175,55,0.3)",
              boxShadow: "0 12px 40px rgba(107,15,26,0.1)",
            }}
          >
            {/* Simplified TN map SVG representation */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 220 300" className="w-full h-full max-w-xs" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Tamil Nadu silhouette (simplified) */}
                <path
                  d="M80 20 L130 15 L150 40 L160 70 L155 110 L165 140 L160 170 L145 200 L130 230 L110 260 L95 280 L80 260 L70 230 L60 200 L50 170 L45 140 L50 110 L55 80 L60 50 Z"
                  fill="rgba(212,175,55,0.25)"
                  stroke="rgba(212,175,55,0.5)"
                  strokeWidth="2"
                />

                {/* City dots */}
                {[
                  { x: 100, y: 155, city: "Madurai", active: active === 0 },
                  { x: 110, y: 80, city: "Chennai", active: active === 1 },
                  { x: 72, y: 120, city: "Coimbatore", active: active === 2 },
                  { x: 92, y: 220, city: "Tirunelveli", active: active === 3 },
                ].map((dot, i) => (
                  <g key={i} onClick={() => setActive(i)} style={{ cursor: "pointer" }}>
                    {dot.active && (
                      <circle cx={dot.x} cy={dot.y} r="16" fill="rgba(107,15,26,0.15)" />
                    )}
                    <circle
                      cx={dot.x}
                      cy={dot.y}
                      r={dot.active ? 7 : 5}
                      fill={dot.active ? "var(--maroon)" : "var(--gold-dark)"}
                      stroke="white"
                      strokeWidth="1.5"
                    />
                    <text
                      x={dot.x + 10}
                      y={dot.y + 4}
                      fill="var(--charcoal)"
                      fontSize="9"
                      fontFamily="'Lato', sans-serif"
                      fontWeight={dot.active ? "700" : "400"}
                    >
                      {dot.city}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Map label */}
            <div
              className="absolute bottom-4 left-4 right-4 text-center py-2 px-4"
              style={{
                background: "rgba(255,248,240,0.85)",
                borderRadius: "3px",
                backdropFilter: "blur(8px)",
              }}
            >
              <p style={{ fontFamily: "'Lato', sans-serif", color: "var(--muted-foreground)", fontSize: "0.72rem" }}>
                Click a location on the map to see details
              </p>
            </div>
          </div>

          {/* Location cards */}
          <div className="flex flex-col gap-4">
            {locations.map((loc, i) => (
              <div
                key={i}
                onClick={() => setActive(i)}
                className="p-5 cursor-pointer transition-all duration-300"
                style={{
                  background: active === i ? "var(--card)" : "transparent",
                  border: active === i ? `1px solid ${loc.color}` : "1px solid rgba(212,175,55,0.2)",
                  borderRadius: "4px",
                  boxShadow: active === i ? "0 8px 30px rgba(107,15,26,0.12)" : "none",
                  transform: active === i ? "translateX(4px)" : "translateX(0)",
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span style={{ fontFamily: "'Playfair Display', serif", color: "var(--maroon)", fontSize: "1.1rem", fontWeight: 700 }}>
                        {loc.city}
                      </span>
                      <span style={{ fontFamily: "'Noto Sans Tamil', sans-serif", color: "var(--gold-dark)", fontSize: "0.72rem" }}>
                        {loc.cityTa}
                      </span>
                      <span
                        style={{
                          background: loc.color,
                          color: "var(--charcoal)",
                          fontFamily: "'Lato', sans-serif",
                          fontSize: "0.58rem",
                          fontWeight: 800,
                          letterSpacing: "0.1em",
                          padding: "1px 6px",
                          borderRadius: "2px",
                          textTransform: "uppercase",
                        }}
                      >
                        {loc.tag}
                      </span>
                    </div>

                    {active === i && (
                      <div className="mt-3 flex flex-col gap-2">
                        <div className="flex items-start gap-2">
                          <MapPin size={13} style={{ color: "var(--muted-foreground)", marginTop: "2px", flexShrink: 0 }} />
                          <p style={{ fontFamily: "'Lato', sans-serif", color: "var(--muted-foreground)", fontSize: "0.82rem", lineHeight: 1.6 }}>
                            {loc.address}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone size={13} style={{ color: "var(--muted-foreground)" }} />
                          <p style={{ fontFamily: "'Lato', sans-serif", color: "var(--charcoal)", fontSize: "0.82rem" }}>{loc.phone}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={13} style={{ color: "var(--muted-foreground)" }} />
                          <p style={{ fontFamily: "'Lato', sans-serif", color: "var(--muted-foreground)", fontSize: "0.82rem" }}>{loc.hours}</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <ChevronRight
                    size={18}
                    style={{
                      color: "var(--gold-dark)",
                      transform: active === i ? "rotate(90deg)" : "rotate(0)",
                      transition: "transform 0.3s",
                      flexShrink: 0,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
