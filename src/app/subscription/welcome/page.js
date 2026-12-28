import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { stripe, stripeReady } from "@/lib/stripe";
import StatusPage from "../../components/ui/StatusPage";

export const metadata = {
    ...buildMetadata({
        title: "Welcome | Inizio Solutions",
        description: "Your Inizio Solutions plan.",
        canonical: "https://iniziosolutions.com/subscription/welcome",
    }),
    robots: { index: false },
};

/** Asks Stripe how the payment ended: "paid", "failed" or "unknown". */
async function paymentResult(id) {
    if (!stripeReady() || typeof id !== "string" || !/^pi_\w+$/.test(id)) return "unknown";
    try {
        const { status } = await stripe(`payment_intents/${id}`);
        if (status === "succeeded") return "paid";
        return status === "requires_payment_method" || status === "canceled" ? "failed" : "unknown";
    } catch (error) {
        console.error("WELCOME PAGE ERROR:", error);
        return "unknown";
    }
}

export default async function Welcome({ searchParams }) {
    const { payment_intent } = await searchParams; // added by Stripe
    const result = await paymentResult(payment_intent);

    if (result === "failed") {
        return (
            <StatusPage
                icon="!"
                title="Your payment"
                highlight="didn’t go through"
                actions={<Link href="/subscription" className="iz-btn iz-btn--ink">Choose a plan again</Link>}
            >
                Your plan hasn’t started. Please try again with the same card or another one. If you need help, email
                orders@iniziosolutions.com or call +1 (302) 779-1338.
            </StatusPage>
        );
    }

    if (result !== "paid") {
        return (
            <StatusPage
                icon="…"
                title="We couldn’t confirm"
                highlight="your payment yet"
                actions={<Link href="/subscription" className="iz-btn iz-btn--ink">Back to plans</Link>}
            >
                If you have just paid, please don’t pay again. You’ll get an email as soon as your payment is confirmed. If you have a
                question, email orders@iniziosolutions.com or call +1 (302) 779-1338.
            </StatusPage>
        );
    }

    return (
        <StatusPage
            icon="✓"
            title="Your plan"
            highlight="is active!"
            actions={<Link href="/" className="iz-btn iz-btn--ink">Back to home</Link>}
        >
            Thank you for subscribing. We’re setting up your client area and will email you the access, so you can place your orders
            there. If you have any questions, email us at orders@iniziosolutions.com.
        </StatusPage>
    );
}
