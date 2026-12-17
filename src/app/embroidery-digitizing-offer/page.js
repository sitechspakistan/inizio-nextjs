// Paid-ads landing page (Meta / Google). Kept out of search results and the
// sitemap so it doesn't compete with /services/embroidery-digitizing.
import { buildMetadata } from "@/lib/seo";
import "@/styles/landing.css";
import { REVIEWS, TRUSTPILOT, initials } from "../components/home/reviewsData";
import UploadQuoteForm from "../components/home/UploadQuoteForm";
import LpGallery from "../components/lp/LpGallery";
import FaqList from "../components/ui/FaqList";

export const metadata = {
  ...buildMetadata({
    title: "Free First Embroidery Digitizing File | Inizio Solutions",
    description:
      "Hand-digitized DST, PES & EXP files that stitch clean the first time. 4–5 hour delivery, free edits, and your first design under 6,000 stitches is free.",
    canonical: "https://iniziosolutions.com/embroidery-digitizing-offer",
  }),
  robots: { index: false, follow: true },
};

const CTA_LABEL = "Upload Your Design & Get Started";

function Stars() {
  return (
    <span className="iz-tp-stars" aria-hidden="true">
      <span>★</span>
      <span>★</span>
      <span>★</span>
      <span>★</span>
      <span>★</span>
    </span>
  );
}

function Cta({ label = CTA_LABEL, tone = "teal" }) {
  return (
    <a href="#order" className={`iz-btn iz-btn--${tone} iz-lp-cta`}>
      {label} →
    </a>
  );
}

const HERO_FLOW = [
  { title: "Upload", body: "Any JPG, PNG or PDF" },
  { title: "We digitize", body: "By hand, never auto-traced" },
  { title: "Stitch it", body: "File back in 4–5 hours" },
];

const HERO_ASSURANCES = [
  { icon: "$0", title: "No payment to start", body: "Free quote. First design free." },
  { icon: "↺", title: "Free edits", body: "We adjust until it sews right." },
  { icon: "🔒", title: "Private & secure", body: "We never sell your artwork." },
  { icon: "💬", title: "Real people", body: "Phone, email & WhatsApp." },
];

const HERO_REVIEW = REVIEWS.find((r) => r.name === "Mitchell Weaverling") || REVIEWS[0];

const STATS = [
  { value: "10K+", label: "Projects delivered" },
  { value: "200+", label: "Active clients" },
  { value: "Since 2015", label: "Digitizing for shops" },
  { value: "DST, PES & more", label: "All machine formats" },
];

const PAINS = [
  "No more auto-traced files that fall apart on the garment.",
  "No more thread breaks stopping your machine mid-run.",
  "No more puckered fabric and wasted blanks.",
  "No more re-runs because your digitizer didn't test the file.",
];

const FEATURES = [
  { icon: "✋", title: "100% hand-digitized", body: "Every stitch is placed by a digitizer. No auto-trace software, ever." },
  { icon: "🧵", title: "Built for production", body: "Underlay, density and pull compensation set for your fabric, so it runs without breaks or puckering." },
  { icon: "⚡", title: "4–5 hour delivery", body: "Standard files back in 4–5 hours. Rush jobs in about 3 hours." },
  { icon: "↺", title: "Free edits", body: "If something doesn't sew right, we adjust the file at no charge." },
];

const COMPARE = [
  ["Digitizing method", "100% hand-digitized by a real digitizer", "Often auto-traced with software"],
  ["Stitch quality", "Underlay, density and pull compensation set for your fabric", "Thread breaks, gaps and puckering"],
  ["Turnaround", "4–5 hours standard, ~3 hours rush", "Usually 1–3 days"],
  ["Edits", "Free edits after delivery", "Limited or paid revisions"],
  ["Support", "Real digitizers on email, phone and WhatsApp", "Slow replies after delivery"],
  ["Pricing", "First order free, then from $8. Free quotes 24/7", "Extra fees for formats or changes"],
  ["File formats", "DST, PES, EXP and the format your machine needs", "Extra charge for more formats"],
  ["Experience", "Digitizing since 2015, 10K+ projects", "New or unknown"],
];

