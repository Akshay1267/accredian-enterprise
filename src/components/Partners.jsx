"use client";

import { useEffect, useRef, useState } from "react";

const partners = [
  { name: "Reliance", color: "#0F3C8D", logo: "https://logo.clearbit.com/ril.com" },
  { name: "HCL Tech", color: "#006BB6", logo: "https://logo.clearbit.com/hcltech.com" },
  { name: "IBM", color: "#054ADA", logo: "https://logo.clearbit.com/ibm.com" },
  { name: "CRIF", color: "#E31937", logo: "https://logo.clearbit.com/crif.com" },
  { name: "ADP", color: "#D0271D", logo: "https://logo.clearbit.com/adp.com" },
  { name: "Bayer", color: "#10857F", logo: "https://logo.clearbit.com/bayer.com" },
  { name: "Infosys", color: "#007CC3", logo: "https://logo.clearbit.com/infosys.com" },
  { name: "Wipro", color: "#341C53", logo: "https://logo.clearbit.com/wipro.com" },
];

function PartnerLogo({ partner, index, isVisible }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem 2rem",
        background: "var(--bg-white)",
        borderRadius: "var(--radius-md)",
        border: "1px solid var(--border-light)",
        transition: "all 0.3s ease",
        cursor: "pointer",
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.95)",
        transitionDelay: `${index * 0.08}s`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "var(--shadow-md)";
        e.currentTarget.style.borderColor = partner.color;
        e.currentTarget.style.transform = "translateY(-4px) scale(1.02)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = "var(--border-light)";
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
        {/* Company Logo */}
        {!imgError ? (
          <img
            src={partner.logo}
            alt={`${partner.name} logo`}
            width={36}
            height={36}
            style={{
              width: 36,
              height: 36,
              borderRadius: "var(--radius-sm)",
              objectFit: "contain",
            }}
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            style={{
              width: 36,
              height: 36,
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
        )}
        <span
          style={{
            fontWeight: 600,
            fontSize: "1rem",
            color: "var(--text-body)",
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
        background: "var(--bg-white)",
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
              color: "var(--primary)",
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
              color: "var(--text-muted)",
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
