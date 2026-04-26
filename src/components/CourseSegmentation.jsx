"use client";

import { useEffect, useRef, useState } from "react";

const segments = [
  {
    icon: "📋",
    title: "Program Specific",
    description: "Choose from pre-designed programs tailored for specific roles and skill sets.",
    items: ["Data Analytics Bootcamp", "AI/ML Intensive", "Product Management Pro"],
    color: "#1A73E8",
  },
  {
    icon: "🏭",
    title: "Industry Specific",
    description: "Training designed for the unique challenges of your industry vertical.",
    items: ["Healthcare Analytics", "BFSI Digital", "Manufacturing 4.0"],
    color: "#7C3AED",
  },
  {
    icon: "📚",
    title: "Topic Specific",
    description: "Deep-dive workshops focused on a single high-impact topic or technology.",
    items: ["Generative AI", "Cloud Architecture", "Data Governance"],
    color: "#059669",
  },
  {
    icon: "📊",
    title: "Level Specific",
    description: "Programs calibrated for different experience levels within your organization.",
    items: ["Beginner Foundations", "Mid-Level Mastery", "Executive Overview"],
    color: "#D97706",
  },
];

export default function CourseSegmentation() {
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
            Flexible Learning Paths
          </p>
          <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800 }}>
            Course <span className="gradient-text">Segmentation</span>
          </h2>
          <p style={{ color: "var(--text-muted)", marginTop: "0.75rem", maxWidth: 600, margin: "0.75rem auto 0" }}>
            Multiple ways to structure training that fits your organization
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {segments.map((seg, index) => (
            <div
              key={seg.title}
              className="card"
              style={{
                position: "relative",
                overflow: "hidden",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(25px)",
                transition: `all 0.6s ease ${index * 0.1}s`,
              }}
            >
              {/* Left color bar */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: 4,
                  height: "100%",
                  background: seg.color,
                  borderRadius: "4px 0 0 4px",
                }}
              />

              <div style={{ paddingLeft: "0.75rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                  <span style={{ fontSize: "1.5rem" }}>{seg.icon}</span>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-dark)" }}>
                    {seg.title}
                  </h3>
                </div>

                <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", lineHeight: 1.6, marginBottom: "1rem" }}>
                  {seg.description}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  {seg.items.map((item) => (
                    <div
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontSize: "0.8rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      <div
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: seg.color,
                          opacity: 0.5,
                        }}
                      />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
