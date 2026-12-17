import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Honeypot field: bots often fill hidden inputs; silently accept without forwarding.
    if (body.website) return NextResponse.json({ ok: true });

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const message = String(body.message ?? "").trim();
    const consent = body.consent === true;

    if (!name || !email || !consent || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please provide your name, a valid email, and consent." }, { status: 400 });
    }

    const webhook = process.env.N8N_WEBHOOK_URL;
    const secret = process.env.N8N_WEBHOOK_SECRET;
    if (!webhook || !secret) {
      return NextResponse.json({ error: "The enquiry service is not configured yet. Please try again later." }, { status: 503 });
    }

    const upstream = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-nexora-secret": secret },
      body: JSON.stringify({
        source: "northstar-realty-dfw-demo",
        name, email, phone, message,
        consent,
        submittedAt: new Date().toISOString()
      }),
      cache: "no-store"
    });

    if (!upstream.ok) {
      return NextResponse.json({ error: "We couldn't submit your enquiry right now. Please try again." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please try again." }, { status: 400 });
  }
}