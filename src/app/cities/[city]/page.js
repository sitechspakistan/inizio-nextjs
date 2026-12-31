import Breadcrumbs from "@/app/components/ui/Breadcrumbs";
import Hero from "../../components/Hero"
import ContentFour from "../../components/ContentFour"
import Counters from "../../components/Counters"
import PortfolioSec from "../../components/PortfolioSec"
import Testimonials from "../../components/Testimonials"
import Cta from "../../components/Cta"
import FaqsDigitizing from "../../components/faqs/FaqsDigitizing"

export async function generateMetadata({ params }) {
  const { city } = await params;

  const cityName = city.split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return {
    title: `Embroidery Digitizing in ${cityName} | Inizio Solutions, LLC`,
    description: `Professional embroidery digitizing services in ${cityName}. Inizio Solutions delivers production-ready stitch files with fast turnaround and expert support.`,
    alternates: {
      canonical: `https://www.iniziosolutions.com/cities/${city}`,
    },
    metadataBase: new URL("https://www.iniziosolutions.com"),

    openGraph: {
      title: `Embroidery Digitizing in ${cityName} | Inizio Solutions, LLC`,
      description: `Professional embroidery digitizing services in ${cityName}. Inizio Solutions delivers production-ready stitch files with fast turnaround and expert support.`,
      url: `https://www.iniziosolutions.com/cities/${city}`,
      siteName: "Inizio Solutions",
      images: [
        {
          url: "https://www.iniziosolutions.com/assets/images/open-graph.jpg",
          width: 1200,
          height: 630,
          alt: "Inizio Solutions Logo",
        },
      ],
      type: "website",
    },
  };
}



export default async function CityPage({ params }) {

  const { city } = await params
  const cityName = city.
    split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const citySchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `Embroidery Digitizing & Vector Art Services in ${cityName}`,
    "description": `Professional embroidery digitizing and vector art services available in ${cityName}`,
    "provider": {
      "@type": "Organization",
      "name": "Inizio Solutions",
      "url": "https://www.iniziosolutions.com"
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
        }
      ]
    },
    "areaServed": {
      "@type": "Country",
      "name": "United States"
    },

    "url": `https://www.iniziosolutions.com/cities/${city}`


  }




  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(citySchema), }} />

      <Breadcrumbs trail={[["Locations", "/cities"], [cityName, `/cities/${city}`]]} />
      <Hero heading={`Top-Rated Embroidery Digitizing Experts in`} headingone={` ${cityName}`}
        paragraph={`Inizio Solutions provides embroidery digitizing for businesses in ${cityName}. Our expert team optimizes your designs for any fabric and sends you smooth, machine-ready files that make your brand stand out.`}
      />
      <ContentFour heading={`10+ Years of Excellence in Embroidery Digitizing in`} headingone={`${cityName}`}
        para={`Inizio Solutions is not just a service provider; we are a dynamic team of creative designers and digitizing experts. With 10+ years of industry experience, we have helped businesses in ${cityName} achieve flawless branding through precision-driven embroidery digitizing. Our mission is to provide local businesses with machine-ready files that ensure smooth production and high-quality results every time.`}

      />
      <Counters />
      <PortfolioSec subheading={"Our Portfolio"} heading={"work we're proud to share."} type="mix-img" />
      <Testimonials />
      <Cta />
      <FaqsDigitizing />
    </>
  )
}