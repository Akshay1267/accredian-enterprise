"use client";

import { useEffect, useRef, useState } from "react";

const phases = [
  {
    letter: "C",
    title: "Concept",
    subtitle: "Build the Foundation",
    description: "Understanding core theoretical concepts, frameworks, and mental models that form the backbone of each domain.",
    items: ["Core Theory", "Key Frameworks", "Industry Context"],
    color: "#1A73E8",
    gradient: "linear-gradient(135deg, #1A73E8, #4A90E2)",
  },
  {
    letter: "A",
    title: "Application",
    subtitle: "Apply to Real Scenarios",
    description: "Hands-on case studies, business simulations, and real-world projects that bridge theory and practice.",
    items: ["Case Studies", "Live Projects", "Business Simulations"],
    color: "#059669",
    gradient: "linear-gradient(135deg, #059669, #34D399)",
  },
  {
    letter: "T",
    title: "Tools",
    subtitle: "Master the Tools",
    description: "Proficiency in industry-standard tools, platforms, and technologies used by top enterprises.",
    items: ["Python / R / SQL", "Cloud Platforms", "BI & Analytics Tools"],
    color: "#D97706",
    gradient: "linear-gradient(135deg, #D97706, #FBBF24)",
  },
];

export default function CATFramework() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="cat"
      ref={sectionRef}
      style={{
        padding: "5rem 0",
        background: "var(--bg-white)",
      }}
    >
      <div className="section-container">
        <div
          style={{
            textAlign: "center",
            marginBottom: "3.5rem",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease",
          }}
        >
          <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>
            Our Methodology
          </p>
          <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800 }}>
            The <span className="gradient-text">CAT</span> Framework
          </h2>
          <p style={{ color: "var(--text-muted)", marginTop: "0.75rem", maxWidth: 650, margin: "0.75rem auto 0" }}>
            Our proprietary learning methodology ensures knowledge retention and real-world application
          </p>
        </div>

        {/* CAT Visual Flow */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
            position: "relative",
          }}
        >
          {phases.map((phase, index) => (
            <div
              key={phase.letter}
              style={{
                position: "relative",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.7s ease ${index * 0.2}s`,
              }}
            >
              {/* Arrow connector (hidden on last item) */}
              {index < phases.length - 1 && (
                <div
                  className="cat-arrow"
                  style={{
                    position: "absolute",
                    top: "50%",
                    right: "-1.25rem",
                    transform: "translateY(-50%)",
                    color: "#CBD5E1",
                    fontSize: "1.5rem",
                    zIndex: 2,
                  }}
                >
                  →
                </div>
              )}

              <div
                className="card"
                style={{
                  textAlign: "center",
                  padding: "2.5rem 2rem",
                  borderTop: `4px solid ${phase.color}`,
                }}
              >
                {/* Large Letter */}
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: phase.gradient,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1.25rem",
                    fontSize: "2rem",
                    fontWeight: 800,
                    color: "white",
                    boxShadow: `0 8px 25px ${phase.color}30`,
                  }}
                >
                  {phase.letter}
                </div>

                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--text-dark)", marginBottom: "0.25rem" }}>
                  {phase.title}
                </h3>
                <p style={{ fontSize: "0.8rem", fontWeight: 600, color: phase.color, marginBottom: "1rem" }}>
                  {phase.subtitle}
                </p>
                <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", lineHeight: 1.6, marginBottom: "1.25rem" }}>
                  {phase.description}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {phase.items.map((item) => (
                    <div
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.5rem",
                        fontSize: "0.85rem",
                        color: "var(--text-body)",
                        fontWeight: 500,
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M5 7L6.5 8.5L9 5.5" stroke={phase.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="7" cy="7" r="6" stroke={phase.color} strokeWidth="1.5" opacity="0.3" />
                      </svg>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 960px) {
          .cat-arrow {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
