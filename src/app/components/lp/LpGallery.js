"use client";

import { useState } from "react";

const D = "/assets/images/portfolio/digitizing";
const P = "/assets/images/portfolio/custom-patch";

// Sample categories for the landing page gallery. Add or move images here.
const TABS = [
  {
    label: "Real stitch-outs",
    images: [
      { src: "/assets/images/Blades.png", alt: "Embroidery machine stitching a logo onto a black beanie" },
      { src: "/assets/images/1.jpeg", alt: "Beanies embroidered with a client logo" },
      { src: `${P}/2.jpeg`, alt: "Embroidered patches stitched from Inizio files" },
      { src: `${P}/3.jpeg`, alt: "Leather and embroidered patches" },
      { src: `${P}/1.jpg`, alt: "Embroidered emergency services patch" },
      { src: `${P}/5.jpg`, alt: "Assorted embroidered custom patches" },
    ],
  },
  {
    label: "Logos & left chest",
    images: [
      { src: `${D}/4.webp`, alt: "Army National Guard badge digitized for embroidery" },
      { src: `${D}/6.webp`, alt: "Blue Collar Connect logo digitized for embroidery" },
      { src: `${D}/9.webp`, alt: "Drip Stop Plumbing logo digitized for embroidery" },
      { src: `${D}/16.webp`, alt: "Continental Hotel logo digitized for embroidery" },
      { src: `${D}/19.webp`, alt: "Smooth Mortuary Transport logo digitized for embroidery" },
      { src: `${D}/18.webp`, alt: "College letter logo digitized for embroidery" },
    ],
  },
  {
    label: "Mascots & characters",
    images: [
      { src: `${D}/1.webp`, alt: "Cartoon character digitized for embroidery" },
      { src: `${D}/2.webp`, alt: "Princess character digitized for embroidery" },
      { src: `${D}/20.webp`, alt: "Turtle characters digitized for embroidery" },
      { src: `${D}/25.webp`, alt: "Wolf mascot digitized for embroidery" },
      { src: `${D}/15.webp`, alt: "Bulldog academy mascot digitized for embroidery" },
      { src: `${D}/3.webp`, alt: "Eagle mascot digitized for embroidery" },
    ],
  },
  {
    label: "Photo & detailed art",
    images: [
      { src: `${D}/8.webp`, alt: "Dog photo digitized for embroidery" },
      { src: `${D}/10.webp`, alt: "Racehorse and jockey digitized for embroidery" },
      { src: `${D}/11.webp`, alt: "Detailed illustration digitized for embroidery" },
      { src: `${D}/12.webp`, alt: "Farm machine digitized for embroidery" },
      { src: `${D}/13.webp`, alt: "Detailed scene digitized for embroidery" },
      { src: `${D}/14.webp`, alt: "Floral line art digitized for embroidery" },
    ],
  },
  {
    label: "Badges & emblems",
    images: [
      { src: `${D}/5.webp`, alt: "Round academy emblem digitized for embroidery" },
      { src: `${D}/17.webp`, alt: "Martial arts badge digitized for embroidery" },
      { src: `${D}/22.webp`, alt: "USA shield digitized for embroidery" },
      { src: `${D}/23.webp`, alt: "White Eagle Cup emblem digitized for embroidery" },
      { src: `${D}/24.webp`, alt: "Vocal jazz lettering digitized for embroidery" },
      { src: `${D}/7.webp`, alt: "Basketball logo digitized for embroidery" },
    ],
  },
];

export default function LpGallery() {
  const [active, setActive] = useState(0);

  return (
    <div className="iz-lp-gallery">
      <div className="iz-lp-gallery__tabs" role="tablist" aria-label="Sample categories">
        {TABS.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            id={`lp-tab-${i}`}
            aria-selected={active === i}
            aria-controls="lp-gallery-panel"
            className="iz-chip"
            onClick={() => setActive(i)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div id="lp-gallery-panel" role="tabpanel" aria-labelledby={`lp-tab-${active}`} className="iz-lp-gallery__grid">
        {TABS[active].images.map((img) => (
          <figure key={img.src}>
            <img src={img.src} alt={img.alt} loading="lazy" />
          </figure>
        ))}
      </div>
    </div>
  );
}
