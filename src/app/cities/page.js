import { buildMetadata } from "@/lib/seo";
import Breadcrumbs from "@/app/components/ui/Breadcrumbs";
import Countries from "../components/Countries"
import SecondHero from "../components/SecondHero"

export const metadata = buildMetadata({
    title: "Explore Cities in USA, UK, Australia & New Zealand | Inizio Solutions",
    description: "Discover all major cities across the USA, UK, Australia, and New Zealand with Inizio Solutions. Find city-specific services, guides, and information in one place.",
    canonical: "https://www.iniziosolutions.com/cities",
});

export default function Cities() {
    return (
        <>
            <Breadcrumbs trail={[["Locations", "/cities"]]} />
            <SecondHero subheading=""
                headingone={"Our"}
                heading="Locations"
                description="We provide our services across multiple countries and cities, including the USA, UK, New Zealand, and Australia. Explore our presence in different locations and discover tailored digital solutions designed to meet the unique needs of businesses in each region." />
            <Countries />
        </>

    );
}