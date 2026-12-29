import { money, planLabel } from "@/app/components/subscription/plans";
import { escapeHtml, sendMail } from "@/lib/mail";
import { portal, portalPost, portalReady } from "@/lib/portal";
import { isStripeSignature, stripe } from "@/lib/stripe";

/** Creates the customer and active plan in the portal, which emails the login details. Safe to repeat. */
async function saveInPortal(d, invoice, subscriptionId) {
  const plans = await portal("/subscription-plans", { cache: "no-store" });
  const plan = plans.find((p) => String(p.designs_per_month) === d.plan);
  if (!plan) {
    const error = new Error(`The portal has no active plan with ${d.plan} designs.`);
    error.status = 422;
    throw error;
  }
  const saved = await portalPost("/subscriptions", {
    name: d.name,
    email: invoice.customer_email,
    phone: d.phone,
    company: d.company,
    plan_id: plan.id,
    billing_cycle: d.billing,
    amount_paid: invoice.amount_paid / 100,
    stripe_subscription_id: subscriptionId,
    stripe_invoice_id: invoice.id,
  });
  return saved.subscription_number;
}

// Stripe calls this for every paid invoice. On a new subscription's first one, the plan is created in
// the portal and the team is told. Renewals go from Stripe straight to the portal's own webhook.
export async function POST(req) {
  const body = await req.text();
  if (!isStripeSignature(body, req.headers.get("stripe-signature"), process.env.STRIPE_WEBHOOK_SECRET)) {
    return Response.json({ error: "Invalid signature" }, { status: 400 });
  }

  const event = JSON.parse(body);
  const invoice = event.data?.object;
  if (event.type !== "invoice.paid" || invoice.billing_reason !== "subscription_create") {
    return Response.json({ received: true }); // renewals and everything else
  }

  // Webhooks on older Stripe API versions keep the id in invoice.subscription.
  const subscriptionId = invoice.parent?.subscription_details?.subscription || invoice.subscription;
  let d;
  try {
    d = subscriptionId ? (await stripe(`subscriptions/${subscriptionId}`)).metadata : {};
  } catch (error) {
    console.error("SUBSCRIPTION LOOKUP ERROR:", error);
    return Response.json({ error: "Lookup failed" }, { status: 500 }); // Stripe will try again later
  }
  if (!d.plan || !d.company) {
    return Response.json({ received: true }); // not from our checkout page, e.g. a payment link
  }

  const plan = planLabel(d.plan, d.billing) || `${d.plan} designs/month`;
  const email = invoice.customer_email || "";
  const paid = money(invoice.amount_paid / 100);

  let number = "";
  let problem = "The portal is not connected (PORTAL_API_URL or PORTAL_API_KEY is missing).";
  if (portalReady()) {
    try {
      number = await saveInPortal(d, invoice, subscriptionId);
    } catch (error) {
      console.error("PORTAL SUBSCRIPTION ERROR:", error);
      if (error.status !== 422) {
        return Response.json({ error: "Portal failed" }, { status: 500 }); // Stripe will try again later
      }
      problem = error.message; // trying again won't help, so the team has to step in
    }
  }

  try {
    await sendMail({
      to: process.env.EMAIL_TO,
      replyTo: email,
      subject: `${number ? `New Subscriber ${number}` : "ACTION NEEDED: New Subscriber"} – ${plan} – ${d.company}`,
      html: `
        <h3>New paid subscription</h3>
        ${number
          ? `<p>The plan is active in the portal as <strong>${escapeHtml(number)}</strong>, and the portal emails the customer their login details.</p>`
          : `<p><strong>This customer has paid, but the portal could not create their plan.</strong> Please add it by hand and send them their access. Reason: ${escapeHtml(problem)}</p>`}
        <p><strong>Plan:</strong> ${escapeHtml(plan)}</p>
        <p><strong>Paid today:</strong> ${paid}</p>
        <p><strong>Name:</strong> ${escapeHtml(d.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(d.phone)}</p>
        <p><strong>Company:</strong> ${escapeHtml(d.company)}</p>
        <p><strong>Company address:</strong> ${escapeHtml(d.address)}</p>
        <p><strong>Stripe subscription:</strong> ${escapeHtml(subscriptionId)}</p>
      `,
    });
  } catch (error) {
    console.error("SUBSCRIBER EMAIL ERROR:", error);
    return Response.json({ error: "Email failed" }, { status: 500 }); // Stripe will try again later
  }

  if (number) return Response.json({ received: true }); // the portal emails the customer

  try {
    await sendMail({
      to: email,
      replyTo: process.env.EMAIL_TO,
      subject: "Your Inizio Solutions plan is active",
      html: `
        <p>Hi ${escapeHtml(d.name)},</p>
        <p>Thank you for subscribing. We received your payment of ${paid} for <strong>${escapeHtml(plan)}</strong>.</p>
        <p>We are now setting up your client area. We will email your access to this address, and you can then place your orders there.</p>
        <p>Questions? Reply to this email or call +1 (302) 779-1338.</p>
        <p>Inizio Solutions</p>
      `,
    });
  } catch (error) {
    // Don't fail the webhook here: a retry would send the team a second copy.
    console.error("CUSTOMER CONFIRMATION EMAIL ERROR:", error);
  }

  return Response.json({ received: true });
}
