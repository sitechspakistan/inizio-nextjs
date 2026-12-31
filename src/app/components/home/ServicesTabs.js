"use client";

import Link from "next/link";
import { useRef, useState } from "react";

const SERVICES = [
  {
    tab: "Embroidery Digitizing",
    title: "Embroidery digitizing that runs clean",
    body: "We convert your logos and designs into production-ready embroidery files with clean stitch flow and balanced density, set up for the garment you are sewing: caps, uniforms, jackets and more.",
    points: ["DST, PES & more", "Left chest & cap fronts", "Jacket backs", "Small lettering", "4–5 hr delivery", "3 hr rush"],
    cta: "Digitize my logo",
    href: "/services/embroidery-digitizing",
    media: [
      { src: "/assets/images/Blades.png", alt: "Embroidery machine stitching the Blades N Fades logo onto a black beanie", caption: "On the machine" },
      { src: "/assets/images/1.jpeg", alt: "Beanies embroidered with the Blades N Fades logo by Inizio Solutions", caption: "Stitch-out" },
    ],
  },
  {
    tab: "Vector Art",
    title: "Vector art conversion, print-ready",
    body: "Any JPG or PNG redrawn as clean, scalable vector artwork. Ideal for screen printing, DTG, laser etching and large-format vinyl.",
    points: ["AI, EPS, SVG, PDF", "Screen printing", "DTG & DTF", "Laser engraving", "Vinyl & signage", "Color separations"],
    cta: "Vectorize my artwork",
    href: "/services/vector-art",
    media: [
      { src: "/assets/images/home/vector-art-proof.webp", alt: "Defiance College Jacket Days World Tour artwork before and after vector conversion", wide: true },
    ],
  },
  {
    tab: "Custom Patches",
    title: "Premium custom patches",
    body: "Designed and manufactured in any style for fine detail, durability and uniform branding that stands out.",
    points: ["Embroidered", "Woven", "PVC", "Chenille", "Uniforms & teams", "Brand merch"],
    cta: "Quote my patches",
    href: "/services/custom-patches",
    media: [
      { src: "/assets/images/home/patch-chenille.webp", alt: "Chenille Profit Gang patches shaped like a fist holding cash", position: "right" },
      { src: "/assets/images/home/patch-leather.webp", alt: "Leather Empire Dragway patches held in a gloved hand" },
      { src: "/assets/images/home/patch-embroidered-empire.webp", alt: "Embroidered Empire Dragway patches in red, black and yellow" },
      { src: "/assets/images/home/patch-embroidered-c47.webp", alt: "Embroidered 316th Troop Carrier Group C-47 patches for the National War Plane Museum" },
    ],
  },
  {
    tab: "Custom Embroidery",
    title: "Your logo, stitched and finished",
    body: "No embroidery machine? Send us your logo and tell us what you want it on. We digitize it and embroider it for you.",
    points: ["Polos & shirts", "Jackets & vests", "Hoodies", "Workwear", "Beanies & caps", "Bags & totes"],
    cta: "Quote my embroidery",
    href: "/services/custom-embroidery",
    media: [
      { src: "/assets/images/caps/work-chapman.webp", alt: "Trucker cap and beanie embroidered for Chapman Farms" },
      { src: "/assets/images/caps/work-blades-beanies.webp", alt: "Three beanies embroidered with the Blades-N-Fades logo" },
    ],
  },
];

export default function ServicesTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);

  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern)
  function onKeyDown(e) {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + SERVICES.length) % SERVICES.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="services" className="iz-root iz-container iz-section iz-services">
      <div className="iz-services__head">
        <div className="iz-section-head iz-reveal">
          <span className="iz-eyebrow">Services</span>
          <h2 className="iz-h2">One partner for files, patches and embroidery.</h2>
        </div>

        <div role="tablist" aria-label="Services" className="iz-tabs iz-reveal" style={{ "--d": 1 }} onKeyDown={onKeyDown}>
          {SERVICES.map((s, i) => (
            <button
              key={s.tab}
              ref={(el) => (tabRefs.current[i] = el)}
              type="button"
              role="tab"
              id={`svc-tab-${i}`}
              aria-selected={active === i}
              aria-controls={`svc-panel-${i}`}
              tabIndex={active === i ? 0 : -1}
              className="iz-tab"
              onClick={() => setActive(i)}
            >
              {s.tab}
            </button>
          ))}
        </div>
      </div>

      {SERVICES.map((s, i) => (
        <div
          key={s.tab}
          role="tabpanel"
          id={`svc-panel-${i}`}
          aria-labelledby={`svc-tab-${i}`}
          className="iz-panel iz-reveal"
          style={{ "--d": 2 }}
          hidden={active !== i}
        >
          <div className="iz-panel__copy">
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <ul className="iz-dash-list">
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="iz-panel__actions">
              <a href="#quote" className="iz-btn iz-btn--ink">{s.cta}</a>
              <Link href={s.href} className="iz-link">Learn more →</Link>
            </div>
          </div>
          <div className="iz-panel__media">
            {s.media.map((m) => (
              <figure key={m.src} className={m.wide ? "is-wide" : undefined}>
                <img src={m.src} alt={m.alt} loading="lazy" style={m.position ? { objectPosition: m.position } : undefined} />
                {m.caption ? <figcaption>{m.caption}</figcaption> : null}
              </figure>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
