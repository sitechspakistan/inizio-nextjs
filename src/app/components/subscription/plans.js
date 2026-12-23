// Subscription plans. Used by the page, the request form, the JSON-LD and /api/subscription,
// so prices only ever need changing here. `price` is the monthly price in USD.
//
// `checkout` holds the Stripe Payment Link for each billing period. While a link is empty,
// that plan's button goes to the request form instead. In Stripe, set each Payment Link's
// "after payment" page to the client area.
export const PLANS = [
  { designs: 10, price: 70, checkout: { monthly: "", yearly: "" } },
  { designs: 20, price: 140, checkout: { monthly: "", yearly: "" } },
  { designs: 30, price: 200, checkout: { monthly: "", yearly: "" } },
  { designs: 50, price: 320, checkout: { monthly: "", yearly: "" } },
  { designs: 100, price: 600, checkout: { monthly: "", yearly: "" } },
];

// Extra discount for paying a year up front.
export const YEARLY_DISCOUNT_PERCENT = 5;

// Regular left chest / cap price on /pricing, used for the savings figures.
export const SINGLE_PRICE = 8;

export const CUSTOM_PLAN = "custom";

/** Full amount charged once a year. */
export const yearlyTotal = (p) => (p.price * 12 * (100 - YEARLY_DISCOUNT_PERCENT)) / 100;

/** Price per month for a billing period (yearly = the yearly total spread over 12 months). */
export const monthlyRate = (p, billing) => (billing === "yearly" ? yearlyTotal(p) / 12 : p.price);

export const perDesign = (p, billing) => monthlyRate(p, billing) / p.designs;

export const saving = (p, billing) => p.designs * SINGLE_PRICE - monthlyRate(p, billing);

/** $70, $66.50, $6,840 */
export function money(n) {
  const digits = Math.abs(n - Math.round(n)) < 0.005 ? 0 : 2;
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
}

export const checkoutHref = (p, billing) => p.checkout[billing] || "#subscribe";

/** Label for a plan value ("10", "20"… or "custom"); null when it isn't a real plan. */
export function planLabel(value, billing) {
  if (value === CUSTOM_PLAN) return "Custom volume (100+ designs/month)";
  const p = PLANS.find((x) => String(x.designs) === value);
  if (!p) return null;
  return `${p.designs} designs/month – ${billing === "yearly" ? `${money(yearlyTotal(p))}/year` : `${money(p.price)}/month`}`;
}

export const SUBSCRIPTION_FAQS = [
  {
    q: "How do I subscribe?",
    a: "Choose monthly or yearly billing, select your plan and complete the secure Stripe checkout. You will then be taken to your own client area, where you can place your first order.",
  },
  {
    q: "What is the client area?",
    a: "It is your private account with Inizio Solutions. You place every order there, upload your artwork and instructions, and receive your finished files in the same place.",
  },
  {
    q: "How do I place an order and get my files?",
    a: "Open your client area, upload your artwork and add the details: size, fabric, placement, colors and file format. When the design is ready, you download it from your client area.",
  },
  {
    q: "What is the difference between monthly and yearly billing?",
    a: `You get the same number of designs every month with both. Monthly plans are charged once a month. Yearly plans are charged once for the full 12 months and cost ${YEARLY_DISCOUNT_PERCENT}% less.`,
  },
  {
    q: "Is my payment secure?",
    a: "Yes. Stripe processes your payment on its own secure checkout. We never see or store your full card number.",
  },
  {
    q: "Will my plan renew automatically, and how do I cancel?",
    a: "Yes. Monthly plans renew every month and yearly plans renew every year. To stop your plan, email orders@iniziosolutions.com before your next renewal date.",
  },
  {
    q: "Do plans cover both embroidery digitizing and vector art?",
    a: "Yes. Use your monthly designs for embroidery digitizing, vector art or a mix of the two. Custom patches are quoted separately.",
  },
  {
    q: "Can I use my plan for jacket backs and complex artwork?",
    a: "Please contact us before you subscribe if you regularly need jacket backs, large designs or very detailed artwork. We will tell you how they count towards your plan.",
  },
  {
    q: "Are revisions free?",
    a: "Yes. If a file needs adjusting, we revise it for free.",
  },
  {
    q: "How fast will I get my designs?",
    a: "Standard delivery is 4–5 hours. Jacket backs and complex artwork can take longer. If a job is urgent, tell us when you place the order.",
  },
  {
    q: "Which file formats do I get?",
    a: "DST, PES, EXP and the other formats embroidery machines use. Vector art comes in AI, EPS, SVG and PDF.",
  },
  {
    q: "What if I need more than 100 designs a month?",
    a: "Choose “Custom volume” in the form on this page and tell us roughly how many designs you need. We will send you a price.",
  },
];
