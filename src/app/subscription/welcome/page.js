import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { stripe, stripeReady } from "@/lib/stripe";
import StatusPage from "../../components/ui/StatusPage";
import TrackConversion from "../../components/TrackConversion";

export const metadata = {
    ...buildMetadata({
        title: "Welcome | Inizio Solutions",
        description: "Your Inizio Solutions plan.",
        canonical: "https://www.iniziosolutions.com/subscription/welcome",
    }),
    robots: { index: false },
};

/** Asks Stripe how the payment ended: "paid" (with the amount in cents), "failed" or "unknown". */
async function paymentResult(id) {
    if (!stripeReady() || typeof id !== "string" || !/^pi_\w+$/.test(id)) return { result: "unknown" };
    try {
        const { status, amount } = await stripe(`payment_intents/${id}`);
        if (status === "succeeded") return { result: "paid", cents: amount };
        return { result: status === "requires_payment_method" || status === "canceled" ? "failed" : "unknown" };
    } catch (error) {
        console.error("WELCOME PAGE ERROR:", error);
        return { result: "unknown" };
    }
}

export default async function Welcome({ searchParams }) {
    const { payment_intent } = await searchParams; // added by Stripe
    const { result, cents } = await paymentResult(payment_intent);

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
        <>
        <TrackConversion paymentId={payment_intent} cents={cents} />
        <StatusPage
            icon="✓"
            title="Your plan"
            highlight="is active!"
            actions={<Link href="/" className="iz-btn iz-btn--ink">Back to home</Link>}
        >
            Thank you for subscribing. We’re emailing you your login details for your client area, where you place your orders. If you have any questions, email us at orders@iniziosolutions.com.
        </StatusPage>
        </>
    );
}
