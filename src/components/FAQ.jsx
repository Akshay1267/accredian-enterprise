"use client";

import { useState, useRef, useEffect } from "react";

const faqs = [
  {
    question: "How is the enterprise program different from individual courses?",
    answer: "Our enterprise programs are heavily customized to your organization's specific tech stack, datasets, and business goals. We also include cohort tracking, dedicated mentorship, and alignment with your internal KPIs.",
  },
  {
    question: "Do you offer tailored curriculum for non-technical roles?",
    answer: "Absolutely. We have specialized tracks designed for leadership, operations, and marketing teams to understand and leverage data and AI without needing to write code.",
  },
  {
    question: "What is the typical duration of an enterprise training program?",
    answer: "Programs typically run from 4 to 16 weeks, depending on the depth of the topic and the availability of your team. Delivery can be structured as intensive bootcamps or spaced weekly modules.",
  },
  {
    question: "Can we track the progress of our employees?",
    answer: "Yes, you will have access to a dedicated enterprise dashboard that tracks attendance, assignment completion, project scores, and overall skill progression for every participant.",
  },
  {
    question: "Who are your instructors?",
    answer: "Our faculty consists of industry veterans and alumni from top-tier institutions (IITs/IIMs) with extensive practical experience at leading tech companies.",
  },
];

function FAQItem({ faq, isOpen, onClick }) {
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setHeight(contentRef.current?.scrollHeight || 0);
    } else {
      setHeight(0);
    }
  }, [isOpen]);

  return (
    <div
      style={{
        border: "1px solid var(--border-light)",
        borderRadius: "var(--radius-md)",
        marginBottom: "1rem",
        background: "var(--bg-white)",
        overflow: "hidden",
        boxShadow: isOpen ? "var(--shadow-sm)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <button
        onClick={onClick}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1.25rem 1.5rem",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          color: "var(--text-dark)",
          fontWeight: 600,
          fontSize: "1.05rem",
        }}
      >
        {faq.question}
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 24,
            height: 24,
            borderRadius: "50%",
            background: isOpen ? "var(--primary)" : "var(--bg-light)",
            color: isOpen ? "white" : "var(--text-dark)",
            transition: "all 0.3s ease",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          ↓
        </span>
      </button>
      
      <div
        style={{
          height,
          transition: "height 0.3s ease",
        }}
      >
        <div
          ref={contentRef}
          style={{
            padding: "0 1.5rem 1.25rem",
            color: "var(--text-body)",
            lineHeight: 1.6,
            fontSize: "0.95rem",
            opacity: isOpen ? 1 : 0,
            transition: "opacity 0.3s ease 0.1s",
          }}
        >
          {faq.answer}
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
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
      id="faq"
      ref={sectionRef}
      style={{
        padding: "5rem 0",
        background: "var(--bg-light)",
      }}
    >
      <div className="section-container" style={{ maxWidth: 800 }}>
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
            Got Questions?
          </p>
          <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800, color: "var(--text-dark)" }}>
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </div>

        <div
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease 0.2s",
          }}
        >
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
