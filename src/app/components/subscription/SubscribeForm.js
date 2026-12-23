"use client";

import { useState } from "react";
import { usePlan } from "./PlanContext";
import BillingSwitch from "./BillingSwitch";
import { CUSTOM_PLAN, PLANS, planLabel } from "./plans";

// Posts to /api/subscription, which emails the request to the team. Used for custom volumes,
// and for any plan that has no Stripe link in plans.js yet.
export default function SubscribeForm() {
  const { plan, setPlan, billing } = usePlan();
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
          <span className="iz-eyebrow">Get started</span>
          <h2 className="iz-h2">Start your plan</h2>
          <p>Subscribe online in a few minutes and start ordering from your own client area. Need a custom volume or have a question first? Send us the form.</p>
          <ol className="iz-steps-light">
            <li><span><strong>Choose your plan</strong>Pick your designs per month, billed monthly or yearly.</span></li>
            <li><span><strong>Complete the checkout</strong>Pay safely through our secure checkout.</span></li>
            <li><span><strong>Order from your client area</strong>You’re taken there after checkout. Place your orders and receive all your files in one place.</span></li>
          </ol>
        </div>

        <form key={formKey} className="iz-quote" onSubmit={onSubmit} aria-label="Request a monthly plan">
          <label className="iz-field">
            Plan
            <span className="iz-select">
              <select name="plan" value={plan} onChange={(e) => setPlan(e.target.value)} required>
                {PLANS.map((p) => (
                  <option key={p.designs} value={String(p.designs)}>{planLabel(String(p.designs), billing)}</option>
                ))}
                <option value={CUSTOM_PLAN}>{planLabel(CUSTOM_PLAN)}</option>
              </select>
            </span>
          </label>
          <input type="hidden" name="billing" value={billing} />
          <BillingSwitch />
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
