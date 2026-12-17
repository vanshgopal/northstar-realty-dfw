"use client";

import { FormEvent, useState } from "react";

const homes = [
  { price: "$485,000", beds: "4 beds", baths: "3 baths", area: "2,450 sq ft", place: "Modern family home", city: "Frisco, TX", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85" },
  { price: "$625,000", beds: "4 beds", baths: "3.5 baths", area: "2,980 sq ft", place: "Contemporary retreat", city: "Plano, TX", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85" },
  { price: "$395,000", beds: "3 beds", baths: "2 baths", area: "1,920 sq ft", place: "Warm suburban living", city: "McKinney, TX", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85" }
];

export default function Home() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setStatus("");
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("message"),
          consent: data.get("consent") === "on",
          website: data.get("website")
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Submission failed.");
      form.reset();
      setStatus("Thanks! Your enquiry has been received.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <div className="topbar">LOCAL KNOWLEDGE. PERSONAL GUIDANCE. NORTH TEXAS LIVING.</div>
      <header className="nav wrap">
        <a className="brand" href="#"><span className="brand-mark">N</span><span>NORTHSTAR <small>REALTY DFW</small></span></a>
        <nav><a href="#homes">Featured homes</a><a href="#about">Our approach</a><a className="nav-cta" href="#contact">Talk with our team</a></nav>
      </header>

      <section className="hero">
        <div className="hero-shade" />
        <div className="hero-content wrap">
          <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
          <h1>Find your place<br/><em in="true">in North Texas.</em></h1>
          <p className="hero-copy">Thoughtful guidance for buying and selling across Dallas–Fort Worth. A clearer path to a place you'll love.</p>
          <a className="button light" href="#contact">Start a conversation <span>↗</span></a>
        </div>
        <div className="hero-note">DALLAS · FORT WORTH · AND EVERYWHERE IN BETWEEN</div>
      </section>

      <section className="intro wrap" id="about">
        <div><p className="eyebrow">REAL ESTATE, MADE PERSONAL</p><h2>More than a move.<br/><em>A place to belong.</em></h2></div>
        <p className="intro-copy">The right home is about more than square footage. It's about the neighbourhood, the everyday moments, and what comes next. Our approach starts by listening, then helping you move forward with confidence.</p>
      </section>

      <section className="homes-section" id="homes">
        <div className="wrap">
          <div className="section-heading"><div><p className="eyebrow">A TASTE OF NORTH TEXAS</p><h2>Spaces to imagine<br/><em>yourself in.</em></h2></div><p>Explore a few illustrative property styles from around the DFW area.</p></div>
          <div className="home-grid">{homes.map((home) => <article className="home-card" key={home.city}>
            <div className="home-image" style={{ backgroundImage: `url("${home.image}")` }}><span>PROPERTY STYLE</span></div>
            <div className="home-details"><div className="home-price">{home.price}</div><h3>{home.place}</h3><p>{home.city}</p><div className="home-meta">{home.beds} <i>·</i> {home.baths} <i>·</i> {home.area}</div></div>
          </article>)}</div>
          <p className="disclaimer">Demo concept only. These are illustrative examples, not verified active listings or representations of available properties.</p>
        </div>
      </section>

      <section className="process wrap">
        <p className="eyebrow">A MORE HUMAN WAY TO MOVE</p><h2>Clear steps.<br/><em>Confident decisions.</em></h2>
        <div className="steps"><div><b>01</b><h3>Tell us what matters</h3><p>Your priorities, timeline, and questions come first.</p></div><div><b>02</b><h3>Explore your options</h3><p>Get focused guidance around the places and possibilities that fit.</p></div><div><b>03</b><h3>Move forward together</h3><p>Stay informed from the first conversation through the next step.</p></div></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="wrap contact-grid"><div><p className="eyebrow">LET'S TALK ABOUT WHAT'S NEXT</p><h2>Good moves<br/><em>start here.</em></h2><p className="contact-copy">Tell us a little about what you're looking for. Our team will follow up to understand how we can help.</p><div className="contact-small">DALLAS–FORT WORTH, TEXAS<br/>BY APPOINTMENT</div></div>
          <form className="lead-form" onSubmit={submitLead}>
            <label>Your name<input name="name" autoComplete="name" required placeholder="Full name"/></label>
            <div className="form-row"><label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label><label>Phone (optional)<input name="phone" autoComplete="tel" placeholder="(555) 000-0000"/></label></div>
            <label>How can we help?<textarea name="message" rows={4} placeholder="I'm looking to buy, sell, or learn more..."/></label>
            <label className="consent"><input name="consent" type="checkbox" required/> I agree to be contacted about my enquiry. I understand this is a demo website.</label>
            <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
            <button className="button dark" disabled={busy}>{busy ? "Sending..." : "Send enquiry"} <span>↗</span></button>
            {status && <p className="form-status" role="status">{status}</p>}
            <p className="form-privacy">Please do not include sensitive personal or financial information.</p>
          </form>
        </div>
      </section>
      <footer className="footer"><div className="wrap footer-inner"><a className="brand footer-brand" href="#"><span className="brand-mark">N</span><span>NORTHSTAR <small>REALTY DFW</small></span></a><p>© {new Date().getFullYear()} Northstar Realty DFW · Demonstration website</p><a href="#contact">Get in touch ↑</a></div></footer>
    </main>
  );
}