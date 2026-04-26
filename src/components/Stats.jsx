"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  {
    value: 10000,
    suffix: "+",
    label: "Professionals Transitioned",
    icon: "👥",
    color: "#1A73E8",
    bgColor: "var(--bg-blue-card)",
  },
  {
    value: 200,
    suffix: "+",
    label: "Corporate Training Sessions",
    icon: "🏢",
    color: "#059669",
    bgColor: "var(--stat-green-bg)",
  },
  {
    value: 5000,
    suffix: "+",
    label: "Active Learners",
    icon: "📚",
    color: "#D97706",
    bgColor: "var(--stat-amber-bg)",
  },
];

function useCountUp(target, duration = 2000, shouldStart = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    let startTime;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [target, duration, shouldStart]);

  return count;
}

function StatCard({ stat, index, isVisible }) {
  const count = useCountUp(stat.value, 2000, isVisible);

  return (
    <div
      className="card"
      style={{
        textAlign: "center",
        padding: "2.5rem 2rem",
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s ease ${index * 0.15}s`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          top: -20,
          right: -20,
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: stat.bgColor,
          opacity: 0.5,
        }}
      />

      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: "var(--radius-lg)",
          background: stat.bgColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 1.25rem",
          fontSize: "1.75rem",
        }}
      >
        {stat.icon}
      </div>

      <div
        style={{
          fontSize: "2.75rem",
          fontWeight: 800,
          color: stat.color,
          lineHeight: 1,
          marginBottom: "0.5rem",
        }}
      >
        {count.toLocaleString()}
        {stat.suffix}
      </div>

      <p
        style={{
          fontSize: "0.95rem",
          color: "var(--text-muted)",
          fontWeight: 500,
        }}
      >
        {stat.label}
      </p>
    </div>
  );
}

export default function Stats() {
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
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats"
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
            Our Track Record
          </p>
          <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800 }}>
            Proven Impact, <span className="gradient-text">Real Results</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              stat={stat}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
