"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "01",
    title: "Skill Gap Analysis",
    description: "We conduct a thorough assessment of your team's current skill levels and identify gaps aligned with your business objectives.",
    icon: "🔍",
    color: "#1A73E8",
  },
  {
    number: "02",
    title: "Customized Training Plan",
    description: "Based on the analysis, we design a tailored training roadmap with milestones, KPIs, and a flexible timeline.",
    icon: "📝",
    color: "#059669",
  },
  {
    number: "03",
    title: "Flexible Program Delivery",
    description: "Execute training through your preferred mode — live online, on-site workshops, or self-paced modules with mentorship.",
    icon: "🚀",
    color: "#7C3AED",
  },
];

export default function DeliveryProcess() {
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
          <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>
            How It Works
          </p>
          <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800 }}>
            Our Delivery <span className="gradient-text">Process</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
            position: "relative",
          }}
        >
          {steps.map((step, index) => (
            <div
              key={step.number}
              style={{
                position: "relative",
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.6s ease ${index * 0.2}s`,
              }}
            >
              <div
                className="card"
                style={{
                  textAlign: "center",
                  padding: "2.5rem 2rem",
                  position: "relative",
                  overflow: "visible",
                }}
              >
                {/* Step number top badge */}
                <div
                  style={{
                    position: "absolute",
                    top: "-18px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: step.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    color: "white",
                    boxShadow: `0 4px 12px ${step.color}40`,
                  }}
                >
                  {step.number}
                </div>

                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "var(--radius-lg)",
                    background: `${step.color}10`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.75rem",
                    margin: "0.5rem auto 1.25rem",
                  }}
                >
                  {step.icon}
                </div>

                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--text-dark)", marginBottom: "0.75rem" }}>
                  {step.title}
                </h3>

                <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.7 }}>
                  {step.description}
                </p>
              </div>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div
                  className="delivery-connector"
                  style={{
                    position: "absolute",
                    top: "50%",
                    right: "-1.25rem",
                    width: "2.5rem",
                    height: 2,
                    background: `linear-gradient(90deg, ${step.color}50, ${steps[index + 1].color}50)`,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 960px) {
          .delivery-connector {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