const STEPS = [
  { title: "Upload your artwork", body: "Send a JPG, PNG, PDF or even a phone photo with the size and fabric." },
  { title: "We digitize it by hand", body: "A digitizer plans every stitch for your garment and machine." },
  { title: "Get your file in 4–5 hours", body: "DST, PES, EXP or whatever format your machine reads, plus a stitch preview." },
  { title: "Stitch with confidence", body: "Run it on your machine. Need a tweak? Edits are free." },
];

const LP_FAQS = [
  {
    q: "When will I get my digitized file back?",
    a: "Standard delivery is 4–5 hours. Rush jobs are delivered in about 3 hours.",
  },
  {
    q: "Is my first order really free?",
    a: "Yes. Your first design under 6,000 stitches is free for new customers. After that, left chest and cap designs start at $8 and jacket backs at $22.",
  },
  {
    q: "What file should I send you?",
    a: "Any clear image works: JPG, PNG, WEBP or PDF. Vector files (AI, EPS, SVG) are great too. Tell us the size and the fabric or garment.",
  },
  {
    q: "Will the file work with my embroidery machine?",
    a: "Yes. We deliver DST, PES, EXP and the other formats commercial and home machines use. Just tell us your machine or format.",
  },
  {
    q: "How can I check your quality before ordering?",
    a: "Look through the samples on this page and our Trustpilot reviews, or use your free first order to test us on a real job.",
  },
  {
    q: "What if I'm not happy with the file?",
    a: "Tell us what you see on the sew-out and we'll adjust the file free of charge.",
  },
  {
    q: "How can I pay?",
    a: "PayPal, credit and debit cards, Apple Pay, AMEX and wire transfer.",
  },
];

