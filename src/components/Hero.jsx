"use client";

import { useEffect, useRef } from "react";

export default function Hero({ onEnquireClick }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (el) {
      el.classList.add("visible");
    }
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "linear-gradient(135deg, #F0F7FF 0%, #E8F0FE 30%, #FFFFFF 70%, #F0F4FF 100%)",
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          right: "-10%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(26,115,232,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          left: "-5%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(26,115,232,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Grid pattern overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(26,115,232,0.04) 1px, transparent 0)`,
          backgroundSize: "40px 40px",
          pointerEvents: "none",
        }}
      />

      <div
        className="section-container"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "3rem",
          alignItems: "center",
          paddingTop: "6rem",
          paddingBottom: "4rem",
          width: "100%",
        }}
      >
        {/* Left Content */}
        <div className="hero-content" style={{ zIndex: 2 }}>
          {/* Badge */}
          <div
            className="animate-fade-in-up"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.4rem 1rem",
              background: "rgba(26,115,232,0.08)",
              borderRadius: "var(--radius-full)",
              marginBottom: "1.5rem",
              border: "1px solid rgba(26,115,232,0.15)",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#1A73E8",
                animation: "pulse-glow 2s ease-in-out infinite",
              }}
            />
            <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#1A73E8" }}>
              Enterprise Training Solutions
            </span>
          </div>

          <h1
            className="animate-fade-in-up"
            style={{
              fontSize: "clamp(2.25rem, 4vw, 3.5rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: "1.5rem",
              animationDelay: "0.1s",
            }}
          >
            Next-Gen{" "}
            <span className="gradient-text">Expertise</span>{" "}
            For Your Enterprise
          </h1>

          <p
            className="animate-fade-in-up"
            style={{
              fontSize: "1.125rem",
              color: "#475569",
              lineHeight: 1.7,
              marginBottom: "2rem",
              maxWidth: "520px",
              animationDelay: "0.2s",
            }}
          >
            Empower your teams with industry-leading training programs designed
            to drive innovation, productivity, and business growth.
          </p>

          {/* Feature Pills */}
          <div
            className="animate-fade-in-up"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              marginBottom: "2.5rem",
              animationDelay: "0.3s",
            }}
          >
            {[
              { icon: "✦", text: "Tailored Solutions" },
              { icon: "📊", text: "Industry Insights" },
              { icon: "🎯", text: "Expert Guidance" },
            ].map((pill) => (
              <div
                key={pill.text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.5rem 1rem",
                  background: "white",
                  borderRadius: "var(--radius-full)",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  border: "1px solid #E2E8F0",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: "#334155",
                }}
              >
                <span>{pill.icon}</span>
                {pill.text}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div
            className="animate-fade-in-up"
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              animationDelay: "0.4s",
            }}
          >
            <button className="btn-primary" onClick={onEnquireClick}>
              Enquire Now
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8H13M13 8L9 4M13 8L9 12"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <a href="#programs" className="btn-outline">
              Explore Programs
            </a>
          </div>
        </div>

        {/* Right Visual */}
        <div
          className="hero-visual animate-fade-in-right"
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            animationDelay: "0.3s",
          }}
        >
          {/* Main visual card */}
          <div
            style={{
              width: "100%",
              maxWidth: "480px",
              aspectRatio: "1",
              borderRadius: "var(--radius-xl)",
              background: "linear-gradient(135deg, #1A73E8, #4A90E2, #7BAAF7)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "3rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Pattern overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)`,
                backgroundSize: "30px 30px",
              }}
            />
            
            <div style={{ position: "relative", textAlign: "center" }}>
              <div
                style={{
                  fontSize: "4rem",
                  marginBottom: "1rem",
                }}
              >
                🚀
              </div>
              <h3
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: "white",
                  marginBottom: "0.5rem",
                }}
              >
                Transform Your Workforce
              </h3>
              <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.95rem" }}>
                AI · Data Science · Product · Leadership
              </p>
            </div>

            {/* Floating stat cards */}
            <div
              className="animate-float"
              style={{
                position: "absolute",
                top: "15%",
                right: "-10px",
                background: "white",
                borderRadius: "var(--radius-md)",
                padding: "0.75rem 1.25rem",
                boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                zIndex: 2,
              }}
            >
              <div style={{ fontSize: "1.25rem", fontWeight: 700, color: "#1A73E8" }}>
                10K+
              </div>
              <div style={{ fontSize: "0.7rem", color: "#475569" }}>
                Professionals
              </div>
            </div>

            <div
              className="animate-float"
              style={{
                position: "absolute",
                bottom: "20%",
                left: "-10px",
                background: "white",
                borderRadius: "var(--radius-md)",
                padding: "0.75rem 1.25rem",
                boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                zIndex: 2,
                animationDelay: "1.5s",
              }}
            >
              <div style={{ fontSize: "1.25rem", fontWeight: 700, color: "#059669" }}>
                200+
              </div>
              <div style={{ fontSize: "0.7rem", color: "#475569" }}>
                Training Sessions
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive styles */}
      <style jsx>{`
        @media (max-width: 768px) {
          .section-container {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-visual {
            display: none !important;
          }
          .hero-content > div {
            justify-content: center !important;
          }
        }
      `}</style>
    </section>
  );
}
