"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Track Record", href: "#stats" },
  { label: "Partners", href: "#partners" },
  { label: "Accredian Edge", href: "#edge" },
  { label: "Programs", href: "#programs" },
  { label: "CAT Framework", href: "#cat" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Navbar({ onEnquireClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      id="navbar"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: isScrolled ? "0.6rem 0" : "1rem 0",
        background: isScrolled ? "rgba(255,255,255,0.95)" : "transparent",
        backdropFilter: isScrolled ? "blur(12px)" : "none",
        boxShadow: isScrolled ? "0 2px 20px rgba(0,0,0,0.06)" : "none",
        transition: "all 0.3s ease",
        borderBottom: isScrolled ? "1px solid rgba(226,232,240,0.6)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            textDecoration: "none",
            fontWeight: 800,
            fontSize: "1.5rem",
            color: isScrolled ? "#1A73E8" : "#1A73E8",
          }}
        >
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="8" fill="#1A73E8" />
            <path
              d="M10 24L18 10L26 24H10Z"
              fill="white"
              stroke="white"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="18" cy="20" r="3" fill="#1A73E8" />
          </svg>
          <span>
            accredian
            <span style={{ color: "#475569", fontWeight: 400, fontSize: "0.85rem", marginLeft: 4 }}>
              enterprise
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.25rem",
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              style={{
                padding: "0.5rem 0.85rem",
                fontSize: "0.875rem",
                fontWeight: 500,
                color: isScrolled ? "#475569" : "#334155",
                textDecoration: "none",
                borderRadius: "var(--radius-full)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.color = "#1A73E8";
                e.target.style.background = "#EBF5FF";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = isScrolled ? "#475569" : "#334155";
                e.target.style.background = "transparent";
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            className="btn-primary"
            onClick={onEnquireClick}
            style={{ marginLeft: "0.75rem", padding: "0.6rem 1.5rem", fontSize: "0.875rem" }}
          >
            Enquire Now
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "0.5rem",
            zIndex: 1001,
          }}
          aria-label="Toggle menu"
        >
          <div
            style={{
              width: 24,
              height: 2,
              background: "#0F172A",
              transition: "all 0.3s",
              transform: isMobileMenuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
              borderRadius: 2,
            }}
          />
          <div
            style={{
              width: 24,
              height: 2,
              background: "#0F172A",
              margin: "5px 0",
              transition: "all 0.3s",
              opacity: isMobileMenuOpen ? 0 : 1,
              borderRadius: 2,
            }}
          />
          <div
            style={{
              width: 24,
              height: 2,
              background: "#0F172A",
              transition: "all 0.3s",
              transform: isMobileMenuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
              borderRadius: 2,
            }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className="mobile-nav-overlay"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(255,255,255,0.98)",
          backdropFilter: "blur(20px)",
          display: isMobileMenuOpen ? "flex" : "none",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem",
          zIndex: 999,
        }}
      >
        {navLinks.map((link, idx) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            style={{
              padding: "1rem 2rem",
              fontSize: "1.125rem",
              fontWeight: 600,
              color: "#0F172A",
              textDecoration: "none",
              borderRadius: "var(--radius-md)",
              transition: "all 0.2s ease",
              animation: isMobileMenuOpen ? `slideDown 0.3s ease ${idx * 0.05}s forwards` : "none",
            }}
          >
            {link.label}
          </a>
        ))}
        <button
          className="btn-primary"
          onClick={() => {
            setIsMobileMenuOpen(false);
            onEnquireClick?.();
          }}
          style={{ marginTop: "1rem" }}
        >
          Enquire Now
        </button>
      </div>

      <style jsx>{`
        @media (max-width: 1023px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </nav>
  );
}
