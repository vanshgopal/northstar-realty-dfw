"use client";

import { FormEvent, useState } from "react";

type FormStatus = { kind: "success" | "error"; message: string } | null;

const services = [
  { number: "01", title: "AI Automation", text: "Connect the tools your team already uses and automate repetitive business processes." },
  { number: "02", title: "AI Agents & Assistants", text: "Build practical AI assistants for customer questions, lead qualification, and internal workflows." },
  { number: "03", title: "Websites & Applications", text: "Create fast, polished websites and web applications designed around real business goals." },
  { number: "04", title: "Growth & Marketing", text: "Improve lead capture, campaign workflows, content operations, and follow-up processes." },
  { number: "05", title: "Business Intelligence", text: "Bring important business activity into clearer dashboards, reports, and decision workflows." },
  { number: "06", title: "AI Systems & Integrations", text: "Connect APIs, CRMs, spreadsheets, email, calendars, and the platforms behind your operation." }
];

const capabilities = [
  "Lead capture and qualification",
  "Automated email and task workflows",
  "AI-powered customer support",
  "CRM and spreadsheet integrations",
  "Internal operations automation",
  "Custom websites and web apps"
];

export default function Home() {
  const [status, setStatus] = useState<FormStatus>(null);
  const [busy, setBusy] = useState(false);

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus(null);
    const form = event.currentTarget;
    const data = new FormData(form);
    const service = String(data.get("service") ?? "General enquiry");
    const details = String(data.get("message") ?? "").trim();
    const message = `Service of interest: ${service}\n\n${details}`;

    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 15000);
      let response: Response;
      try {
        response = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: data.get("name"),
            email: data.get("email"),
            phone: data.get("phone"),
            message,
            consent: data.get("consent") === "on",
            website: data.get("website")
          }),
          signal: controller.signal
        });
      } finally {
        window.clearTimeout(timeout);
      }

      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We couldn't send your enquiry. Please try again.");
      form.reset();
      setStatus({ kind: "success", message: "Thanks — your enquiry has been received. The Nexora AI team will be in touch." });
    } catch (error) {
      const message = error instanceof Error && error.name === "AbortError"
        ? "The request took too long. Please try again in a moment."
        : error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setStatus({ kind: "error", message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <div className="announcement">NEXORA AI <span>·</span> BUILD SMARTER. AUTOMATE BETTER. GROW FASTER.</div>
      <header className="nav wrap">
        <a className="brand" href="#" aria-label="Nexora AI home"><span className="brand-mark">N</span><span>NEXORA<span className="brand-ai">AI</span><small>INTELLIGENT BUSINESS SYSTEMS</small></span></a>
        <nav aria-label="Main navigation"><a href="#services">Services</a><a href="#approach">Our approach</a><a href="#capabilities">Capabilities</a><a className="nav-cta" href="#contact">Let's talk <span>↗</span></a></nav>
      </header>

      <section className="hero">
        <div className="hero-grid" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> AI AUTOMATION & DIGITAL SYSTEMS</p>
            <h1>Make your business<br/>work <em>smarter.</em></h1>
            <p className="hero-description">We design and build AI-powered systems, automations, and digital experiences that help businesses move forward with clarity.</p>
            <div className="hero-actions"><a className="button primary" href="#contact">Build with Nexora <span>↗</span></a><a className="text-link" href="#services">Explore what we do <span>↓</span></a></div>
            <div className="hero-proof"><span className="proof-dot" /> PRACTICAL AI. HUMAN-SUPERVISED. BUILT AROUND YOUR WORK.</div>
          </div>
          <div className="hero-visual" aria-label="Abstract connected AI system illustration">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="visual-core"><span className="core-symbol">N</span><span>NEXORA AI</span><small>CONNECTED SYSTEMS</small></div>
            <div className="node node-top"><b>AI</b><span>Intelligence</span></div>
            <div className="node node-right"><b>↗</b><span>Automation</span></div>
            <div className="node node-bottom"><b>◎</b><span>Integration</span></div>
            <div className="node node-left"><b>✳</b><span>Experience</span></div>
            <div className="visual-caption">IDEAS INTO WORKING SYSTEMS <span>01 — 04</span></div>
          </div>
        </div>
        <div className="hero-bottom"><span>INDEPENDENT AI & DIGITAL STUDIO</span><span>DESIGN <i>·</i> BUILD <i>·</i> AUTOMATE</span><span>BUILT FOR WHAT'S NEXT ↘</span></div>
      </section>

      <section className="intro wrap" id="approach">
        <div><p className="eyebrow">A BETTER WAY TO WORK</p><h2>Technology should<br/>move you <em>forward.</em></h2></div>
        <div className="intro-right"><p>Good technology is more than a collection of tools. It is a system that fits the way your business works. Nexora AI brings automation, software, and thoughtful implementation together — so your team can spend less time on repetitive work and more time on meaningful progress.</p><a className="underlined-link" href="#contact">Tell us what you're building <span>↗</span></a></div>
      </section>

      <section className="services-section" id="services">
        <div className="wrap">
          <div className="section-heading"><div><p className="eyebrow">WHAT WE DO</p><h2>One partner.<br/><em>Connected capabilities.</em></h2></div><p>From the first idea to a working system, we help bring the right digital pieces together.</p></div>
          <div className="service-grid">{services.map((service) => <article className="service-card" key={service.number}><div className="service-top"><span>{service.number}</span><span className="service-arrow">↗</span></div><h3>{service.title}</h3><p>{service.text}</p></article>)}</div>
        </div>
      </section>

      <section className="capabilities-section" id="capabilities">
        <div className="wrap capability-grid">
          <div><p className="eyebrow">BUILT AROUND YOUR BUSINESS</p><h2>Less busywork.<br/><em>More momentum.</em></h2><p className="capability-copy">We connect the customer-facing experience with the systems behind it. Start with one focused improvement and expand when it makes sense.</p><a className="button outline" href="#contact">Discuss a project <span>↗</span></a></div>
          <div className="capability-list">{capabilities.map((item, index) => <div className="capability-item" key={item}><span>0{index + 1}</span><p>{item}</p><b>↗</b></div>)}</div>
        </div>
      </section>

      <section className="process-section wrap">
        <div className="process-heading"><p className="eyebrow">HOW WE WORK</p><h2>Clear thinking.<br/><em>Careful execution.</em></h2></div>
        <div className="steps"><article><span>01 / DISCOVER</span><h3>Understand the work</h3><p>We learn your goals, current tools, and where time or opportunities are being lost.</p></article><article><span>02 / DESIGN</span><h3>Map the right solution</h3><p>We define a practical scope, user experience, integrations, and success criteria.</p></article><article><span>03 / BUILD</span><h3>Implement and connect</h3><p>We build, test, and connect the system with clear handoffs and human oversight.</p></article><article><span>04 / IMPROVE</span><h3>Measure and refine</h3><p>We review how it performs and identify the next useful improvement.</p></article></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="wrap contact-grid">
          <div className="contact-copy-block"><p className="eyebrow">LET'S BUILD WHAT'S NEXT</p><h2>Have a challenge?<br/><em>Let's solve it.</em></h2><p>Tell us what your business is trying to improve. We'll review your enquiry and discuss a sensible next step.</p><div className="contact-note"><span className="contact-pulse" /> START A CONVERSATION<br/><small>AI AUTOMATION · SOFTWARE · DIGITAL GROWTH</small></div></div>
          <form className="lead-form" onSubmit={submitLead}>
            <div className="form-heading"><span>PROJECT ENQUIRY</span><span>01 / 01</span></div>
            <label>Your name<input name="name" autoComplete="name" required placeholder="Full name" maxLength={100}/></label>
            <div className="form-row"><label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@company.com" maxLength={254}/></label><label>Phone (optional)<input name="phone" autoComplete="tel" placeholder="+1 (555) 000-0000" maxLength={30}/></label></div>
            <label>What can we help with?<select name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>AI Automation</option><option>AI Agents & Assistants</option><option>Websites & Applications</option><option>Growth & Marketing</option><option>Business Intelligence</option><option>AI Systems & Integrations</option><option>Not sure yet</option></select></label>
            <label>Tell us about your project<textarea name="message" rows={4} maxLength={1800} placeholder="A little about your business, goals, or the process you'd like to improve..."/></label>
            <label className="consent"><input name="consent" type="checkbox" required/> I agree to be contacted by Nexora AI about this enquiry.</label>
            <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
            <button className="button submit-button" disabled={busy}>{busy ? "Sending enquiry..." : "Send project enquiry"} <span>{busy ? "…" : "↗"}</span></button>
            {status && <p className={`form-status ${status.kind}`} role={status.kind === "error" ? "alert" : "status"}>{status.message}</p>}
            <p className="form-privacy">Please do not include passwords, payment details, or sensitive personal information.</p>
          </form>
        </div>
      </section>

      <footer className="footer"><div className="wrap footer-main"><a className="brand footer-brand" href="#"><span className="brand-mark">N</span><span>NEXORA<span className="brand-ai">AI</span><small>INTELLIGENT BUSINESS SYSTEMS</small></span></a><p>Build smarter. Automate better. Grow faster.</p><div className="footer-links"><a href="/privacy">Privacy notice</a><a href="#contact">Contact ↗</a></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Nexora AI. All rights reserved.</span><span>HUMAN-SUPERVISED AI · PURPOSE-BUILT SYSTEMS</span></div></footer>
    </main>
  );
}