export default function EmbroideryDigitizingOffer() {
  return (
    <div className="iz-root iz-lp">
      {/* Hero ------------------------------------------------------------ */}
      <section className="iz-lp-hero">
        <div className="iz-container iz-lp-hero__inner">
          <div className="iz-lp-hero__copy">
            <a href={TRUSTPILOT.url} target="_blank" rel="noopener noreferrer" className="iz-lp-tp">
              <Stars />
              <span>
                <strong>{TRUSTPILOT.score}</strong> {TRUSTPILOT.label} · {TRUSTPILOT.count} reviews on Trustpilot
              </span>
            </a>

            <h1>
              Upload your logo. Get a stitch-ready file in <mark>4–5 hours.</mark>
            </h1>
            <p className="iz-lp-hero__lead">
              Real digitizers turn your artwork into a clean DST, PES or EXP file that runs without thread breaks. Your first
              design is on us.
            </p>

            <ol className="iz-lp-flow" aria-label="What happens after you upload">
              {HERO_FLOW.map((f, i) => (
                <li key={f.title}>
                  <span className="iz-lp-flow__n">{i + 1}</span>
                  <span>
                    <strong>{f.title}</strong>
                    <small>{f.body}</small>
                  </span>
                </li>
              ))}
            </ol>

            <ul className="iz-lp-assure">
              {HERO_ASSURANCES.map((a) => (
                <li key={a.title}>
                  <span aria-hidden="true">{a.icon}</span>
                  <span>
                    <strong>{a.title}</strong>
                    <small>{a.body}</small>
                  </span>
                </li>
              ))}
            </ul>

            <figure className="iz-lp-proof">
              <img src="/assets/images/1.jpeg" alt="Beanies embroidered from an Inizio digitizing file" />
              <figcaption>
                <Stars />
                <blockquote>“{HERO_REVIEW.quote}”</blockquote>
                <span>
                  <strong>{HERO_REVIEW.name}</strong> · verified on Trustpilot
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="iz-lp-hero__form">
            <span className="iz-lp-hero__ribbon">First design free · under 6,000 stitches</span>
            <UploadQuoteForm
              id="lp-quote-top"
              title="Upload your design"
              badge="No payment to start"
              submitLabel="Send my design →"
              note="We reply with your quote or file. We never sell your artwork or details."
              uploadFirst
            />
          </div>
        </div>
      </section>

      {/* Stats ----------------------------------------------------------- */}
      <section className="iz-lp-stats" aria-label="Inizio at a glance">
        <div className="iz-container iz-lp-stats__grid">
          {STATS.map((s) => (
            <div key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Quick reviews --------------------------------------------------- */}
      <section className="iz-container iz-section iz-lp-quick">
        <div className="iz-section-head iz-lp-center iz-reveal">
          <span className="iz-eyebrow">Trusted by shops and brands</span>
          <h2 className="iz-h2">Why embroiderers keep coming back to Inizio</h2>
        </div>
        <div className="iz-lp-quick__grid">
          {REVIEWS.filter((r) => r !== HERO_REVIEW).slice(0, 3).map((r, i) => (
            <figure key={r.name} className="iz-lp-card iz-reveal" style={{ "--d": i }}>
              <Stars />
              <blockquote>“{r.quote}”</blockquote>
              <figcaption>
                <span className="iz-review__avatar" aria-hidden="true">{initials(r.name)}</span>
                <span>
                  <strong>{r.name}</strong>
                  <a href={r.url} target="_blank" rel="noopener noreferrer">Verified on Trustpilot</a>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Pain points ----------------------------------------------------- */}
      <section className="iz-lp-pain">
        <div className="iz-container iz-section iz-lp-pain__inner">
          <div className="iz-reveal">
            <span className="iz-eyebrow">Sound familiar?</span>
            <h2 className="iz-h2">Tired of low-quality digitizing?</h2>
            <p className="iz-lp-pain__lead">
              A bad file costs more than its price. It costs thread, blanks, machine time and your customer&apos;s trust.
            </p>
          </div>
          <div className="iz-reveal" style={{ "--d": 1 }}>
            <ul className="iz-lp-pain__list">
              {PAINS.map((p) => (
                <li key={p}>
                  <span aria-hidden="true">✕</span>
                  {p}
                </li>
              ))}
            </ul>
            <p className="iz-lp-pain__foot">
              Most of these problems come from rushed, auto-traced files. Every Inizio file is digitized by hand, so you don&apos;t
              have to deal with them.
            </p>
            <Cta />
          </div>
        </div>
      </section>

      {/* Samples gallery ------------------------------------------------- */}
      <section className="iz-container iz-section">
        <div className="iz-section-head iz-lp-center iz-reveal">
          <span className="iz-eyebrow">Our work</span>
          <h2 className="iz-h2">See what our files stitch out like</h2>
        </div>
        <LpGallery />
      </section>

      {/* Features -------------------------------------------------------- */}
      <section className="iz-lp-soft">
        <div className="iz-container iz-section">
          <div className="iz-section-head iz-lp-center iz-reveal">
            <span className="iz-eyebrow">How we digitize</span>
            <h2 className="iz-h2">Production-ready files that stitch clean the first time</h2>
            <p className="iz-lp-sub">
              We don&apos;t just convert your image. Every design goes through the same hand-digitizing workflow so it runs on your
              machine without surprises.
            </p>
          </div>
          <div className="iz-lp-features">
            {FEATURES.map((f, i) => (
              <div key={f.title} className="iz-lp-feature iz-reveal" style={{ "--d": i }}>
                <span aria-hidden="true">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
          <div className="iz-lp-center-row">
            <Cta />
          </div>
        </div>
      </section>

      {/* Comparison ------------------------------------------------------ */}
      <section className="iz-container iz-section">
        <div className="iz-section-head iz-lp-center iz-reveal">
          <span className="iz-eyebrow">Compare</span>
          <h2 className="iz-h2">Inizio vs. other digitizers</h2>
        </div>
        <div className="iz-lp-table-wrap iz-reveal">
          <table className="iz-lp-table">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col" className="is-us">Inizio Solutions</th>
                <th scope="col">Other digitizers</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([feature, us, them]) => (
                <tr key={feature}>
                  <th scope="row">{feature}</th>
                  <td className="is-us"><span aria-hidden="true">✓</span> {us}</td>
                  <td><span aria-hidden="true">✕</span> {them}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Steps ----------------------------------------------------------- */}
      <section className="iz-lp-soft">
        <div className="iz-container iz-section">
          <div className="iz-section-head iz-lp-center iz-reveal">
            <span className="iz-eyebrow">How it works</span>
            <h2 className="iz-h2">4 easy steps to a perfect stitch-out</h2>
          </div>
          <ol className="iz-lp-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="iz-reveal" style={{ "--d": i }}>
                <span className="iz-lp-steps__n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Offer ----------------------------------------------------------- */}
      <section className="iz-container iz-section">
        <div className="iz-lp-offer iz-reveal">
          <span className="iz-lp-offer__flag">New customer offer</span>
          <h2>Try Inizio on a real job, for free</h2>
          <p>
            Your first design under 6,000 stitches is free. A left chest logo, a cap front or a small patch: send it over and see the
            quality for yourself. After that, clear pricing applies.
          </p>
          <ul className="iz-lp-offer__prices">
            <li><strong>$0</strong><span>First order</span></li>
            <li><strong>$8+</strong><span>Left chest &amp; caps</span></li>
            <li><strong>$22+</strong><span>Jacket backs</span></li>
          </ul>
          <Cta tone="ink" />
        </div>
      </section>

      {/* All reviews ----------------------------------------------------- */}
      <section className="iz-root iz-reviews">
        <div className="iz-container iz-section iz-reviews__inner">
          <div className="iz-reviews__head iz-reveal">
            <h2 className="iz-h2">What real customers say about us</h2>
            <a className="iz-reviews__score" href={TRUSTPILOT.url} target="_blank" rel="noopener noreferrer">
              <strong>{TRUSTPILOT.score}</strong>
              <span>
                <Stars />
                {TRUSTPILOT.label} · {TRUSTPILOT.count} reviews on Trustpilot
              </span>
            </a>
          </div>
          <div className="iz-reviews__grid">
            {REVIEWS.map((r, i) => (
              <figure key={r.name} className="iz-review iz-reveal" style={{ "--d": i % 3 }}>
                <Stars />
                <blockquote>“{r.quote}”</blockquote>
                <figcaption>
                  <span className="iz-review__who">
                    <span className="iz-review__avatar" aria-hidden="true">{initials(r.name)}</span>
                    <span>
                      <strong>{r.name}</strong>
                      <small>{r.location}</small>
                    </span>
                  </span>
                  <a className="iz-review__src" href={r.url} target="_blank" rel="noopener noreferrer">★ Trustpilot</a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Promise --------------------------------------------------------- */}
      <section className="iz-container iz-section iz-lp-promise">
        <div className="iz-reveal">
          <span className="iz-lp-promise__badge" aria-hidden="true">✓</span>
          <h2 className="iz-h2">Our quality promise</h2>
          <p>
            If your file doesn&apos;t sew the way it should, send us a photo of the stitch-out. We&apos;ll adjust the file free of
            charge until it runs right on your machine.
          </p>
          <Cta />
        </div>
      </section>

      {/* Order form ------------------------------------------------------ */}
      <section id="order" className="iz-lp-order">
        <div className="iz-container iz-section iz-lp-order__inner">
          <div className="iz-lp-order__copy iz-reveal">
            <span className="iz-eyebrow">Claim your free first order</span>
            <h2 className="iz-h2">Upload your design. Get your file in 4–5 hours.</h2>
            <ul className="iz-checks">
              <li><span className="iz-check" aria-hidden="true">✓</span>First design under 6,000 stitches free</li>
              <li><span className="iz-check" aria-hidden="true">✓</span>100% hand-digitized</li>
              <li><span className="iz-check" aria-hidden="true">✓</span>DST, PES, EXP &amp; more</li>
              <li><span className="iz-check" aria-hidden="true">✓</span>Free edits</li>
            </ul>
          </div>
          <UploadQuoteForm id="lp-quote" title="Upload your design" submitLabel="Get my free file →" />
        </div>
      </section>

      <FaqList title="Frequently asked questions" items={LP_FAQS} />
    </div>
  );
}
