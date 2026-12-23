"use client";

import { useState } from "react";
import { usePlan } from "./PlanContext";
import { CUSTOM_PLAN, PLANS, planLabel } from "./plans";

// Posts to /api/subscription, which emails the request to the team. No payment is taken here.
export default function SubscribeForm() {
  const { plan, setPlan } = usePlan();
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [formKey, setFormKey] = useState(0); // remounts the form to clear it without touching the chosen plan

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/subscription", { method: "POST", body: new FormData(form) });
      if (!res.ok) throw new Error("Request failed");
      setFormKey((k) => k + 1);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="subscribe" className="iz-root iz-soft iz-subscribe">
      <div className="iz-container iz-section iz-contact">
        <div className="iz-contact__info iz-reveal">
          <h2 className="iz-h2">Start your plan</h2>
          <p>Send us your details and we’ll set everything up with you. You don’t pay anything on this page.</p>
          <ol className="iz-steps-light">
            <li><span><strong>Send your request</strong>Choose a plan and tell us what you usually order.</span></li>
            <li><span><strong>Confirm and pay</strong>We email you the plan details. Pay by PayPal, card, Apple Pay, AMEX or wire.</span></li>
            <li><span><strong>Send your artwork</strong>Use your designs through the month, one at a time or in batches.</span></li>
          </ol>
        </div>

        <form key={formKey} className="iz-quote" onSubmit={onSubmit} aria-label="Request a monthly plan">
          <label className="iz-field">
            Plan
            <span className="iz-select">
              <select name="plan" value={plan} onChange={(e) => setPlan(e.target.value)} required>
                {PLANS.map((p) => (
                  <option key={p.designs} value={String(p.designs)}>{planLabel(String(p.designs))}</option>
                ))}
                <option value={CUSTOM_PLAN}>{planLabel(CUSTOM_PLAN)}</option>
              </select>
            </span>
          </label>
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
            What do you usually order? (optional)
            <textarea name="message" rows="4" maxLength={3000} placeholder="Left chest logos, caps, jacket backs, vector art, file formats…" />
          </label>
          <button type="submit" className="iz-quote__submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Request this plan"}
          </button>
          {status === "sent" && (
            <p className="iz-form-ok" role="status">Thank you! We have your request and will email you to confirm your plan.</p>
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
