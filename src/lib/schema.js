// Shared pieces of structured data (JSON-LD) for search engines.
import { TRUSTPILOT } from "@/app/components/home/reviewsData";

export const SITE = "https://www.iniziosolutions.com";
export const LOGO = `${SITE}/assets/images/inizo-logo-removebg-preview.png`;

// The company's official profiles.
export const SAME_AS = [
  "https://www.facebook.com/iniziosolutionsllc/",
  "https://www.instagram.com/iniziosolutions/",
  "https://www.linkedin.com/company/iniziosolutions/",
  "https://x.com/Iniziosolutions",
  "https://www.behance.net/iniziosolutionsllc",
  TRUSTPILOT.url,
];

/** FAQPage data from the same list the page shows. items: [{ q, a }] */
export const faqPage = (items) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
