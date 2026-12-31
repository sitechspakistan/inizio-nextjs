import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import PageHero from "../../components/ui/PageHero";
import InfoCards from "../../components/ui/InfoCards";
import FaqList from "../../components/ui/FaqList";
import Gallery from "../../components/ui/Gallery";
import ContactForm from "../../components/ContactForm";

const SITE = "https://www.iniziosolutions.com";
const URL = `${SITE}/services/custom-embroidery`;
const IMG = "/assets/images/caps";
const ORDER = "/place-an-order?type=Custom%20Embroidery";

export const metadata = buildMetadata({
  title: "Custom Embroidery for Shirts, Jackets & Workwear | Inizio",
  description: "Custom logo embroidery on polos, shirts, jackets, hoodies, beanies and bags. Send your logo, tell us the quantity and get a free quote.",
  canonical: URL,
});

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Embroidery",
      serviceType: "Custom logo embroidery",
      description: "Logos embroidered on shirts, jackets, hoodies, workwear, beanies and bags.",
      url: URL,
      provider: { "@type": "Organization", "@id": `${SITE}/#organization`, name: "Inizio Solutions", url: SITE },
      areaServed: "US",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
        { "@type": "ListItem", position: 3, name: "Custom Embroidery", item: URL },
      ],
    },
  ],
};

const ITEMS = [
  { title: "Polos and shirts", body: "A left-chest logo is the usual choice for staff shirts and uniforms." },
  { title: "Jackets and vests", body: "Small on the chest, or a large design across the back." },
  { title: "Hoodies and sweatshirts", body: "Thicker fabric needs extra support under the stitches, so we plan for that first." },
  { title: "Workwear", body: "Company names and logos on work shirts, coveralls and aprons." },
  { title: "Beanies", body: "Knit fabric stretches, so simple logos with clear lettering work best." },
  { title: "Bags and totes", body: "Logos on canvas totes, backpacks and duffel bags." },
];

const STEPS = [
  { title: "1. Send your logo", body: "A JPG, PNG or PDF is fine. Tell us the item, colors, sizes, quantity and where the logo goes." },
  { title: "2. Get your quote", body: "We reply with a price and a delivery date. Quotes are free, and nothing starts until you agree." },
  { title: "3. We digitize it", body: "Our digitizers turn your logo into a stitch file planned for the fabric you chose." },
  { title: "4. We embroider it", body: "Your logo is stitched on your items, and we send them to you." },
];

const WORK = [
  { src: `${IMG}/work-blades-beanies.webp`, alt: "Three beanies embroidered with the Blades-N-Fades logo" },
  { src: `${IMG}/work-chapman.webp`, alt: "Trucker cap and beanie embroidered for Chapman Farms" },
  { src: `${IMG}/work-plow-king.webp`, alt: "Flag mesh trucker cap and beanie embroidered for Plow King Sales" },
  { src: `${IMG}/work-grandview.webp`, alt: "Three black trucker caps embroidered with the GrandView LLC logo" },
];

const FAQS = [
  { q: "What can you embroider?", a: "Polos, shirts, jackets, hoodies, workwear, beanies, caps and bags. If your item isn’t listed, ask us and we’ll tell you if it can be embroidered." },
  { q: "How much does custom embroidery cost?", a: "It depends on the item, the quantity, and the size and detail of your logo. Send us the details and we’ll reply with a free quote." },
  { q: "Is there a minimum order?", a: "Tell us how many you need, even if it’s a small number. We’ll confirm what we can do in your quote." },
  { q: "Can I send you my own garments?", a: "Tell us what you have and how many. We’ll confirm whether we can embroider them before you send anything." },
  { q: "Do I need an embroidery file?", a: "No. Send a picture of your logo and we’ll make the stitch file. If you already have one, mention it in your message." },
  { q: "How long does it take?", a: "We confirm the delivery date with your quote, because it depends on the items and quantity. Our 4–5 hour turnaround is for digital files, not finished garments." },
  { q: "What’s the difference between digitizing and embroidery?", a: "Digitizing makes the file that tells a machine how to stitch your logo. Embroidery is the stitching itself. If you have your own machine, you only need digitizing." },
];

export default function CustomEmbroideryPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <PageHero
        crumb="Custom Embroidery"
        title="Custom embroidery"
        highlight="for your logo"
        description="We stitch your logo on shirts, jackets, hoodies, beanies and bags. Send the artwork and tell us what you need it on."
        aside={<img className="iz-phero__photo" src={`${IMG}/work-blades-beanies.webp`} alt="Three beanies embroidered with the Blades-N-Fades logo" />}
      >
        <div className="iz-split__actions">
          <Link href={ORDER} className="iz-btn iz-btn--ink">Get a free quote</Link>
          <Link href="#how-to-order" className="iz-btn iz-btn--outline">How to order</Link>
        </div>
      </PageHero>

      <InfoCards eyebrow="What we embroider" title="Pick the item. We’ll stitch your logo on it." items={ITEMS} />

      <section className="iz-root iz-container iz-section">
        <div className="iz-patchinfo">
          <div className="iz-patchinfo__copy iz-reveal">
            <h2 className="iz-h2">One team, from logo to finished item</h2>
            <p>
              Good embroidery starts with the file. We do our own{" "}
              <Link href="/services/embroidery-digitizing" className="iz-link">embroidery digitizing</Link>, so your logo is set
              up for the fabric it’s going on.
            </p>
            <p>
              Only need headwear? See our <Link href="/caps" className="iz-link">blank and embroidered caps</Link>. Want something
              you can sew or iron on later? See our <Link href="/services/custom-patches" className="iz-link">custom patches</Link>.
            </p>
          </div>
          <img className="iz-aboutphoto iz-reveal" src="/assets/images/Blades.png" alt="Embroidery machine stitching the Blades N Fades logo onto a black beanie" loading="lazy" />
        </div>
      </section>

      <div id="how-to-order">
        <InfoCards eyebrow="How to order" title="Four steps to embroidered gear." items={STEPS} />
      </div>

      <section className="iz-root iz-container iz-section">
        <div className="iz-section-head iz-reveal iz-tiles__head">
          <span className="iz-eyebrow">Our work</span>
          <h2 className="iz-h2">Our digitizing, stitched out.</h2>
        </div>
        <Gallery images={WORK} />
      </section>

      <FaqList eyebrow="Embroidery FAQs" items={FAQS} />
      <ContactForm />
    </>
  );
}
