import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { TEAM } from "@/data/team";
import PageHero from "../components/ui/PageHero";
import FaqList from "../components/ui/FaqList";
import InfoCards from "../components/ui/InfoCards";
import { CtaBand } from "../components/home/HomeSections";
import { REVIEWS, initials } from "../components/home/reviewsData";

const URL = "https://www.iniziosolutions.com/our-team";

export const metadata = buildMetadata({
  title: "Our Team: Embroidery Digitizers & Artists | Inizio",
  description: "Meet the people behind Inizio Solutions: embroidery digitizers, vector artists and the team who look after your order from quote to delivery.",
  canonical: URL,
});

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.iniziosolutions.com" },
    { "@type": "ListItem", position: 2, name: "About Us", item: "https://www.iniziosolutions.com/about-us" },
    { "@type": "ListItem", position: 3, name: "Our Team", item: URL },
  ],
};

const WORK = [
  { title: "Digitizers", body: "They plan how your logo will stitch: the order, direction, density and underlay that suit your fabric." },
  { title: "Vector artists", body: "They redraw logos and artwork by hand, so the lines stay clean at any size and the colors are ready for print." },
  { title: "Patches and caps", body: "They help you choose a style, size and backing, and send a patch sample for you to approve." },
  { title: "Customer support", body: "They answer questions, send quotes and keep you updated. You can reach them by phone, email or WhatsApp." },
];

// Trustpilot reviews that mention someone on the team by name.
const NAMED = REVIEWS.filter((r) => TEAM.some(({ name }) => r.quote.includes(name.split(" ")[0])));

const FAQS = [
  { q: "Can I work with the same person each time?", a: "Yes. If you’ve worked with someone before, mention their name in your order message and we’ll pass it to them." },
  { q: "Who will digitize my design?", a: "One of our digitizers. Tell us the fabric, the size and where the design will go, so they can plan the stitching for it." },
  { q: "What if I need a change after delivery?", a: "Reply to your delivery email with what you’d like changed, and a photo of the stitch-out if you have one. We’ll revise the file." },
  { q: "How do I reach the team?", a: "Call +1 (302) 779-1338, email orders@iniziosolutions.com, or message us on WhatsApp." },
];

export default function OurTeam() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <PageHero
        crumb={<><Link href="/about-us">About Us</Link> / Our Team</>}
        title="Meet the"
        highlight="Inizio team"
        description="The digitizers, artists and support staff behind every file, patch and cap we send out."
        aside={<img className="iz-phero__photo" src="/assets/images/caps/work-chapman.webp" alt="Trucker cap and beanie embroidered for Chapman Farms" />}
      >
        <div className="iz-split__actions">
          <Link href="/place-an-order" className="iz-btn iz-btn--ink">Start an order</Link>
          <Link href="/about-us" className="iz-btn iz-btn--outline">About the company</Link>
        </div>
      </PageHero>

      <section className="iz-root iz-container iz-section">
        <div className="iz-section-head iz-reveal iz-tiles__head">
          <h2 className="iz-h2">People you can ask for</h2>
          <p>Worked with one of us before? Mention their name when you order.</p>
        </div>
        <ul className="iz-team">
          {TEAM.map((p, i) => (
            <li key={p.name} className="iz-reveal" style={{ "--d": i % 4 }}>
              {p.photo ? (
                <img src={p.photo} alt={p.role ? `${p.name}, ${p.role}` : p.name} loading="lazy" />
              ) : (
                <span className="iz-team__initials" aria-hidden="true">{initials(p.name)}</span>
              )}
              <h3>{p.name}</h3>
              {p.role && <span>{p.role}</span>}
              {p.bio && <p>{p.bio}</p>}
            </li>
          ))}
        </ul>
      </section>

      <InfoCards title="What each part of the team does" items={WORK} />

      {NAMED.length > 0 && (
        <section className="iz-root iz-container iz-section">
          <h2 className="iz-h2 iz-tiles__head">What customers say about them</h2>
          <div className="iz-teamquotes">
            {NAMED.map((r) => (
              <figure key={r.name} className="iz-infocard iz-reveal">
                <blockquote>“{r.quote}”</blockquote>
                <figcaption>
                  {r.name} · <a href={r.url} target="_blank" rel="noopener noreferrer" className="iz-link">Read on Trustpilot</a>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <FaqList eyebrow="Our team" title="Working with our team" items={FAQS} />
      <CtaBand />
    </>
  );
}
