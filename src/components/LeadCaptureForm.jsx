"use client";

import { useState, useCallback } from "react";

function useFormValidation() {
  const [errors, setErrors] = useState({});

  const validate = useCallback((name, value) => {
    let error = "";
    switch (name) {
      case "name":
        if (value && value.length < 2) error = "Name must be at least 2 characters";
        break;
      case "email":
        if (value && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value))
          error = "Enter a valid email address";
        break;
      case "phone":
        if (value) {
          const clean = value.replace(/[\s\-()]/g, "");
          if (clean.length < 7 || !/^[+]?\d+$/.test(clean))
            error = "Enter a valid phone number";
        }
        break;
      default:
        break;
    }
    setErrors((prev) => ({ ...prev, [name]: error }));
    return !error;
  }, []);

  const clearErrors = useCallback(() => setErrors({}), []);

  return { errors, validate, clearErrors };
}

export default function LeadCaptureForm({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [touched, setTouched] = useState({});
  const { errors, validate, clearErrors } = useFormValidation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) validate(name, value);
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    validate(name, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    // Validate all fields
    const nameOk = validate("name", formData.name);
    const emailOk = validate("email", formData.email);
    const phoneOk = validate("phone", formData.phone);

    if (!nameOk || !emailOk || !phoneOk) {
      setStatus("idle");
      return;
    }

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setShowToast(true);
        setFormData({ name: "", email: "", company: "", phone: "", message: "" });
        setTouched({});
        clearErrors();
        onClose();
        setTimeout(() => {
          setStatus("idle");
          setShowToast(false);
        }, 4000);
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Failed to submit. Please try again.");
    }
  };

  if (!isOpen && !showToast) return null;

  const getInputStyle = (fieldName) => ({
    width: "100%",
    padding: "0.75rem 1rem",
    fontSize: "0.9rem",
    border: `1.5px solid ${
      errors[fieldName] && touched[fieldName] ? "#EF4444" : "var(--border-light)"
    }`,
    borderRadius: "var(--radius-sm)",
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    fontFamily: "inherit",
    color: "var(--text-dark)",
    background: "var(--bg-light)",
  });

  const fieldErrorStyle = {
    fontSize: "0.75rem",
    color: "#EF4444",
    marginTop: "0.25rem",
    minHeight: "1rem",
  };

  return (
    <>
      {isOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
            animation: "fadeInUp 0.3s ease forwards",
          }}
        >
          {/* Backdrop */}
          <div
            onClick={onClose}
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(4px)",
            }}
          />

          {/* Modal */}
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: 520,
              background: "var(--bg-white)",
              borderRadius: "var(--radius-xl)",
              boxShadow: "var(--shadow-xl)",
              overflow: "hidden",
              animation: "scaleIn 0.3s ease forwards",
            }}
          >
            {/* Header */}
            <div
              style={{
                background: "linear-gradient(135deg, #1A73E8, #0D47A1)",
                padding: "1.5rem 2rem",
                color: "white",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "start",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: 700,
                      color: "white",
                      marginBottom: "0.25rem",
                    }}
                  >
                    Get In Touch
                  </h3>
                  <p style={{ fontSize: "0.85rem", opacity: 0.85 }}>
                    Fill out the form and our team will reach out within 24
                    hours.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    border: "none",
                    color: "white",
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.1rem",
                    transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background =
                      "rgba(255,255,255,0.25)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background =
                      "rgba(255,255,255,0.15)")
                  }
                  aria-label="Close form"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit} style={{ padding: "2rem" }} noValidate>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                  marginBottom: "0.5rem",
                }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "var(--text-dark)",
                      marginBottom: "0.35rem",
                    }}
                  >
                    Full Name *
                  </label>
                  <input
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="John Doe"
                    style={getInputStyle("name")}
                    onFocus={(e) => {
                      e.target.style.borderColor = "#1A73E8";
                      e.target.style.boxShadow = "0 0 0 3px rgba(26,115,232,0.1)";
                    }}
                  />
                  <div style={fieldErrorStyle}>
                    {touched.name && errors.name ? errors.name : ""}
                  </div>
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "var(--text-dark)",
                      marginBottom: "0.35rem",
                    }}
                  >
                    Work Email *
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="john@company.com"
                    style={getInputStyle("email")}
                    onFocus={(e) => {
                      e.target.style.borderColor = "#1A73E8";
                      e.target.style.boxShadow = "0 0 0 3px rgba(26,115,232,0.1)";
                    }}
                  />
                  <div style={fieldErrorStyle}>
                    {touched.email && errors.email ? errors.email : ""}
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                  marginBottom: "0.5rem",
                }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "var(--text-dark)",
                      marginBottom: "0.35rem",
                    }}
                  >
                    Company
                  </label>
                  <input
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Acme Inc."
                    style={getInputStyle("company")}
                    onFocus={(e) => {
                      e.target.style.borderColor = "#1A73E8";
                      e.target.style.boxShadow = "0 0 0 3px rgba(26,115,232,0.1)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "var(--border-light)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "var(--text-dark)",
                      marginBottom: "0.35rem",
                    }}
                  >
                    Phone
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="+91 98765 43210"
                    style={getInputStyle("phone")}
                    onFocus={(e) => {
                      e.target.style.borderColor = "#1A73E8";
                      e.target.style.boxShadow = "0 0 0 3px rgba(26,115,232,0.1)";
                    }}
                  />
                  <div style={fieldErrorStyle}>
                    {touched.phone && errors.phone ? errors.phone : ""}
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: "1.5rem" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: "var(--text-dark)",
                    marginBottom: "0.35rem",
                  }}
                >
                  Message
                </label>
                <textarea
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your training needs..."
                  style={{ ...getInputStyle("message"), resize: "vertical" }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#1A73E8";
                    e.target.style.boxShadow = "0 0 0 3px rgba(26,115,232,0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "var(--border-light)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>

              {status === "error" && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.75rem 1rem",
                    background: "rgba(239,68,68,0.08)",
                    border: "1px solid rgba(239,68,68,0.2)",
                    borderRadius: "var(--radius-sm)",
                    marginBottom: "1rem",
                  }}
                >
                  <span style={{ color: "#EF4444" }}>⚠</span>
                  <p
                    style={{
                      color: "#EF4444",
                      fontSize: "0.85rem",
                      margin: 0,
                    }}
                  >
                    {errorMsg}
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="btn-primary"
                disabled={status === "loading"}
                style={{
                  width: "100%",
                  opacity: status === "loading" ? 0.7 : 1,
                  position: "relative",
                }}
              >
                {status === "loading" ? (
                  <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span
                      style={{
                        width: 16,
                        height: 16,
                        border: "2px solid rgba(255,255,255,0.3)",
                        borderTopColor: "white",
                        borderRadius: "50%",
                        animation: "spin 0.6s linear infinite",
                        display: "inline-block",
                      }}
                    />
                    Submitting...
                  </span>
                ) : (
                  "Submit Enquiry"
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Global Toast Notification */}
      {showToast && (
        <div
          className="toast-animation"
          style={{
            position: "fixed",
            bottom: "2rem",
            right: "2rem",
            zIndex: 9999,
            background: "var(--bg-white)",
            borderLeft: "4px solid #10B981",
            borderRadius: "var(--radius-md)",
            boxShadow: "var(--shadow-xl)",
            padding: "1rem 1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "rgba(16, 185, 129, 0.15)",
              color: "#10B981",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1rem",
              fontWeight: "bold",
            }}
          >
            ✓
          </div>
          <div>
            <p
              style={{
                margin: 0,
                fontWeight: 700,
                color: "var(--text-dark)",
                fontSize: "0.95rem",
              }}
            >
              Success!
            </p>
            <p
              style={{
                margin: 0,
                color: "var(--text-muted)",
                fontSize: "0.85rem",
              }}
            >
              We&apos;ll be in touch shortly.
            </p>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </>
  );
}
