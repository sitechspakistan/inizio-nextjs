import Breadcrumbs from "@/app/components/ui/Breadcrumbs";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import PageHero from "../components/ui/PageHero";
import FaqList from "../components/ui/FaqList";
import Gallery from "../components/ui/Gallery";
import ContactForm from "../components/ContactForm";

const IMG = "/assets/images/caps";
const ORDER = "/place-an-order?type=Caps";

export const metadata = buildMetadata({
  title: "Blank & Custom Embroidered Caps: Trucker, Richardson | Inizio",
  description: "Order blank caps or caps embroidered with your logo. Trucker, Richardson, snapback, washed and baseball styles. Get a free quote.",
  canonical: "https://www.iniziosolutions.com/caps",
});

const STYLES = [
  { name: "Trucker caps", body: "Fabric front with a breathable mesh back. The front panel holds a logo well.", src: "work-leonard-wood.webp", whole: true, alt: "Black and tan mesh trucker cap embroidered for Ft Leonard Wood" },
  { name: "Richardson caps", body: "Tell us the Richardson model and color you want, and we’ll confirm it in your quote.", src: "richardson-brim.webp", alt: "Richardson sticker on the brown brim of a cap" },
  { name: "Foam truckers", body: "Tall foam front and mesh back. A light, retro look for events and giveaways.", src: "blank-trucker.webp", alt: "Blank foam trucker cap with a white front and black mesh" },
  { name: "Flat-bill snapbacks", body: "Structured crown, flat brim and an adjustable snap closure.", src: "blank-flat-bill.webp", alt: "Blank black flat-bill cap on a window sill" },
  { name: "Washed caps", body: "Soft and broken-in, with a curved brim. Best with smaller logos.", src: "work-scout-washed.webp", alt: "Washed grey cap embroidered with the Sniff It Out Scout logo" },
  { name: "Baseball caps", body: "Curved brim and full fabric crown. A simple everyday style.", src: "blank-baseball.webp", alt: "Blank yellow baseball cap" },
];

const WORK = [
  { src: `${IMG}/work-grandview.webp`, alt: "Three black trucker caps embroidered with the GrandView LLC logo" },
  { src: `${IMG}/work-chapman.webp`, alt: "Trucker cap and beanie embroidered for Chapman Farms" },
  { src: `${IMG}/work-plow-king.webp`, alt: "Flag mesh trucker cap and beanie embroidered for Plow King Sales" },
  { src: `${IMG}/work-blades-beanies.webp`, alt: "Three beanies embroidered with the Blades-N-Fades logo" },
];

const FAQS = [
  { q: "Can I order caps without a logo?", a: "Yes. Choose Caps on the order form and tell us the style, color and quantity. You don’t need to upload a design for blank caps." },
  { q: "Can you embroider my logo on a cap?", a: "Yes. Send any JPG, PNG or PDF of your logo. We turn it into a stitch file made for caps, then embroider it." },
  { q: "Do you have Richardson caps?", a: "Yes. Tell us the model, color and quantity, and we’ll confirm availability and price before you order." },
  { q: "How much do caps cost?", a: "The price depends on the cap, the quantity and the size of the embroidery. Quotes are free, so send us the details and we’ll reply with a price." },
  { q: "How long will my caps take?", a: "We confirm the delivery date with your quote, because it depends on the cap and the quantity. Our 4–5 hour turnaround is for digital files, not finished caps." },
];

export default function CapsPage() {
  return (
    <>
      <Breadcrumbs trail={[["Caps", "/caps"]]} />
      <PageHero
        crumb="Caps"
        title="Blank and custom"
        highlight="embroidered caps"
        description="Order plain caps for your own shop, or have us stitch your logo on them. Trucker, Richardson, snapback and more."
        aside={<img className="iz-phero__photo" src={`${IMG}/work-harvester-trucker.webp`} alt="Grey and orange trucker cap embroidered with a red harvester" />}
      >
        <div className="iz-split__actions">
          <Link href={ORDER} className="iz-btn iz-btn--ink">Get a free quote</Link>
          <Link href="#cap-styles" className="iz-btn iz-btn--outline">See cap styles</Link>
        </div>
      </PageHero>

      <section className="iz-root iz-container iz-section">
        <div className="iz-section-head iz-reveal iz-tiles__head">
          <h2 className="iz-h2">Two ways to order</h2>
        </div>
        <div className="iz-capways">
          <article className="iz-capway iz-reveal">
            <img src={`${IMG}/blank-structured-white.webp`} alt="Blank white structured cap" loading="lazy" />
            <div>
              <h3>Blank caps</h3>
              <p>Plain caps, ready for you to decorate or wear as they are. Tell us the style, color and quantity. No artwork needed.</p>
              <Link href={ORDER} className="iz-btn iz-btn--outline">Order blank caps</Link>
            </div>
          </article>
          <article className="iz-capway iz-reveal" style={{ "--d": 1 }}>
            <img src={`${IMG}/work-grandview.webp`} alt="Three black trucker caps embroidered with the GrandView LLC logo" loading="lazy" />
            <div>
              <h3>Custom embroidered caps</h3>
              <p>Your logo stitched on the cap you choose. We digitize the design for caps ourselves, so you deal with one team from logo to finished cap.</p>
              <Link href={ORDER} className="iz-btn iz-btn--teal">Order embroidered caps</Link>
            </div>
          </article>
        </div>
      </section>

      <section id="cap-styles" className="iz-root iz-container iz-section">
        <div className="iz-section-head iz-reveal iz-tiles__head">
          <span className="iz-eyebrow">Cap styles</span>
          <h2 className="iz-h2">Pick your cap, blank or embroidered.</h2>
        </div>
        <div className="iz-tiles">
          {STYLES.map((s, i) => (
            <div key={s.name} className="iz-tile iz-reveal" style={{ "--d": i % 3 }}>
              <img src={`${IMG}/${s.src}`} alt={s.alt} className={s.whole ? "is-whole" : undefined} loading="lazy" />
              <div className="iz-tile__body">
                <strong>{s.name}</strong>
                <span>{s.body}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="iz-pricing__foot iz-tiles__foot">
          Want a patch on your cap instead of embroidery?{" "}
          <Link href="/services/custom-patches/leather" className="iz-link">See leather patches</Link>
        </p>
      </section>

      <section className="iz-root iz-container iz-section">
        <div className="iz-section-head iz-reveal iz-tiles__head">
          <span className="iz-eyebrow">Our work</span>
          <h2 className="iz-h2">Our digitizing on caps and beanies.</h2>
        </div>
        <Gallery images={WORK} />
      </section>

      <FaqList eyebrow="Caps FAQs" items={FAQS} />
      <ContactForm />
    </>
  );
}
