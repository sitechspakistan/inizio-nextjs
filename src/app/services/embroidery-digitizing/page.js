import Breadcrumbs from "@/app/components/ui/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { SAME_AS, faqPage } from "@/lib/schema";
import { DIGITIZING_FAQS } from "@/app/components/faqs/faqData";
import InnerHero from "../../components/InnerHero";
import ContentOne from "../../components/ContentOne";
import PortfolioSec from "../../components/PortfolioSec";
import CTA from "../../components/Cta";
import Boxes from "../../components/Boxes";
import ContentTwo from "../../components/ContentTwo";
import FaqsDigitizing from "@/app/components/faqs/FaqsDigitizing";
import ContactForm from "../../components/ContactForm";


export const metadata = buildMetadata({
    title: "Embroidery Digitizing Services: DST & PES | Inizio",
    description: "Hand-digitized DST, PES & EXP files for caps, left chest, jackets and patches. Clean stitch-outs, free edits, rush available. First order free.",
    canonical: "https://www.iniziosolutions.com/services/embroidery-digitizing",
});

const digitizingSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Embroidery Digitizing",
    "description": "Professional embroidery digitizing with smooth pathing, precise stitch flow, balanced density and high-quality results for caps, jackets, patches, uniforms and promotional apparel.",

    "provider": {
        "@type": "Organization",
        "name": "Inizio Solutions",
        "url": "https://www.iniziosolutions.com",
        "logo": "https://www.iniziosolutions.com/assets/images/inizo-logo-removebg-preview.png",
        "sameAs": SAME_AS
    },

    "serviceType": "Embroidery Digitizing Services",
    "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.6", "reviewCount": "23", "bestRating": "5" },

    "areaServed": [
        "US",
        "GB",
        "CA",
        "AU",
        "150"
    ],

    "offers": {
        "@type": "Offer",
        "url": "https://www.iniziosolutions.com/services/embroidery-digitizing",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock",
        "eligibleRegion": [
            "US",
            "GB",
            "CA",
            "AU",
            "150"
        ]
    }
}

const faqsSchema = faqPage(DIGITIZING_FAQS);


export default function Digitizing() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(digitizingSchema), }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqsSchema), }} />


            <Breadcrumbs trail={[["Services", "/services"], ["Embroidery Digitizing", "/services/embroidery-digitizing"]]} />
            <InnerHero subheading="Embroidery Digitizing" headingone={"Embroidery"} headingtwo="Digitizing"
                paragraph="Get your designs stitch-ready with our expert embroidery digitizing service. We convert any logo or artwork into 
            DST, PES files with perfect stitch quality and fast turnaround, ensuring flawless machine embroidery." />


            <ContentOne subheading={"Best solution we offer you"} headingone={"Premium"} headingtwo={"Embroidery Digitizing"} headingthree={"Services - Accurate, Clean & Production-Ready"}
                paraone={"Our professional embroidery digitizing services ensure your artwork is converted into clean, precise, and production-ready stitch files. We focus on smooth pathing, balanced density, and flawless stitch flow to reduce thread breaks and ensure perfect results on every fabric type - whether it’s hats, jackets, shirts, or specialty garments."}
                paratwo={"From logos and monograms to complex illustrations, our team ensures accuracy, fast turnaround, and top-tier quality. Whether you’re a small business, apparel brand, or large embroidery shop, we provide reliable digitizing that enhances stitch quality, reduces production time, and ensures a professional embroidered finish every single time."}
                imgpath={"/assets/images/portfolio/machine.jpg"} />



            <PortfolioSec subheading="Best Solution We Offer you" heading="Our Embroidery Digitizing Work" type="digitizing" />
            <CTA />
            <Boxes />
            <ContentTwo />
            <FaqsDigitizing />
            <ContactForm />

        </>
    )
}