"use client";

import { useRef, useState } from "react";
import Gallery from "./ui/Gallery";
import BehanceBadge from "./ui/BehanceBadge";

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

// Before/after comparisons: shown whole, two tiles wide.
const BEFORE_AFTER = [
  "Chapman Farms logo before and after embroidery on a cap and beanie",
  "Detailed tractor artwork before and after embroidery on a trucker cap",
  "Military unit emblem before and after embroidery on a trucker cap",
  "Sniff It Out Scout logo before and after embroidery on a cap",
  "The Drain Farmer patch before and after embroidery on beanies",
  "Plow King Sales logo before and after embroidery on a cap and beanie",
  "Eagle Eyes Restoration logo before and after embroidery on beanies",
  "GrandView LLC logo before and after embroidery on trucker caps",
].map((alt, i) => ({ src: `/assets/images/portfolio/mix-img/before-after-${i + 1}.jpg`, alt, wide: true }));

const TABS = [
  {
    key: "digitizing",
    label: "Embroidery Digitizing",
    images: [
      ...BEFORE_AFTER,
      ...[1, ...range(3, 25)].map((n) => ({
        src: `/assets/images/portfolio/digitizing/${n}.webp`,
        alt: "Embroidery digitizing sample | Inizio Solutions",
      })),
    ],
  },
  {
    key: "vector-art",
    label: "Vector Art Conversion",
    images: range(1, 35).map((n) => ({
      src: `/assets/images/portfolio/vector-art/${n}.jpg`,
      alt: "Vector art conversion sample | Inizio Solutions",
    })),
  },
  {
    key: "custom-patch",
    label: "Custom Patches",
    images: ["1.jpg", "2.jpeg", "3.jpeg", "4.png", "5.jpg", "6.jpg", "7.jpg"].map((f) => ({
      src: `/assets/images/portfolio/custom-patch/${f}`,
      alt: "Custom patch sample | Inizio Solutions",
    })),
  },
];

export default function Portfolio({ type = "digitizing" }) {
  const initial = Math.max(0, TABS.findIndex((t) => t.key === type));
  const [active, setActive] = useState(initial);
  const tabRefs = useRef([]);

  function onKeyDown(e) {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + TABS.length) % TABS.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  const tab = TABS[active];

  return (
    <section className="iz-root iz-container iz-section iz-services">
      <div className="iz-portfolio__head">
        <div role="tablist" aria-label="Portfolio categories" className="iz-tabs" onKeyDown={onKeyDown}>
          {TABS.map((t, i) => (
            <button
              key={t.key}
              ref={(el) => (tabRefs.current[i] = el)}
              type="button"
              role="tab"
              id={`pf-tab-${i}`}
              aria-selected={active === i}
              aria-controls="pf-panel"
              tabIndex={active === i ? 0 : -1}
              className="iz-tab"
              onClick={() => setActive(i)}
            >
              {t.label} <span style={{ opacity: 0.55, fontWeight: 600 }}>({t.images.length})</span>
            </button>
          ))}
        </div>
        <BehanceBadge />
      </div>
      <div role="tabpanel" id="pf-panel" aria-labelledby={`pf-tab-${active}`}>
        <Gallery key={tab.key} images={tab.images} />
      </div>
    </section>
  );
}
