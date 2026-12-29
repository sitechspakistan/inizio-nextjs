// Subscription plans. Used by the page, the checkout, the JSON-LD and the API routes,
// so prices only ever need changing here. `price` is the monthly price in USD.
// Keep the prices the same as in the portal (Subscriptions > Manage plans).
// The checkout charges these prices: /api/checkout creates the matching price in Stripe by itself.
export const PLANS = [
  { designs: 10, price: 70 },
  { designs: 20, price: 140 },
  { designs: 30, price: 200 },
  { designs: 50, price: 320 },
  { designs: 100, price: 600 },
];

// Largest design a plan covers. Anything bigger is charged separately.
export const DESIGN_SIZE = "under 5″";

// Set to false to hide yearly billing everywhere: the switch, prices and FAQ.
export const YEARLY_ENABLED = true;

// Extra discount for paying a year up front.
export const YEARLY_DISCOUNT_PERCENT = 5;

// Regular left chest / cap price on /pricing, used for the savings figures.
export const SINGLE_PRICE = 8;

export const CUSTOM_PLAN = "custom";

/** "yearly" only when yearly billing is on; everything else is "monthly". */
export const billingPeriod = (value) => (YEARLY_ENABLED && value === "yearly" ? "yearly" : "monthly");

/** Full amount charged once a year. */
export const yearlyTotal = (p) => (p.price * 12 * (100 - YEARLY_DISCOUNT_PERCENT)) / 100;

/** What the card is charged each time, in cents. */
export const chargeCents = (p, billing) => Math.round((billing === "yearly" ? yearlyTotal(p) : p.price) * 100);

/** Price per month for a billing period (yearly = the yearly total spread over 12 months). */
export const monthlyRate = (p, billing) => (billing === "yearly" ? yearlyTotal(p) / 12 : p.price);

export const perDesign = (p, billing) => monthlyRate(p, billing) / p.designs;

export const saving = (p, billing) => p.designs * SINGLE_PRICE - monthlyRate(p, billing);

/** $70, $66.50, $6,840 */
export function money(n) {
  const digits = Math.abs(n - Math.round(n)) < 0.005 ? 0 : 2;
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
}

export const checkoutHref = (p, billing) => `/subscription/checkout?plan=${p.designs}&billing=${billing}`;

/** Label for a plan value ("10", "20"…); null when it isn't a real plan. */
export function planLabel(value, billing) {
  const p = PLANS.find((x) => String(x.designs) === value);
  if (!p) return null;
  return `${p.designs} designs/month – ${billing === "yearly" ? `${money(yearlyTotal(p))}/year` : `${money(p.price)}/month`}`;
}

export const SUBSCRIPTION_FAQS = [
  {
    q: "How do I subscribe?",
    a: "Choose monthly or yearly billing, select your plan, then fill in your details and card on one secure page. We then email you the login details for your client area, so you can place your first order.",
  },
  {
    q: "What is the client area?",
    a: "It is your private account with Inizio Solutions. You place every order there, upload your artwork and instructions, and receive your finished files in the same place.",
  },
  {
    q: "How do I place an order and get my files?",
    a: "Open your client area, upload your artwork and add the details: size, fabric, placement, colors and file format. When the design is ready, you download it from your client area.",
  },
  ...(YEARLY_ENABLED
    ? [
        {
          q: "What is the difference between monthly and yearly billing?",
          a: `You get the same number of designs every month with both. Monthly plans are charged once a month. Yearly plans are charged once for the full 12 months and cost ${YEARLY_DISCOUNT_PERCENT}% less.`,
        },
      ]
    : []),
  {
    q: "Is my payment secure?",
    a: "Yes. You pay through a secure, encrypted checkout, and we never see or store your full card number.",
  },
  {
    q: "Will my plan renew automatically, and how do I cancel?",
    a: "Yes. Your plan renews automatically at the end of each billing period. To stop your plan, email orders@iniziosolutions.com before your next renewal date.",
  },
  {
    q: "Do plans cover both embroidery digitizing and vector art?",
    a: "Yes. Use your monthly designs for embroidery digitizing, vector art or a mix of the two. Custom patches are quoted separately.",
  },
  {
    q: "What design sizes are included? Can I order jacket backs?",
    a: "Every plan includes designs under 5 inches. Larger designs, such as jacket backs, are priced separately and added for each design. If you need them often, ask us for a custom plan.",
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
    a: "Use the custom plan form on this page and tell us roughly how many designs you need. We will send you a price.",
  },
];
