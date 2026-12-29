import { DESIGN_SIZE, PLANS, billingPeriod, chargeCents } from "@/app/components/subscription/plans";
import { STATES, countryName } from "@/app/components/subscription/places";
import { isEmail } from "@/lib/mail";
import { portalPost, portalReady } from "@/lib/portal";
import { stripe, stripeReady } from "@/lib/stripe";

/** Finds the plan's price in Stripe, creating it the first time or after a price change in plans.js. */
async function priceId(plan, billing) {
  const key = `inizio_${plan.designs}_${billing}`;
  const amount = chargeCents(plan, billing);
  const found = await stripe(`prices?active=true&lookup_keys[]=${key}`);
  const match = found.data.find((p) => p.unit_amount === amount && p.currency === "usd");
  if (match) return match.id;

  const created = await stripe("prices", {
    currency: "usd",
    unit_amount: String(amount),
    "recurring[interval]": billing === "yearly" ? "year" : "month",
    "product_data[name]": `${plan.designs} designs per month, each ${DESIGN_SIZE}`,
    lookup_key: key,
    transfer_lookup_key: "true",
  });
  return created.id;
}

/** False when this email already has a plan. If the portal can't answer, the sale goes ahead. */
async function canSubscribe(email) {
  if (!portalReady()) return true;
  try {
    return (await portalPost("/subscriptions/check", { email })).can_subscribe;
  } catch (error) {
    console.error("PORTAL CHECK ERROR:", error);
    return true;
  }
}

// Creates the customer and an unpaid subscription, and returns the secret the checkout page
// needs to charge the card. Card details go straight from the browser to Stripe, never here.
// Once paid, /api/stripe-webhook creates the plan in the portal.
export async function POST(req) {
  let formData;
  try {
    formData = await req.formData();
  } catch {
    return Response.json({ error: "Invalid form data" }, { status: 400 });
  }

  const field = (key, max) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };

  const plan = PLANS.find((p) => String(p.designs) === field("plan", 10));
  const billing = billingPeriod(field("billing", 10));
  const email = field("email", 200);
  const contact = { name: field("name", 120), phone: field("phone", 40), company: field("company", 120) };
  const [street, city, state, zip, country] = [field("address", 200), field("city", 80), field("state", 80), field("zip", 20), field("country", 2)];
  const states = STATES[country];
  const stateOk = !states || states.some(([code]) => code === state);
  const address = [street, city, state, zip, countryName(country)].filter(Boolean).join(", ");

  if (!plan || !isEmail(email) || !stateOk || [...Object.values(contact), street, city, zip, countryName(country)].some((v) => !v)) {
    return Response.json({ error: "Please check your details and fill in every field." }, { status: 400 });
  }

  if (!stripeReady()) {
    console.error("CHECKOUT: STRIPE_SECRET_KEY is not set");
    return Response.json({ error: "Card payment isn’t available right now. Please email orders@iniziosolutions.com to subscribe." }, { status: 503 });
  }

  if (!(await canSubscribe(email))) {
    return Response.json({ error: "This email can’t start a new plan, usually because it already has one. Your card wasn’t charged. To change your plan, email orders@iniziosolutions.com." }, { status: 409 });
  }

  try {
    const price = await priceId(plan, billing);
    const customer = await stripe("customers", {
      email,
      name: contact.name,
      phone: contact.phone,
      "address[line1]": street,
      "address[city]": city,
      "address[state]": state,
      "address[postal_code]": zip,
      "address[country]": country,
      "metadata[company]": contact.company,
    });
    const subscription = await stripe("subscriptions", {
      customer: customer.id,
      "items[0][price]": price,
      payment_behavior: "default_incomplete",
      "payment_settings[payment_method_types][0]": "card",
      "payment_settings[save_default_payment_method]": "on_subscription",
      "billing_mode[type]": "flexible",
      "expand[0]": "latest_invoice.confirmation_secret",
      "metadata[plan]": String(plan.designs),
      "metadata[billing]": billing,
      "metadata[name]": contact.name,
      "metadata[phone]": contact.phone,
      "metadata[company]": contact.company,
      "metadata[address]": address,
    });
    return Response.json({ clientSecret: subscription.latest_invoice.confirmation_secret.client_secret });
  } catch (error) {
    console.error("CHECKOUT ERROR:", error);
    return Response.json({ error: "The payment couldn’t be started, and your card wasn’t charged. Please try again, or email orders@iniziosolutions.com." }, { status: 502 });
  }
}
