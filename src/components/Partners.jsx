"use client";

import { useEffect, useRef, useState } from "react";

const partners = [
  { name: "Reliance", color: "#0F3C8D" },
  { name: "HCL Tech", color: "#006BB6" },
  { name: "IBM", color: "#054ADA" },
  { name: "CRIF", color: "#E31937" },
  { name: "ADP", color: "#D0271D" },
  { name: "Bayer", color: "#10857F" },
  { name: "Infosys", color: "#007CC3" },
  { name: "Wipro", color: "#341C53" },
];

function PartnerLogo({ partner, index, isVisible }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem 2rem",
        background: "white",
        borderRadius: "var(--radius-md)",
        border: "1px solid #E2E8F0",
        transition: "all 0.3s ease",
        cursor: "pointer",
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.95)",
        transitionDelay: `${index * 0.08}s`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.08)";
        e.currentTarget.style.borderColor = partner.color;
        e.currentTarget.style.transform = "translateY(-4px) scale(1.02)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = "#E2E8F0";
        e.currentTarget.style.transform = "translateY(0) scale(1)";
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "var(--radius-sm)",
            background: `linear-gradient(135deg, ${partner.color}15, ${partner.color}25)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 800,
            fontSize: "1.1rem",
            color: partner.color,
          }}
        >
          {partner.name.charAt(0)}
        </div>
        <span
          style={{
            fontWeight: 600,
            fontSize: "1rem",
            color: "#334155",
          }}
        >
          {partner.name}
        </span>
      </div>
    </div>
  );
}

export default function Partners() {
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
      id="partners"
      ref={sectionRef}
      style={{
        padding: "5rem 0",
        background: "#FFFFFF",
      }}
    >
      <div className="section-container">
        <div
          style={{
            textAlign: "center",
            marginBottom: "3rem",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease",
          }}
        >
          <p
            style={{
              fontSize: "0.875rem",
              fontWeight: 600,
              color: "#1A73E8",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: "0.5rem",
            }}
          >
            Trusted By Industry Leaders
          </p>
          <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800 }}>
            Strategic <span className="gradient-text">Partnerships</span>
          </h2>
          <p
            style={{
              color: "#475569",
              marginTop: "0.75rem",
              maxWidth: 600,
              margin: "0.75rem auto 0",
            }}
          >
            We collaborate with top enterprises to deliver world-class training experiences
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
            maxWidth: 900,
            margin: "0 auto",
          }}
        >
          {partners.map((partner, index) => (
            <PartnerLogo
              key={partner.name}
              partner={partner}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
