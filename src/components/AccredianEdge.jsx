"use client";

import { useEffect, useRef, useState } from "react";

const features = [
  {
    icon: "🎯",
    title: "Tailored Solutions",
    description: "Customized programs designed to meet your organization's unique training needs and goals.",
  },
  {
    icon: "🤖",
    title: "Advanced Technology",
    description: "Leverage cutting-edge AI and data science tools in hands-on, real-world projects.",
  },
  {
    icon: "🏆",
    title: "Industry-Ready Skills",
    description: "Programs built with input from industry leaders to ensure practical, applicable skills.",
  },
  {
    icon: "📈",
    title: "Measurable Outcomes",
    description: "Track employee progress with detailed analytics and performance dashboards.",
  },
  {
    icon: "👨‍🏫",
    title: "Expert Faculty",
    description: "Learn from IIT/IIM alumni and top practitioners with 15+ years of industry experience.",
  },
  {
    icon: "🔄",
    title: "Flexible Delivery",
    description: "Choose from online, offline, or hybrid training modes to suit your team's schedule.",
  },
];

export default function AccredianEdge() {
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
      id="edge"
      ref={sectionRef}
      style={{
        padding: "5rem 0",
        background: "linear-gradient(180deg, var(--bg-blue-subtle) 0%, var(--bg-light) 100%)",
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
            Why Choose Us
          </p>
          <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800 }}>
            The Accredian <span className="gradient-text">Edge</span>
          </h2>
          <p style={{ color: "var(--text-muted)", marginTop: "0.75rem", maxWidth: 600, margin: "0.75rem auto 0" }}>
            What sets us apart from traditional corporate training providers
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="card spotlight-card"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
                e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
              }}
              style={{
                display: "flex",
                gap: "1.25rem",
                alignItems: "flex-start",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(25px)",
                transition: `all 0.6s ease ${index * 0.1}s`,
              }}
            >
              <div className="spotlight-content" style={{ display: "flex", gap: "1.25rem", width: "100%" }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    minWidth: 56,
                    borderRadius: "var(--radius-md)",
                    background: "linear-gradient(135deg, var(--bg-blue-card), var(--bg-blue-card))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.5rem",
                  }}
                >
                  {feature.icon}
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: "var(--text-dark)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
