import { createHmac, timingSafeEqual } from "node:crypto";

// Needs three keys, set on the host (or in .env.local on your own computer).
// Never put them in .env: that file is committed to git.
//   STRIPE_PUBLISHABLE_KEY  Stripe > Developers > API keys (shows the card form)
//   STRIPE_SECRET_KEY       Stripe > Developers > API keys (creates the subscription)
//   STRIPE_WEBHOOK_SECRET   Stripe > Developers > Webhooks, for <site>/api/stripe-webhook with the event invoice.paid
const API_VERSION = "2026-12-16.endive";

export const stripeReady = () => Boolean(process.env.STRIPE_SECRET_KEY);

/** Calls the Stripe API. `params` are flat form fields, e.g. { "metadata[name]": "…" }; without them it is a GET. */
export async function stripe(path, params) {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    method: params ? "POST" : "GET",
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, "Stripe-Version": API_VERSION },
    body: params ? new URLSearchParams(params) : undefined,
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`Stripe: ${data.error?.message || res.status}`);
  return data;
}

/** True when a webhook body was really signed by Stripe within the last 5 minutes. */
export function isStripeSignature(body, header, secret) {
  if (!header || !secret) return false;
  const parts = header.split(",").map((p) => p.split("="));
  const time = parts.find(([k]) => k === "t")?.[1];
  if (!time || !(Math.abs(Date.now() / 1000 - Number(time)) < 300)) return false;

  const expected = createHmac("sha256", secret).update(`${time}.${body}`).digest();
  return parts.some(([k, v]) => {
    if (k !== "v1" || !v) return false;
    const given = Buffer.from(v, "hex");
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}
