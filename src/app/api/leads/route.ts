import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Silently accept submissions caught by the hidden spam-trap field.
    if (body.website) return NextResponse.json({ ok: true });

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const phone = String(body.phone ?? "").trim();
    const message = String(body.message ?? "").trim();
    const consent = body.consent === true;

    if (!name || name.length > 100 || !email || email.length > 254 ||
        !consent || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        phone.length > 30 || message.length > 2000) {
      return NextResponse.json(
        { error: "Please check your name, email, message length, and consent." },
        { status: 400 }
      );
    }

    const webhook = process.env.N8N_WEBHOOK_URL;
    const secret = process.env.N8N_WEBHOOK_SECRET;

    if (!webhook || !secret) {
      return NextResponse.json(
        { error: "The enquiry service is not configured yet. Please try again later." },
        { status: 503 }
      );
    }

    let upstream: Response;
    try {
      upstream = await fetch(webhook, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-nexora-secret": secret
        },
        body: JSON.stringify({
          source: "northstar-realty-dfw-demo",
          name,
          email,
          phone,
          message,
          consent,
          submittedAt: new Date().toISOString()
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(8000)
      });
    } catch (error) {
      console.error("Lead webhook request failed:", error instanceof Error ? error.name : "Unknown error");
      return NextResponse.json(
        { error: "Our enquiry service did not respond in time. Please try again shortly." },
        { status: 504 }
      );
    }

    if (!upstream.ok) {
      console.error("Lead webhook returned HTTP status:", upstream.status);
      return NextResponse.json(
        { error: "We couldn't submit your enquiry right now. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request. Please check the form and try again." },
      { status: 400 }
    );
  }
}
