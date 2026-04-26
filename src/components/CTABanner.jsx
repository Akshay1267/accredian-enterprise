"use client";

export default function CTABanner({ onEnquireClick }) {
  return (
    <section
      style={{
        padding: "4rem 0",
        background: "linear-gradient(135deg, #1A73E8 0%, #0D47A1 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.06) 1px, transparent 0)`,
          backgroundSize: "32px 32px",
          pointerEvents: "none",
        }}
      />

      <div
        className="section-container"
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <h2
          style={{
            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
            fontWeight: 800,
            color: "white",
            marginBottom: "1rem",
          }}
        >
          Want to Learn More About Our Training Solutions?
        </h2>
        <p
          style={{
            fontSize: "1.05rem",
            color: "rgba(255,255,255,0.85)",
            marginBottom: "2rem",
            maxWidth: 550,
            margin: "0 auto 2rem",
          }}
        >
          Get a customized training proposal for your organization today.
        </p>
        <button
          onClick={onEnquireClick}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "1rem 2.5rem",
            background: "var(--bg-white)",
            color: "#1A73E8",
            fontWeight: 700,
            fontSize: "1rem",
            border: "none",
            borderRadius: "var(--radius-full)",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-3px) scale(1.02)";
            e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0) scale(1)";
            e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)";
          }}
        >
          Contact Us
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="#1A73E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}
