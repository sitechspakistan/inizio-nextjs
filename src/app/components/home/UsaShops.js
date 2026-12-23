import Link from "next/link";

// What a well-made stitch file changes on the garment.
const RESULTS = [
  { title: "Crisp edges", body: "Clean outlines instead of ragged ones." },
  { title: "Readable lettering", body: "Small text stays sharp, not blurred." },
  { title: "Smooth runs", body: "No constant stops for thread breaks." },
];

const WORK = [
  { src: "15.webp", alt: "Grove Patterson Academy bulldog digitized for embroidery" },
  { src: "4.webp", alt: "Missouri Army National Guard badge digitized for embroidery" },
  { src: "8.webp", alt: "Buddy Trucking LLC dog badge digitized for embroidery" },
  { src: "13.webp", alt: "GBR Jerky campfire scene digitized for embroidery" },
];

export default function UsaShops() {
  return (
    <section className="iz-root iz-usa">
      <div className="iz-container iz-section iz-usa__inner">
        <div className="iz-usa__copy">
          <div className="iz-section-head iz-reveal">
            <span className="iz-eyebrow">Since 2015</span>
            <h2 className="iz-h2">Professional embroidery digitizing for USA shops and brands</h2>
          </div>
          <p className="iz-usa__lead iz-reveal">
            Your stitch file decides how the finished garment looks. We digitize logos, mascots and detailed
            illustrations for caps, polos, uniforms and jackets.
          </p>
          <ul className="iz-usa__results">
            {RESULTS.map((r, i) => (
              <li key={r.title} className="iz-reveal" style={{ "--d": i }}>
                <strong>{r.title}</strong>
                <span>{r.body}</span>
              </li>
            ))}
          </ul>
          <p className="iz-reveal">
            We also redraw logos as <Link href="/services/vector-art">vector art</Link> for screen printing, DTG, laser etching and
            vinyl, and make embroidered, woven, PVC and chenille <Link href="/services/custom-patches">patches</Link>.
          </p>
          <div className="iz-usa__actions iz-reveal">
            <a href="#quote" className="iz-btn iz-btn--teal">Get a free quote</a>
            <Link href="/portfolio" className="iz-btn iz-btn--ghost">See our work</Link>
          </div>
        </div>

        <div className="iz-usa__work">
          {WORK.map((w, i) => (
            <img
              key={w.src}
              className="iz-reveal"
              style={{ "--d": i }}
              src={`/assets/images/portfolio/digitizing/${w.src}`}
              alt={w.alt}
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
