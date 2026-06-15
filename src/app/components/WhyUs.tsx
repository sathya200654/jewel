const features = [
  {
    icon: "🏅",
    en: "BIS Hallmarked Jewellery",
    ta: "BIS சான்றளிக்கப்பட்ட நகைகள்",
    desc: "Every piece certified for purity and authenticity by the Bureau of Indian Standards.",
  },
  {
    icon: "🕌",
    en: "Trusted Since 1985",
    ta: "1985 முதல் நம்பிக்கையின் பெயர்",
    desc: "Four decades of serving Tamil families with honesty, craft, and unmatched quality.",
  },
  {
    icon: "💰",
    en: "Easy Gold Savings Scheme",
    ta: "தங்க சேமிப்பு திட்டங்கள்",
    desc: "Flexible monthly instalment plans to help you invest in gold without financial strain.",
  },
  {
    icon: "🛡️",
    en: "Lifetime Service Support",
    ta: "ஆயுள் முழுவதும் சேவை",
    desc: "Free cleaning, polishing, and maintenance for all jewellery purchased at Kamala.",
  },
  {
    icon: "🔄",
    en: "Easy Exchange Policy",
    ta: "மாற்று திட்டம்",
    desc: "Exchange your old gold for new designs at the best prevailing market value.",
  },
  {
    icon: "🎁",
    en: "Festive Collections",
    ta: "திருவிழா சிறப்பு",
    desc: "Exclusive designs launched for Akshaya Tritiya, Diwali, Pongal, and wedding season.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="py-20 md:py-28 relative" style={{ background: "var(--warm-cream)" }}>
      {/* Subtle temple motif pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, var(--gold) 0px, var(--gold) 1px, transparent 1px, transparent 20px), repeating-linear-gradient(-45deg, var(--gold) 0px, var(--gold) 1px, transparent 1px, transparent 20px)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p style={{ color: "var(--gold-dark)", fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            Our Promise
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: "var(--maroon)", marginBottom: "0.5rem" }}>
            Why Choose Kamala?
          </h2>
          <p style={{ fontFamily: "'Noto Serif Tamil', serif", color: "var(--gold-dark)", fontSize: "1rem" }}>
            ஏன் கமலா ஜுவல்லர்ஸ்?
          </p>
          <div className="flex items-center justify-center gap-4 mt-5">
            <div style={{ height: "1px", width: "60px", background: "linear-gradient(to right, transparent, var(--gold))" }} />
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="3" fill="var(--gold)" />
              <circle cx="8" cy="8" r="7" stroke="var(--gold)" strokeWidth="1" fill="none" opacity="0.4" />
            </svg>
            <div style={{ height: "1px", width: "60px", background: "linear-gradient(to left, transparent, var(--gold))" }} />
          </div>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="group p-8 transition-all duration-300"
              style={{
                background: "var(--card)",
                border: "1px solid rgba(212,175,55,0.15)",
                borderRadius: "4px",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "rgba(212,175,55,0.5)";
                el.style.boxShadow = "0 12px 40px rgba(107,15,26,0.1)";
                el.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "rgba(212,175,55,0.15)";
                el.style.boxShadow = "none";
                el.style.transform = "translateY(0)";
              }}
            >
              {/* Icon */}
              <div
                className="mb-5 flex items-center justify-center"
                style={{
                  width: "60px",
                  height: "60px",
                  background: "linear-gradient(135deg, rgba(212,175,55,0.15), rgba(107,15,26,0.08))",
                  borderRadius: "50%",
                  fontSize: "1.6rem",
                  border: "1px solid rgba(212,175,55,0.25)",
                }}
              >
                {f.icon}
              </div>

              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "var(--maroon)",
                  fontSize: "1.15rem",
                  marginBottom: "0.25rem",
                }}
              >
                {f.en}
              </h3>
              <p
                style={{
                  fontFamily: "'Noto Sans Tamil', sans-serif",
                  color: "var(--gold-dark)",
                  fontSize: "0.72rem",
                  marginBottom: "0.75rem",
                }}
              >
                {f.ta}
              </p>
              <p
                style={{
                  fontFamily: "'Lato', sans-serif",
                  color: "var(--muted-foreground)",
                  fontSize: "0.88rem",
                  lineHeight: 1.7,
                }}
              >
                {f.desc}
              </p>

              {/* Bottom accent */}
              <div
                className="mt-5 transition-all duration-300"
                style={{
                  height: "2px",
                  background: "linear-gradient(to right, var(--gold), transparent)",
                  opacity: 0,
                  transform: "scaleX(0.3)",
                  transformOrigin: "left",
                }}
                ref={(el) => {
                  if (el) {
                    el.parentElement?.addEventListener("mouseenter", () => {
                      el.style.opacity = "1";
                      el.style.transform = "scaleX(1)";
                    });
                    el.parentElement?.addEventListener("mouseleave", () => {
                      el.style.opacity = "0";
                      el.style.transform = "scaleX(0.3)";
                    });
                  }
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
