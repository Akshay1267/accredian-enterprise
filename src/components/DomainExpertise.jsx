"use client";

import { useEffect, useRef, useState } from "react";

const domains = [
  {
    icon: "💡",
    title: "Product & Innovation Hub",
    description:
      "Master product management, design thinking, and innovation methodologies to build products that users love.",
    gradient: "linear-gradient(135deg, #667EEA, #764BA2)",
    tags: ["Product Strategy", "Design Thinking", "Agile"],
  },
  {
    icon: "🤖",
    title: "Gen-AI Mastery",
    description:
      "Explore generative AI, large language models, prompt engineering, and AI integration for enterprise applications.",
    gradient: "linear-gradient(135deg, #1A73E8, #4A90E2)",
    tags: ["LLMs", "Prompt Engineering", "AI Strategy"],
  },
  {
    icon: "🚀",
    title: "Leadership Elevation",
    description:
      "Develop strategic leadership capabilities, executive presence, and organizational transformation skills.",
    gradient: "linear-gradient(135deg, #F093FB, #F5576C)",
    tags: ["Executive Leadership", "Strategy", "Change Mgmt"],
  },
];

export default function DomainExpertise() {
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
      style={{
        padding: "5rem 0",
        background: "var(--bg-white)",
      }}
      ref={sectionRef}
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
            Domain Expertise
          </p>
          <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800 }}>
            Specialized Training <span className="gradient-text">Domains</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {domains.map((domain, index) => (
            <div
              key={domain.title}
              style={{
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                background: "var(--bg-white)",
                border: "1px solid var(--border-light)",
                transition: "all 0.4s ease",
                cursor: "pointer",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transitionDelay: `${index * 0.15}s`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = "var(--shadow-lg)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Gradient header */}
              <div
                style={{
                  height: 8,
                  background: domain.gradient,
                }}
              />

              <div style={{ padding: "2rem" }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "var(--radius-md)",
                    background: domain.gradient,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.5rem",
                    marginBottom: "1.25rem",
                    boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
                  }}
                >
                  {domain.icon}
                </div>

                <h3
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "var(--text-dark)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {domain.title}
                </h3>

                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.7,
                    marginBottom: "1.25rem",
                  }}
                >
                  {domain.description}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {domain.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: "0.3rem 0.75rem",
                        fontSize: "0.75rem",
                        fontWeight: 500,
                        color: "var(--primary)",
                        background: "var(--bg-blue-card)",
                        borderRadius: "var(--radius-full)",
                      }}
                    >
                      {tag}
                    </span>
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
