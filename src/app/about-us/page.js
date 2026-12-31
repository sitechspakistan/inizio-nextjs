import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import PageHero from "../components/ui/PageHero";
import FaqList from "../components/ui/FaqList";
import InfoCards from "../components/ui/InfoCards";
import { CtaBand, Reviews } from "../components/home/HomeSections";
import { TRUSTPILOT } from "../components/home/reviewsData";

const URL = "https://www.iniziosolutions.com/about-us";

export const metadata = buildMetadata({
  title: "About Us: Embroidery Digitizing Since 2015 | Inizio",
  description: "Inizio Solutions has provided embroidery digitizing, vector art and custom patches to US shops and brands since 2015. See who we are and how we work.",
  canonical: URL,
});

// Tells search engines who the company is, using the same details as the footer.
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.iniziosolutions.com/#organization",
      name: "Inizio Solutions",
      legalName: "Inizio Solutions, LLC",
      url: "https://www.iniziosolutions.com",
      logo: "https://www.iniziosolutions.com/assets/images/inizo-logo-removebg-preview.png",
      foundingDate: "2015",
      email: "orders@iniziosolutions.com",
      telephone: "+1-302-779-1338",
      address: {
        "@type": "PostalAddress",
        streetAddress: "131 Continental Dr Ste 305",
        addressLocality: "Newark",
        addressRegion: "DE",
        postalCode: "19713",
        addressCountry: "US",
      },
      sameAs: [
        "https://www.facebook.com/iniziosolutionsllc/",
        "https://www.instagram.com/iniziosolutions/",
        "https://www.linkedin.com/company/iniziosolutions/",
        "https://x.com/Iniziosolutions",
        "https://www.behance.net/iniziosolutionsllc",
        TRUSTPILOT.url,
      ],
    },
    { "@type": "AboutPage", url: URL, name: "About Inizio Solutions", about: { "@id": "https://www.iniziosolutions.com/#organization" } },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.iniziosolutions.com" },
        { "@type": "ListItem", position: 2, name: "About Us", item: URL },
      ],
    },
  ],
};

const STATS = [
  { value: "2015", label: "Working since" },
  { value: "10K+", label: "Projects delivered" },
  { value: "4–5 hrs", label: "Usual time for digital files" },
  { value: `${TRUSTPILOT.score} / 5`, label: `${TRUSTPILOT.count} Trustpilot reviews` },
];

const SERVICES = [
  { href: "/services/embroidery-digitizing", name: "Embroidery digitizing", text: "Your logo turned into a stitch file for your machine" },
  { href: "/services/vector-art", name: "Vector art", text: "Blurry or low-quality artwork redrawn for print" },
  { href: "/services/custom-patches", name: "Custom patches", text: "Embroidered, woven, PVC, leather and more, from 50 pieces" },
  { href: "/services/custom-embroidery", name: "Custom embroidery", text: "Your logo stitched on shirts, jackets, hoodies and bags" },
  { href: "/caps", name: "Caps", text: "Blank caps, or caps embroidered with your logo" },
];

const EXPECT = [
  { title: "A price before you commit", body: "Quotes are free, and you can ask for as many as you need. You know the cost before we start." },
  { title: "Files for your machine", body: "DST is our standard format. If your machine needs something else, tell us and we’ll send that instead." },
  { title: "Free revisions", body: "If a file doesn’t stitch the way you expected, tell us what’s wrong and we’ll adjust it." },
  { title: "A free first order", body: "Your first design under 6,000 stitches is free, so you can judge our work on a real job." },
];

const FAQS = [
  { q: "Where is Inizio Solutions based?", a: "Our company address is 131 Continental Dr Ste 305, Newark, DE 19713, USA. Orders are placed online, and digital files are sent to you electronically." },
  { q: "Who do you work with?", a: "Embroidery shops, print shops, clothing brands, clubs, schools and businesses. You’re welcome whether you need one logo or regular work every week." },
  { q: "How long have you been in business?", a: "We’ve been working with embroidery and print customers in the USA since 2015." },
  { q: "How do I contact you?", a: "Call +1 (302) 779-1338, email orders@iniziosolutions.com, or use the order form. You can ask for a quote at any time." },
];

export default function AboutUs() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <PageHero
        crumb="About Us"
        title="About"
        highlight="Inizio Solutions"
        description="We turn logos into embroidery files, print-ready artwork, patches and embroidered gear for shops and brands across the USA."
        aside={<img className="iz-phero__photo" src="/assets/images/caps/work-grandview.webp" alt="Three black trucker caps embroidered with the GrandView LLC logo" />}
      >
        <div className="iz-split__actions">
          <Link href="/place-an-order" className="iz-btn iz-btn--ink">Get a free quote</Link>
          <Link href="/our-team" className="iz-btn iz-btn--outline">Meet our team</Link>
        </div>
      </PageHero>

      <section className="iz-root iz-container iz-section">
        <div className="iz-patchinfo">
          <div className="iz-patchinfo__copy iz-reveal">
            <h2 className="iz-h2">Who we are</h2>
            <p>
              Inizio Solutions has been helping embroidery and print businesses since 2015. Our core work is{" "}
              <Link href="/services/embroidery-digitizing" className="iz-link">embroidery digitizing</Link>, the step that turns
              a picture into instructions a machine can stitch.
            </p>
            <p>
              We also redraw artwork as vectors, make custom patches, embroider clothing, and supply blank and embroidered caps. That means
              one team can take your logo from a rough image to a finished product.
            </p>
            <p>
              Good digitizing isn’t automatic. A design for a cap needs different stitching from the same design on a towel or a
              jacket back, so we ask where it’s going before we start.
            </p>
          </div>
          <img className="iz-aboutphoto iz-reveal" src="/assets/images/home/patch-embroidered-c47.webp" alt="Embroidered 316th Troop Carrier Group patches, National War Plane Museum" loading="lazy" />
        </div>
      </section>

      <section className="iz-root iz-container" aria-label="Inizio Solutions in numbers">
        <div className="iz-statsband">
          {STATS.map((s, i) => (
            <div key={s.label} className="iz-reveal" style={{ "--d": i }}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="iz-root iz-container iz-section iz-aboutservices">
        <h2 className="iz-h2 iz-tiles__head">What we do</h2>
        <div className="iz-patchlinks">
          {SERVICES.map((s) => (
            <Link key={s.href} href={s.href}>
              <strong>{s.name}</strong>
              <span>{s.text}</span>
            </Link>
          ))}
        </div>
      </section>

      <InfoCards title="What you can expect from us" items={EXPECT} />
      <Reviews />
      <FaqList eyebrow="About us" title="Questions about our company" items={FAQS} />
      <CtaBand />
    </>
  );
}
