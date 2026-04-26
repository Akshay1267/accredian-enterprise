"use client";

import { useEffect, useRef, useState } from "react";

const categories = [
  {
    icon: "💻",
    title: "Tech & Data",
    programs: ["Data Science", "Machine Learning", "Cloud Computing", "Cyber Security"],
    color: "#1A73E8",
    bgGradient: "linear-gradient(135deg, var(--bg-blue-card), var(--bg-blue-card))",
  },
  {
    icon: "⚙️",
    title: "Operations",
    programs: ["Supply Chain", "Six Sigma", "Process Optimization", "Quality Management"],
    color: "#059669",
    bgGradient: "linear-gradient(135deg, var(--cat-ops-bg), var(--cat-ops-bg2))",
  },
  {
    icon: "📱",
    title: "Digital",
    programs: ["Digital Marketing", "Growth Hacking", "SEO/SEM", "Content Strategy"],
    color: "#7C3AED",
    bgGradient: "linear-gradient(135deg, var(--cat-digi-bg), var(--cat-digi-bg2))",
  },
  {
    icon: "🏦",
    title: "Fintech",
    programs: ["Blockchain", "Digital Payments", "Risk Analytics", "RegTech"],
    color: "#D97706",
    bgGradient: "linear-gradient(135deg, var(--cat-fin-bg), var(--cat-fin-bg2))",
  },
];

export default function ProgramCategories() {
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
      id="programs"
      ref={sectionRef}
      style={{
        padding: "5rem 0",
        background: "var(--bg-light)",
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
          <p
            style={{
              fontSize: "0.875rem",
              fontWeight: 600,
              color: "var(--primary)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: "0.5rem",
            }}
          >
            Our Programs
          </p>
          <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800 }}>
            Program <span className="gradient-text">Categories</span>
          </h2>
          <p style={{ color: "var(--text-muted)", marginTop: "0.75rem", maxWidth: 600, margin: "0.75rem auto 0" }}>
            Comprehensive training across key business domains
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {categories.map((cat, index) => (
            <div
              key={cat.title}
              className="card"
              style={{
                padding: 0,
                overflow: "hidden",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(25px)",
                transition: `all 0.6s ease ${index * 0.1}s`,
              }}
            >
              {/* Header */}
              <div
                style={{
                  background: cat.bgGradient,
                  padding: "1.75rem 1.5rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "var(--radius-md)",
                    background: "var(--bg-white)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.5rem",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  }}
                >
                  {cat.icon}
                </div>
                <h3
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: 700,
                    color: cat.color,
                  }}
                >
                  {cat.title}
                </h3>
              </div>

              {/* Programs list */}
              <div style={{ padding: "1.25rem 1.5rem" }}>
                {cat.programs.map((program) => (
                  <div
                    key={program}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "0.6rem 0",
                      borderBottom: "1px solid var(--border-light)",
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M6 8L7.5 9.5L10 6.5"
                        stroke={cat.color}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="8"
                        cy="8"
                        r="7"
                        stroke={cat.color}
                        strokeWidth="1.5"
                        opacity="0.3"
                      />
                    </svg>
                    <span style={{ fontSize: "0.9rem", color: "var(--text-body)", fontWeight: 500 }}>
                      {program}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
