"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const testimonials = [
  {
    quote: "Accredian's enterprise training transformed our data team. The hands-on approach and industry-relevant curriculum helped us reduce project delivery times by 40%.",
    name: "Rahul Sharma",
    role: "Head of Data Science",
    company: "Reliance Industries",
    rating: 5,
  },
  {
    quote: "The CAT framework ensured our team didn't just learn theory — they applied it immediately. We saw measurable ROI within the first quarter after the training.",
    name: "Priya Menon",
    role: "VP of Engineering",
    company: "HCL Technologies",
    rating: 5,
  },
  {
    quote: "Accredian delivered a customized Gen-AI program for our leadership team that was exactly what we needed. Highly recommend for enterprise upskilling.",
    name: "Amit Patel",
    role: "CTO",
    company: "CRIF Solutions",
    rating: 5,
  },
  {
    quote: "The flexibility of delivery modes and the quality of instructors made it easy to roll out training across our global offices. Exceptional experience.",
    name: "Sarah Chen",
    role: "L&D Director",
    company: "ADP India",
    rating: 5,
  },
  {
    quote: "What stood out was the skill gap analysis — they didn't give us an off-the-shelf program. Everything was tailored to our exact needs.",
    name: "Vikram Reddy",
    role: "SVP Operations",
    company: "Infosys BPM",
    rating: 5,
  },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef(null);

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

  const startAutoPlay = useCallback(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  }, []);

  useEffect(() => {
    if (isVisible) startAutoPlay();
    return () => clearInterval(intervalRef.current);
  }, [isVisible, startAutoPlay]);

  const goTo = (index) => {
    clearInterval(intervalRef.current);
    setActiveIndex(index);
    startAutoPlay();
  };

  const goNext = () => goTo((activeIndex + 1) % testimonials.length);
  const goPrev = () => goTo((activeIndex - 1 + testimonials.length) % testimonials.length);

  const current = testimonials[activeIndex];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      style={{
        padding: "5rem 0",
        background: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
        color: "white",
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
          <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "#60A5FA", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>
            Success Stories
          </p>
          <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800, color: "white" }}>
            What Our Partners Say
          </h2>
        </div>

        {/* Testimonial Card */}
        <div
          style={{
            maxWidth: 700,
            margin: "0 auto",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease 0.2s",
          }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.06)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "var(--radius-xl)",
              padding: "3rem 2.5rem",
              textAlign: "center",
              position: "relative",
              minHeight: 280,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            {/* Quote icon */}
            <div
              style={{
                fontSize: "3rem",
                lineHeight: 1,
                marginBottom: "1.25rem",
                opacity: 0.3,
              }}
            >
              ❝
            </div>

            <p
              key={activeIndex}
              style={{
                fontSize: "1.1rem",
                lineHeight: 1.8,
                color: "rgba(255,255,255,0.9)",
                marginBottom: "1.5rem",
                fontStyle: "italic",
                animation: "fadeInUp 0.5s ease forwards",
              }}
            >
              &ldquo;{current.quote}&rdquo;
            </p>

            {/* Stars */}
            <div style={{ marginBottom: "1rem" }}>
              {Array.from({ length: current.rating }).map((_, i) => (
                <span key={i} style={{ color: "#FBBF24", fontSize: "1.1rem", marginRight: 2 }}>
                  ★
                </span>
              ))}
            </div>

            <div>
              <p style={{ fontWeight: 700, fontSize: "1rem", color: "white" }}>
                {current.name}
              </p>
              <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)" }}>
                {current.role}, {current.company}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "1rem",
              marginTop: "2rem",
            }}
          >
            <button
              onClick={goPrev}
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.2)",
                background: "rgba(255,255,255,0.05)",
                color: "white",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1rem",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
              aria-label="Previous testimonial"
            >
              ←
            </button>

            <div style={{ display: "flex", gap: "0.5rem" }}>
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  style={{
                    width: index === activeIndex ? 24 : 8,
                    height: 8,
                    borderRadius: "var(--radius-full)",
                    border: "none",
                    background: index === activeIndex ? "#1A73E8" : "rgba(255,255,255,0.25)",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.2)",
                background: "rgba(255,255,255,0.05)",
                color: "white",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1rem",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
