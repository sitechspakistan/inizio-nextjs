import Breadcrumbs from "@/app/components/ui/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import PageHero from "../components/ui/PageHero";
import FaqList from "../components/ui/FaqList";
import { Reviews } from "../components/home/HomeSections";
import { PlanProvider } from "../components/subscription/PlanContext";
import PlanPicker from "../components/subscription/PlanPicker";
import PlanCards from "../components/subscription/PlanCards";
import SubscribeForm from "../components/subscription/SubscribeForm";
import { PLANS, SUBSCRIPTION_FAQS, YEARLY_ENABLED, yearlyTotal } from "../components/subscription/plans";

const URL = "https://www.iniziosolutions.com/subscription";

export const metadata = buildMetadata({
    title: "Monthly Embroidery Digitizing Plans from $70 | Inizio",
    description: "Monthly embroidery digitizing and vector art plans: 10 designs for $70 up to 100 for $600. From $6 per design, with free revisions and fast delivery.",
    canonical: URL,
});

const INCLUDED = [
    { title: "Your own client area", body: "Place every order and receive all your files in one private account." },
    { title: "Digitizing and vector art", body: "Use your designs, each under 5″, for hand-digitized embroidery files, vector art or a mix of both." },
    { title: "Free revisions", body: "If a file needs adjusting, we fix it at no extra cost." },
    { title: "Fast delivery", body: "Standard delivery in 4–5 hours. Complex artwork can take longer." },
    { title: "The formats you need", body: "DST, PES, EXP and more for your machine. AI, EPS, SVG and PDF for print." },
    { title: "Support 24/7", body: "Reach our team by email, phone or chat whenever you’re working." },
];

const offer = (name, price, billingDuration) => ({
    "@type": "Offer",
    name,
    url: URL,
    price,
    priceCurrency: "USD",
    priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "USD", billingDuration },
});

const schema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Service",
            name: "Monthly Embroidery Digitizing & Vector Art Plans",
            serviceType: "Embroidery digitizing and vector art",
            url: URL,
            provider: { "@type": "Organization", name: "Inizio Solutions, LLC", url: "https://www.iniziosolutions.com" },
            offers: PLANS.flatMap((p) => [
                offer(`${p.designs} designs under 5 inches per month, billed monthly`, p.price, "P1M"),
                ...(YEARLY_ENABLED ? [offer(`${p.designs} designs under 5 inches per month, billed yearly`, yearlyTotal(p), "P1Y")] : []),
            ]),
        },
        {
            "@type": "FAQPage",
            mainEntity: SUBSCRIPTION_FAQS.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
        },
    ],
};

export default function Subscription() {
    return (
        <PlanProvider>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <Breadcrumbs trail={[["Subscriptions", "/subscription"]]} />
            <PageHero
                crumb="Subscriptions"
                title="Monthly digitizing plans"
                highlight="from $70"
                description="For embroidery shops, print shops and apparel decorators with regular work. Get 10 to 100 embroidery or vector designs a month at one fixed price."
                aside={<PlanPicker />}
            />
            <PlanCards />
            <section className="iz-root iz-container iz-section">
                <div className="iz-two-col">
                    <div className="iz-section-head">
                        <span className="iz-eyebrow">What you get</span>
                        <h2>Included in every plan</h2>
                    </div>
                    <dl className="iz-included">
                        {INCLUDED.map((f) => (
                            <div key={f.title}>
                                <dt>{f.title}</dt>
                                <dd>{f.body}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>
            <SubscribeForm />
            <Reviews />
            <FaqList eyebrow="FAQs" title="Questions about monthly plans" items={SUBSCRIPTION_FAQS} />
        </PlanProvider>
    );
}
