import Breadcrumbs from "@/app/components/ui/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import SecondHero from "../components/SecondHero"
import PriceCard from "../components/PriceCard"
import PatchPricing from "../components/PatchPricing"
import Boxes from "../components/Boxes"
import Faqs from "../components/Faqs"
import Cta from "../components/Cta"

export const metadata = buildMetadata({
    title: "Embroidery Digitizing Prices from $8 | Inizio",
    description: "Left chest and cap digitizing from $8, jacket backs from $22, vector art from $12. Free first order under 6,000 stitches. See all prices.",
    canonical: "https://www.iniziosolutions.com/pricing",
});


export default function pricing() {
    return (
        <>
            <Breadcrumbs trail={[["Pricing", "/pricing"]]} />
            <SecondHero subheading="Our Pricing"
                headingone={"Our"}
                heading="Pricing"
                description="We believe that excellent quality and complete transparency are fundamental rights for every customer.
                 Here, you can view the fully detailed and competitive pricing for all Inizio Solutions services. Select the package
                  that best fits your requirements and budget without any hidden costs." />
            <PriceCard />
            <PatchPricing />
            <Boxes />
            <Faqs />
            <Cta />
        </>
    )
}
