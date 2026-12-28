import { money, planLabel } from "@/app/components/subscription/plans";
import { escapeHtml, sendMail } from "@/lib/mail";
import { isStripeSignature, stripe } from "@/lib/stripe";

// Stripe calls this for every paid invoice. On a new subscription's first one, the team gets the
// customer's details to set up the client area, and the customer gets a confirmation.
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

  try {
    await sendMail({
      to: process.env.EMAIL_TO,
      replyTo: email,
      subject: `New Subscriber – ${plan} – ${d.company}`,
      html: `
        <h3>New paid subscription</h3>
        <p>Please create this customer’s client area and email them their access.</p>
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
