import Breadcrumbs from "@/app/components/ui/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { SAME_AS, faqPage } from "@/lib/schema";
import { DIGITIZING_FAQS } from "@/app/components/faqs/faqData";
import PortfolioSec from "@/app/components/PortfolioSec";
import ContentOne from "../../components/ContentOne";
import InnerHero from "../../components/InnerHero";
import Cta from "@/app/components/Cta";
import Boxes from "@/app/components/Boxes";
import Faqs from "@/app/components/Faqs";
import ContactForm from "@/app/components/ContactForm";


export const metadata = buildMetadata({
    title: "Vector Art Conversion: AI, EPS & SVG | Inizio",
    description: "Manual raster-to-vector redraws in AI, EPS, SVG & PDF for screen printing, DTF, vinyl and engraving. Fast turnaround and your first order free.",
    canonical: "https://www.iniziosolutions.com/services/vector-art",
});

const vectorSchema =
{
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Vector Art Conversion",
    "description": "Professional vector art conversion, raster to vector tracing, and print-ready vector file preparation for screen printing, DTG/DTF, signage, vinyl cutting and large format printing.",
    "provider": {
        "@type": "Organization",
        "name": "Inizio Solutions",
        "url": "https://www.iniziosolutions.com",
        "logo": "https://www.iniziosolutions.com/assets/images/inizo-logo-removebg-preview.png",
        "sameAs": SAME_AS
    },
    "serviceType": "Vector Art & Raster to Vector Conversion",
    "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.6", "reviewCount": "23", "bestRating": "5" },

    "areaServed": ["US", "GB", "CA", "AU", "150"],
    "offers": {
        "@type": "Offer",
        "url": "https://www.iniziosolutions.com/services/vector-art",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock",
        "eligibleRegion": ["US", "GB", "CA", "AU", "150"]
    }
}

const faqsSchema = faqPage(DIGITIZING_FAQS);

export default function vector() {


    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(vectorSchema), }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqsSchema), }} />

            <Breadcrumbs trail={[["Services", "/services"], ["Vector Art Conversion", "/services/vector-art"]]} />
            <InnerHero subheading="Vector Art Conversion" headingone={"Vector Art"} headingtwo="Conversion" paragraph="Convert any low-resolution image into a crisp,
             scalable vector file. Our manual raster-to-vector conversion ensures print-ready artwork (AI, EPS, PDF) for all your 
             printing and engraving needs."/>
            <ContentOne subheading={"Inizio Solutions"}
                headingone={"High-Quality"}
                headingtwo={"Vector Art"}
                headingthree={"Conversion Services - Scalable & Print-Ready."}
                paraone={"Get your artwork transformed into high-resolution, fully editable vector files designed for professional printing and branding. We specialize in converting pixelated images, rough scans, and low-quality logos into smooth, fully scalable vector graphics with enhanced clarity and sharp detail. Every vector file is crafted to be 100% print-ready, making it ideal for screen printing, DTF/DTG, sublimation, vinyl cutting, laser engraving, and large-format printing."}
                paratwo={
                    <>
                        We deliver production-ready files in {" "}<strong>EPS, AI, PDF, SVG, JPEG, and PNG </strong>{" "} formats to fit seamlessly into your workflow. Our team focuses on maintaining design accuracy while improving sharpness, balance, and print quality. Ideal for apparel brands, print shops, marketing teams, and custom merchandise businesses, our vector art ensures consistent, high-quality results every time even from low-resolution or blurry source images.
                    </>
                }
                imgpath={"/assets/images/portfolio/two-vector.png"}
            />

            <PortfolioSec subheading={"Best solution we offer you"} heading={"Our Vector Art Work."} type="vector-art" />
            <Cta />
            <Boxes />
            <Faqs />
            <ContactForm />
        </>
    )
}