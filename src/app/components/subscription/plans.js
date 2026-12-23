// Monthly plans. Used by the page, the request form, the JSON-LD and /api/subscription,
// so prices only ever need changing here.
export const PLANS = [
  { designs: 10, price: 70 },
  { designs: 20, price: 140 },
  { designs: 30, price: 200 },
  { designs: 50, price: 320 },
  { designs: 100, price: 600 },
];

// Regular left chest / cap price on /pricing, used for the savings figures.
export const SINGLE_PRICE = 8;

export const CUSTOM_PLAN = "custom";

export const perDesign = (p) => {
  const each = p.price / p.designs;
  return `$${Number.isInteger(each) ? each : each.toFixed(2)}`;
};

export const saving = (p) => p.designs * SINGLE_PRICE - p.price;

/** Label for a plan value ("10", "20"… or "custom"); null when it isn't a real plan. */
export function planLabel(value) {
  if (value === CUSTOM_PLAN) return "Custom volume (100+ designs/month)";
  const p = PLANS.find((x) => String(x.designs) === value);
  return p ? `${p.designs} designs/month – $${p.price}/month` : null;
}

export const SUBSCRIPTION_FAQS = [
  {
    q: "Do plans cover both embroidery digitizing and vector art?",
    a: "Yes. Use your monthly designs for embroidery digitizing, vector art or a mix of the two. Custom patches are quoted separately.",
  },
  {
    q: "How do I start a plan?",
    a: "Pick a plan and send the request form on this page. Our team replies by email to confirm your plan and arrange payment. Nothing is charged when you send the form.",
  },
  {
    q: "How do billing, renewal and cancellation work?",
    a: "Plans are priced per month in US dollars. We confirm your start date, renewal date and cancellation terms by email before you pay, so you can check everything first.",
  },
  {
    q: "Can I use my plan for jacket backs and complex artwork?",
    a: "Tell us in the form if you regularly need jacket backs, large designs or very detailed artwork. We will confirm how they count towards your plan before you pay.",
  },
  {
    q: "Are revisions free?",
    a: "Yes. If a file needs adjusting, we revise it for free.",
  },
  {
    q: "How fast will I get my designs?",
    a: "Standard delivery is 4–5 hours. Jacket backs and complex artwork can take longer. If a job is urgent, let us know when you send it.",
  },
  {
    q: "Which file formats do I get?",
    a: "DST, PES, EXP and the other formats embroidery machines use. Vector art comes in AI, EPS, SVG and PDF.",
  },
  {
    q: "What if I need more than 100 designs a month?",
    a: "Choose “Custom volume” in the form and tell us roughly how many designs you need. We will send you a price.",
  },
];
