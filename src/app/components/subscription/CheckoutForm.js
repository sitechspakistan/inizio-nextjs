"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { trackPurchase } from "@/lib/metaEvents";
import { usePlan } from "./PlanContext";
import BillingSwitch from "./BillingSwitch";
import SizeNote from "./SizeNote";
import { MAIN_COUNTRIES, OTHER_COUNTRIES, STATES } from "./places";
import { PLANS, chargeCents, money, perDesign, planLabel } from "./plans";

const STRIPE_JS = "https://js.stripe.com/endive/stripe.js"; // keep on the same release as API_VERSION in lib/stripe.js
const HELP = "Please try again, or email orders@iniziosolutions.com.";

const options = (list) => list.map(([code, name]) => <option key={code} value={code}>{name}</option>);

function loadStripe() {
  if (window.Stripe) return Promise.resolve(window.Stripe);
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = STRIPE_JS;
    script.onload = () => resolve(window.Stripe);
    script.onerror = () => {
      script.remove();
      reject(new Error("Stripe.js did not load"));
    };
    document.head.appendChild(script);
  });
}

/**
 * Customer details on the left, plan and card on the right, one button for both.
 * The card fields are Stripe's own secure form, so card numbers never touch our site.
 */
export default function CheckoutForm({ stripeKey }) {
  const { plan, setPlan, billing } = usePlan();
  const cardRef = useRef(null);
  const payRef = useRef(null); // { stripe, elements } once the card form exists
  const startedRef = useRef({}); // the unpaid subscription already created for these details
  const [country, setCountry] = useState("US");
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [paid, setPaid] = useState(false);
  const doneRef = useRef(null);

  const current = PLANS.find((p) => String(p.designs) === plan);
  const yearly = billing === "yearly";
  const amount = chargeCents(current, billing);
  const total = money(amount / 100);

  // Show Stripe's card form.
  useEffect(() => {
    if (!stripeKey) return;
    let gone = false;
    let card;
    const failed = (reason) => {
      console.error("CARD FORM ERROR:", reason?.error || reason);
      if (!gone) setError("The card form didn’t load. Please refresh the page, or email orders@iniziosolutions.com.");
    };
    loadStripe()
      .then((Stripe) => {
        if (gone) return;
        const stripe = Stripe(stripeKey);
        const elements = stripe.elements({
          mode: "subscription",
          amount: 100, // replaced by the chosen plan's amount as soon as the form is ready
          currency: "usd",
          allowedPaymentMethodTypes: ["card"],
          appearance: {
            variables: {
              colorPrimary: "#00737C",
              colorText: "#0B1220",
              colorDanger: "#A2321B",
              fontFamily: "Inter, system-ui, sans-serif",
              borderRadius: "10px",
            },
          },
        });
        card = elements.create("payment", {
          layout: "tabs",
          wallets: { link: "never" }, // Link adds a bank tab and asks for the customer's details a second time
        });
        card.on("ready", () => setReady(true));
        card.on("loaderror", failed);
        card.mount(cardRef.current);
        payRef.current = { stripe, elements };
      })
      .catch(failed);
    return () => {
      gone = true;
      card?.destroy();
      payRef.current = null;
    };
  }, [stripeKey]);

  useEffect(() => {
    if (ready) payRef.current?.elements.update({ amount });
  }, [ready, amount]);

  // The form is replaced by a much shorter message, so bring it into view.
  useEffect(() => {
    if (paid) doneRef.current?.focus();
  }, [paid]);

  /** Takes the payment. Returns an error message, or "" once it is paid. */
  async function pay(body) {
    const { stripe, elements } = payRef.current;

    const { error: cardError } = await elements.submit(); // checks the card fields
    if (cardError) return cardError.message;

    // After a declined card, reuse the same unpaid subscription unless the details changed.
    const details = new URLSearchParams(body).toString();
    if (startedRef.current.details !== details) {
      const res = await fetch("/api/checkout", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) return data.error;
      startedRef.current = { details, clientSecret: data.clientSecret };
    }

    // Charges the card without leaving this page. If the bank asks for approval, it opens in a pop-up.
    // return_url is only a safety net for banks that can't do that.
    const { error: payError, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
      clientSecret: startedRef.current.clientSecret,
      confirmParams: { return_url: `${window.location.origin}/subscription/welcome` },
    });
    if (payError) return payError.message;
    if (paymentIntent?.status === "succeeded") {
      trackPurchase(paymentIntent.id, amount);
      return "";
    }
    return "Your payment is still being confirmed. Please don’t pay again. We’ll email you as soon as it clears.";
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (loading || !ready) return;
    const body = new FormData(e.currentTarget);
    setError("");
    setLoading(true);
    try {
      const problem = await pay(body);
      setError(problem);
      setPaid(!problem);
    } catch (err) {
      console.error(err);
      setError(`Something went wrong. ${HELP}`);
    }
    setLoading(false);
  }

  if (paid) {
    return (
      <section className="iz-root iz-soft">
        <div className="iz-container iz-section">
          <div ref={doneRef} tabIndex={-1} role="status" className="iz-quote iz-checkout__done">
            <span className="iz-status__icon" aria-hidden="true">✓</span>
            <h2>Your plan is active!</h2>
            <p>
              We received your payment of {total} for {current.designs} designs a month. Check your email
              in a few minutes for your login details, then place your orders in your client area.
            </p>
            <p>Questions? Email orders@iniziosolutions.com or call +1 (302) 779-1338.</p>
            <Link href="/" className="iz-btn iz-btn--ink">Back to home</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="iz-root iz-soft">
      <div className="iz-container iz-section">
        <form className="iz-checkout" onSubmit={onSubmit} aria-label="Subscribe to a plan">
          <div className="iz-checkout__col">
            <div className="iz-quote">
              <h2>Your details</h2>
              <div className="iz-fields">
                <label className="iz-field">
                  Name
                  <input type="text" name="name" autoComplete="name" maxLength={120} required />
                </label>
                <label className="iz-field">
                  Company name
                  <input type="text" name="company" autoComplete="organization" maxLength={120} required />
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
              <p className="iz-checkout__hint">We’ll send your client area login details to this email.</p>

              <h2>Company address</h2>
              <label className="iz-field">
                Street address
                <input type="text" name="address" autoComplete="address-line1" maxLength={200} required />
              </label>
              <div className="iz-fields">
                <label className="iz-field">
                  City
                  <input type="text" name="city" autoComplete="address-level2" maxLength={80} required />
                </label>
                <label className="iz-field">
                  ZIP or postal code
                  <input type="text" name="zip" autoComplete="postal-code" maxLength={20} required />
                </label>
                <label className="iz-field">
                  Country
                  <span className="iz-select">
                    <select name="country" autoComplete="country" value={country} onChange={(e) => setCountry(e.target.value)} required>
                      {options(MAIN_COUNTRIES)}
                      <hr />
                      {options(OTHER_COUNTRIES)}
                    </select>
                  </span>
                </label>
                {STATES[country] ? (
                  <label key={country} className="iz-field">
                    {country === "CA" ? "Province" : "State"}
                    <span className="iz-select">
                      <select name="state" autoComplete="address-level1" defaultValue="" required>
                        <option value="" disabled>Select</option>
                        {options(STATES[country])}
                      </select>
                    </span>
                  </label>
                ) : (
                  <label key="region" className="iz-field">
                    Region (optional)
                    <input type="text" name="state" autoComplete="address-level1" maxLength={80} />
                  </label>
                )}
              </div>
            </div>
            <SizeNote />
          </div>

          <div className="iz-checkout__col">
            <div className="iz-quote">
              <h2>Your plan</h2>
              <label className="iz-field">
                Designs per month
                <span className="iz-select">
                  <select name="plan" value={plan} onChange={(e) => setPlan(e.target.value)} required>
                    {PLANS.map((p) => (
                      <option key={p.designs} value={String(p.designs)}>{planLabel(String(p.designs), billing)}</option>
                    ))}
                  </select>
                </span>
              </label>
              <input type="hidden" name="billing" value={billing} />
              <BillingSwitch />
              <div className="iz-checkout__total" aria-live="polite">
                <span>
                  <strong>Due today</strong>
                  {money(perDesign(current, billing))} per design
                </span>
                <b>{total}</b>
              </div>

              <h2>Card information</h2>
              {stripeKey ? (
                <div className="iz-checkout__card">
                  {!ready && !error && <p className="iz-checkout__hint">Loading the secure card form…</p>}
                  <div ref={cardRef} />
                </div>
              ) : (
                <p className="iz-quote__error">
                  Card payment isn’t available right now. Please email orders@iniziosolutions.com to subscribe.
                </p>
              )}

              {error && <p className="iz-quote__error" role="alert">{error}</p>}

              <button type="submit" className="iz-quote__submit" disabled={loading || !ready}>
                {loading ? "Processing…" : `Subscribe – ${total} a ${yearly ? "year" : "month"}`}
              </button>
              <p className="iz-quote__note">
                Secure, encrypted payment. We never see or store your full card number. Your plan renews automatically every {yearly ? "year" : "month"} until you
                cancel. By subscribing you agree to our <Link href="/terms-conditions" className="iz-link">terms</Link>.
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
