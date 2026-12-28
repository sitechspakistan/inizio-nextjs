"use client";

import { useState } from "react";

// Posts to /api/subscription, which emails the request to the team.
// The standard plans don't use this form: they are bought at /subscription/checkout.
export default function SubscribeForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/subscription", { method: "POST", body: new FormData(form) });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="subscribe" className="iz-root iz-soft iz-subscribe">
      <div className="iz-container iz-section iz-contact">
        <div className="iz-contact__info iz-reveal">
          <span className="iz-eyebrow">Custom plan</span>
          <h2 className="iz-h2">Need more, or bigger designs?</h2>
          <p>For more than 100 designs a month or regular jacket backs, we’ll put together a plan and a price for you.</p>
          <ol className="iz-steps-light">
            <li><span><strong>Tell us what you need</strong>How many designs a month, and what sizes.</span></li>
            <li><span><strong>Get your price</strong>We reply by email with a custom plan.</span></li>
            <li><span><strong>Order from your client area</strong>Place your orders and receive all your files in one place.</span></li>
          </ol>
        </div>

        <form className="iz-quote" onSubmit={onSubmit} aria-label="Request a custom plan">
          <div className="iz-fields">
            <label className="iz-field">
              Name
              <input type="text" name="name" autoComplete="name" maxLength={120} required />
            </label>
            <label className="iz-field">
              Company (optional)
              <input type="text" name="company" autoComplete="organization" maxLength={120} />
            </label>
            <label className="iz-field">
              Email
              <input type="email" name="email" autoComplete="email" maxLength={200} required />
            </label>
            <label className="iz-field">
              Phone
              <input type="tel" name="phone" autoComplete="tel" maxLength={40} required />
            </label>
          </div>
          <label className="iz-field">
            What do you need?
            <textarea name="message" rows="4" maxLength={3000} placeholder="Designs per month, sizes, jacket backs, vector art, file formats…" required />
          </label>
          <button type="submit" className="iz-quote__submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send request"}
          </button>
          {status === "sent" && (
            <p className="iz-form-ok" role="status">Thank you! We have your request and will reply by email.</p>
          )}
          {status === "error" && (
            <p className="iz-quote__error" role="alert">
              Your request wasn’t sent. Please try again, or email orders@iniziosolutions.com.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
