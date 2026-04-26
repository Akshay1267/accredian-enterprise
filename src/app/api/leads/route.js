import { NextResponse } from "next/server";

// In-memory storage for leads (resets on server restart)
// In production, you'd use a database like PostgreSQL, MongoDB, etc.
const leads = [];

// Simple rate limiter: track IPs and timestamps
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS = 5;

function isRateLimited(ip) {
  const now = Date.now();
  const requests = rateLimitMap.get(ip) || [];
  const recentRequests = requests.filter((t) => now - t < RATE_LIMIT_WINDOW);
  rateLimitMap.set(ip, recentRequests);
  if (recentRequests.length >= MAX_REQUESTS) return true;
  recentRequests.push(now);
  rateLimitMap.set(ip, recentRequests);
  return false;
}

// Sanitize input to prevent XSS
function sanitize(str) {
  if (!str) return "";
  return str.replace(/[<>]/g, "").trim();
}

export async function POST(request) {
  try {
    // Rate limiting
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0] ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { name, email, company, phone, message } = body;

    // Validation
    if (!name || !name.trim()) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    if (name.trim().length < 2) {
      return NextResponse.json(
        { error: "Name must be at least 2 characters" },
        { status: 400 }
      );
    }

    if (!email || !email.trim()) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    // Robust email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    // Phone validation (optional but if provided, must be valid)
    if (phone && phone.trim()) {
      const phoneClean = phone.replace(/[\s\-()]/g, "");
      if (phoneClean.length < 7 || !/^[+]?\d+$/.test(phoneClean)) {
        return NextResponse.json(
          { error: "Please enter a valid phone number" },
          { status: 400 }
        );
      }
    }

    // Duplicate check (same email within last 5 minutes)
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    const isDuplicate = leads.some(
      (l) => l.email === email.trim().toLowerCase() && l.createdAt > fiveMinutesAgo
    );
    if (isDuplicate) {
      return NextResponse.json(
        { error: "You've already submitted a request recently. We'll be in touch!" },
        { status: 409 }
      );
    }

    // Create lead entry
    const lead = {
      id: Date.now().toString(36) + Math.random().toString(36).substr(2),
      name: sanitize(name),
      email: sanitize(email).toLowerCase(),
      company: sanitize(company),
      phone: sanitize(phone),
      message: sanitize(message),
      source: request.headers.get("referer") || "direct",
      userAgent: request.headers.get("user-agent") || "",
      ip,
      createdAt: new Date().toISOString(),
    };

    leads.push(lead);

    console.log(
      `[Lead Captured] #${leads.length} | ${lead.name} | ${lead.email} | ${lead.company || "N/A"}`
    );

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you! Your enquiry has been received. We'll get back to you within 24 hours.",
        leadId: lead.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error processing lead:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    totalLeads: leads.length,
    leads: leads.map(({ ip, userAgent, ...rest }) => rest), // Don't expose sensitive data
  });
}
