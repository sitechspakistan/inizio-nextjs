import Breadcrumbs from "@/app/components/ui/Breadcrumbs";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { PATCH_BACKINGS, PATCH_STYLES } from "@/data/patchStyles";
import PageHero from "@/app/components/ui/PageHero";
import FaqList from "@/app/components/ui/FaqList";
import PatchPricing from "@/app/components/PatchPricing";
import { PatchLinks, RelatedPatches } from "@/app/components/patches/PatchStyles";

const ORDER = "/place-an-order?type=Custom+Patches";

export function generateStaticParams() {
  return PATCH_STYLES.map((s) => ({ style: s.slug }));
}

export async function generateMetadata({ params }) {
  const { style } = await params;
  const s = PATCH_STYLES.find((p) => p.slug === style);
  if (!s) return {};
  return buildMetadata({
    title: s.title,
    description: s.description,
    canonical: `https://www.iniziosolutions.com/services/custom-patches/${s.slug}`,
  });
}

export default async function PatchStylePage({ params }) {
  const { style } = await params;
  const s = PATCH_STYLES.find((p) => p.slug === style);
  if (!s) notFound();

  const topic = s.topic || s.name.toLowerCase();
  const [title, highlight] = s.heading || ["Custom", s.name];

  // Same answers as the main patch FAQs, so every patch page has them.
  // Labels and murals aren't patches, so theirs are confirmed by quote.
  const faqs = s.product ? [
    ...s.faqs,
    { q: "What are the price, minimum order and delivery time?", a: "They depend on the size, quantity and design. Send us the details and we’ll confirm all three in a free quote." },
  ] : [
    ...s.faqs,
    { q: "What’s the minimum order?", a: "50 patches per order." },
    { q: "How long do patches take?", a: "You’ll get a sample to review within 1–2 days. After you approve it, we usually ship within 7–10 days." },
  ];

  // Heat can damage PVC and leather, so those pages don't offer iron-on.
  const backings = PATCH_BACKINGS.filter((b) => b.name !== "Iron-on" || !["pvc", "leather"].includes(s.slug));

  return (
    <>
      <Breadcrumbs trail={[["Services", "/services"], ["Custom Patches", "/services/custom-patches"], [s.name, `/services/custom-patches/${s.slug}`]]} />
      <PageHero
        crumb={<><Link href="/services/custom-patches">Patches</Link> / {s.name}</>}
        title={title}
        highlight={highlight}
        description={s.lead}
        aside={<img className="iz-phero__photo" src={s.image} alt={s.alt} />}
      >
        <div className="iz-split__actions">
          <Link href={ORDER} className="iz-btn iz-btn--ink">Get a free quote</Link>
          <Link href="#styles" className="iz-btn iz-btn--outline">See other options</Link>
        </div>
      </PageHero>

      <section className="iz-root iz-container iz-section iz-patchinfo">
        <div className="iz-patchinfo__copy iz-reveal">
          <h2 className="iz-h2">What to know about {topic}</h2>
          <p>{s.about}</p>
          <p><strong>Design tip:</strong> {s.tip}</p>
        </div>
        <div className="iz-patchinfo__good iz-reveal" style={{ "--d": 1 }}>
          <h3>{s.goodTitle || "Good for"}</h3>
          <ul className="iz-price__list">
            {s.good.map((g) => <li key={g}>{g}</li>)}
          </ul>
        </div>
      </section>

      {s.slug === "embroidered" && <PatchPricing />}

      {s.links && (
        <section className="iz-root iz-container iz-section">
          <h2 className="iz-h2 iz-tiles__head">{s.group === "guide" ? "Where to go next" : "Styles that work well"}</h2>
          <PatchLinks links={s.links} />
        </section>
      )}

      {!s.product && <section className="iz-root iz-soft">
        <div className="iz-container iz-section">
          <div className="iz-section-head iz-reveal iz-tiles__head">
            <h2 className="iz-h2">Backing options</h2>
            <p>Not every backing suits every patch or fabric. Tell us where it’s going and we’ll recommend one.</p>
          </div>
          <dl className="iz-backings">
            {backings.map((b) => (
              <div key={b.name}>
                <dt>{b.name}</dt>
                <dd>{b.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>}

      <RelatedPatches current={s} />
      <FaqList eyebrow={`${s.name} FAQs`} items={faqs} />
    </>
  );
}
