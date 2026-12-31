import Breadcrumbs from "@/app/components/ui/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { SAME_AS } from "@/lib/schema";
import Boxes from "../components/Boxes";
import ContactForm from "../components/ContactForm";
import MarqueeText from "../components/MarqueeText";
import SecondHero from "../components/SecondHero";
import ServiceBoxes from "../components/ServiceBoxes";
import ServiceContent from "../components/ServiceContent";


export const metadata = buildMetadata({
    title: "Top Quality Digitizing, Vector Art & Patch Services",
    description: "One partner for embroidery digitizing, vector art, custom patches, custom embroidery and caps. For shops, brands and teams. Free first order.",
    canonical: "https://www.iniziosolutions.com/services",
});

const serviceSchema =
{
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Embroidery Digitizing, Vector Art, Custom Patches & Custom Embroidery",
    "description": "Inizio Solutions provides expert vector art conversion, precision embroidery digitizing, and premium custom patches (embroidered, PVC, chenille, woven, leather) for apparel branding and printing.",
    "provider": {
        "@type": "Organization",
        "name": "Inizio Solutions",
        "url": "https://www.iniziosolutions.com",
        "logo": "https://www.iniziosolutions.com/assets/images/inizo-logo-removebg-preview.png",
        "sameAs": SAME_AS
    },
    "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Inizio Solutions Service Catalog",
        "itemListElement": [
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Embroidery Digitizing"
                }
            },

            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Vector Art Conversion"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Custom Patches"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Custom Embroidery"
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Blank and Embroidered Caps"
                }
            }
        ]
    },
    "areaServed": ["US", "GB", "CA", "AU", "150"]
}




export default function services() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema), }} />
            <Breadcrumbs trail={[["Services", "/services"]]} />
            <SecondHero subheading="Our Services" headingone={"Our"} heading="Services" description="We provide high-quality embroidery digitizing, vector art services, custom patches, and custom embroidery tailored to your needs. Every design is crafted with precision to ensure your brand looks sharp and professional. Our team focuses on fast turnaround, clean results, and complete customer satisfaction. Whether you need logo digitizing, vector redraws, or premium custom patches we’ve got you covered." />
            <ServiceBoxes />
            <ServiceContent />
            <MarqueeText />
            <Boxes />
            <ContactForm />
        </>
    )
}