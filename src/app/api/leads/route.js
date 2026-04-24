import { NextResponse } from "next/server";

// In-memory storage for leads (resets on server restart)
// In production, you'd use a database like PostgreSQL, MongoDB, etc.
const leads = [];

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, company, phone, message } = body;

    // Validation
    if (!name || !name.trim()) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    if (!email || !email.trim()) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    // Create lead entry
    const lead = {
      id: Date.now().toString(36) + Math.random().toString(36).substr(2),
      name: name.trim(),
      email: email.trim(),
      company: company?.trim() || "",
      phone: phone?.trim() || "",
      message: message?.trim() || "",
      createdAt: new Date().toISOString(),
    };

    leads.push(lead);

    console.log(`[Lead Captured] ${lead.name} - ${lead.email} - ${lead.company}`);

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your enquiry has been received. We'll get back to you within 24 hours.",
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
    leads: leads,
  });
}
