// Meta Pixel conversion events (browser only). The pixel itself is in components/MetaPixel.js.
//   Lead      an order or quote request was accepted (no price is known yet)
//   Purchase  a subscription was paid, with the amount in USD
// Never pass names, emails or phone numbers here.
import { getConsent } from "./consent";

const ORDER_KEY = "iz-order-sent";
const PURCHASE_KEY = "iz-purchase-tracked";

function track(event, data, eventID, tries = 50) {
  if (getConsent() !== "accepted") return; // the pixel only runs after cookies are accepted
  if (window.fbq) window.fbq("track", event, data, { eventID });
  else if (tries > 0) setTimeout(() => track(event, data, eventID, tries - 1), 100); // pixel not started yet
}

/** Call when an order form is sent. The thank-you page turns it into one Lead. */
export function rememberOrder(id, orderType) {
  try {
    sessionStorage.setItem(ORDER_KEY, JSON.stringify({ id, orderType }));
  } catch {} // storage blocked: the order still goes through, it just isn't tracked
}

/** Call on the thank-you page. Reloads and direct visits have no remembered order, so they don't count. */
export function trackOrder() {
  let order = null;
  try {
    order = JSON.parse(sessionStorage.getItem(ORDER_KEY));
    sessionStorage.removeItem(ORDER_KEY);
  } catch {}
  if (order) track("Lead", { content_name: order.orderType }, order.id);
}

/** Call when a subscription payment succeeded. Each payment counts once, even after a reload. */
export function trackPurchase(paymentId, cents) {
  if (getConsent() !== "accepted") return;
  try {
    if (localStorage.getItem(PURCHASE_KEY) === paymentId) return;
    localStorage.setItem(PURCHASE_KEY, paymentId);
  } catch {}
  track("Purchase", { value: cents / 100, currency: "USD", content_name: "Subscription" }, paymentId);
}
