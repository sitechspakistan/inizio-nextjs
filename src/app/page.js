import { getAgents } from "@/lib/portal";
import { isNewYear } from "@/lib/newYear";
import { buildMetadata } from "@/lib/seo";
import HomeHero from "./components/home/HomeHero";
import HowItWorks from "./components/home/HowItWorks";
import ServicesTabs from "./components/home/ServicesTabs";
import AutoVsManual from "./components/home/AutoVsManual";
import UsaShops from "./components/home/UsaShops";
import HomeFaq from "./components/home/HomeFaq";
import { WhyUs, HomePortfolio, Reviews, Pricing, CtaBand } from "./components/home/HomeSections";
import { HOME_FAQS } from "./components/home/faqData";


export const metadata = buildMetadata({
    title: "Top Quality Embroidery Digitizing & Vector Art Services",
    description: "Hand-digitized embroidery files from $8, vector art and custom patches for decorators and print shops. Fast turnaround. First order free. Get a quote.",
    canonical: "https://www.iniziosolutions.com",
});

const homeSchema = {

  "@context": "https://schema.org",
  "@graph": [

    {
      "@type": "Organization",
      "name": "Inizio Solutions, LLC",
      "description": "Inizio Solutions provides professional embroidery digitizing, vector art, and design services with fast turnaround and premium quality.",
      "url": "https://www.iniziosolutions.com",
      "logo": "https://www.iniziosolutions.com/assets/images/inizo-logo-removebg-preview.png",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "131 Continental Dr Ste 305",
        "addressLocality": "Newark",
        "addressRegion": "DE",
        "postalCode": "19713",
        "addressCountry": "US"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+1 (302) 779-1338",
        "contactType": "customer service",
        "areaServed": [
          { "@type": "Country", "name": "United States" },
          { "@type": "Country", "name": "Canada" },
          { "@type": "Country", "name": "United Kingdom" },
          { "@type": "Country", "name": "Australia" }
        ],
        "availableLanguage": "en",
        "email": "orders@iniziosolutions.com"
      },
      "sameAs": [
        "https://www.facebook.com/iniziosolutionsllc",
        "https://www.instagram.com/iniziosolutions"
      ]
    },

    {
      "@type": "Service",
      "serviceType": "Apparel Branding Services",
      "name": "Expert Embroidery Digitizing, Vector Art, and Custom Patches",
      "description": "Inizio Solutions provides high-quality custom embroidery digitizing, raster to vector art conversion, and custom patch manufacturing with fast turnaround for apparel brands and businesses.",
      "provider": {
        "@type": "Organization",
        "name": "Inizio Solutions, LLC",
        "url": "https://www.iniziosolutions.com"
      },
      "areaServed": {
        "@type": "Country",
        "name": "United States"
      },
      "offers": {
        "@type": "Offer",
        "priceCurrency": "USD",
        "priceSpecification": {
          "@type": "CompoundPriceSpecification",
          "priceType": "Estimate",
          "priceComponent": {
            "@type": "UnitPriceSpecification",
            "unitText": "Per Service"
          }
        }
      }
    }
  ]
}



const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": HOME_FAQS.map((f) => ({
    "@type": "Question",
    "name": f.q,
    "acceptedAnswer": { "@type": "Answer", "text": f.a },
  })),
};

export const revalidate = 3600; // so the New Year greeting goes away by itself

export default async function Home() {
  const agents = await getAgents();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema), }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema), }} />

      <HomeHero agents={agents} newYear={isNewYear()} />
      <HowItWorks />
      <ServicesTabs />
      <AutoVsManual />
      <WhyUs />
      <HomePortfolio />
      <Reviews />
      <Pricing />
      <UsaShops />
      <HomeFaq />
      <CtaBand />
    </>
  );
}
