import { buildMetadata } from "@/lib/seo";
import PageHero from "../../components/ui/PageHero";
import { PlanProvider } from "../../components/subscription/PlanContext";
import CheckoutForm from "../../components/subscription/CheckoutForm";
import { PLANS, billingPeriod } from "../../components/subscription/plans";

export const metadata = {
    ...buildMetadata({
        title: "Checkout: Monthly Digitizing Plans | Inizio",
        description: "Enter your details and subscribe to a monthly embroidery digitizing plan.",
        canonical: "https://www.iniziosolutions.com/subscription/checkout",
    }),
    robots: { index: false },
};

export default async function Checkout({ searchParams }) {
    const { plan, billing } = await searchParams;
    const chosen = PLANS.some((p) => String(p.designs) === plan) ? plan : undefined;

    return (
        <PlanProvider initialPlan={chosen} initialBilling={billingPeriod(billing)}>
            <PageHero
                crumb="Checkout"
                title="Start your"
                highlight="plan"
                description="Fill in your details and pay by card. We then email you the login details for your client area."
            />
            <CheckoutForm stripeKey={process.env.STRIPE_PUBLISHABLE_KEY} />
        </PlanProvider>
    );
}
