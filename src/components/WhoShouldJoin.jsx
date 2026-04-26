"use client";

import { useEffect, useRef, useState } from "react";

const audiences = [
  {
    icon: "👨‍💻",
    title: "Tech Professionals",
    description: "Engineers, developers, and tech leads looking to upskill in AI, cloud, and modern architectures.",
    highlight: "65% of participants",
  },
  {
    icon: "📊",
    title: "Non-Tech Professionals",
    description: "Business analysts, marketers, and operations staff transitioning into data-driven roles.",
    highlight: "Growing demand",
  },
  {
    icon: "⭐",
    title: "Emerging Leaders",
    description: "Mid-level managers being groomed for senior roles through strategic and technical training.",
    highlight: "Leadership track",
  },
  {
    icon: "🎖️",
    title: "Senior Management",
    description: "C-suite executives and VPs seeking strategic insights into digital transformation and AI.",
    highlight: "Executive programs",
  },
];

export default function WhoShouldJoin() {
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
      ref={sectionRef}
      style={{
        padding: "5rem 0",
        background: "linear-gradient(180deg, var(--bg-light) 0%, var(--bg-blue-subtle) 100%)",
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
            For Every Role
          </p>
          <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800 }}>
            Who Should <span className="gradient-text">Join?</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {audiences.map((audience, index) => (
            <div
              key={audience.title}
              className="card"
              style={{
                textAlign: "center",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.6s ease ${index * 0.12}s`,
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--bg-blue-card), var(--bg-blue-card))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "2rem",
                  margin: "0 auto 1.25rem",
                }}
              >
                {audience.icon}
              </div>

              <h3
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "var(--text-dark)",
                  marginBottom: "0.75rem",
                }}
              >
                {audience.title}
              </h3>

              <p
                style={{
                  fontSize: "0.875rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.6,
                  marginBottom: "1rem",
                }}
              >
                {audience.description}
              </p>

              <span
                style={{
                  display: "inline-block",
                  padding: "0.3rem 0.75rem",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: "var(--primary)",
                  background: "var(--bg-blue-card)",
                  borderRadius: "var(--radius-full)",
                }}
              >
                {audience.highlight}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
