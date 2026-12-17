"use client";

import { TRUSTPILOT } from "./reviewsData";
import UploadQuoteForm from "./UploadQuoteForm";

const BRANDS = ["01", "03", "04", "05", "06", "07", "09", "10"];

export function Stars() {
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

export default function HomeHero() {
  return (
    <section id="top" className="iz-root iz-hero">
      <div className="iz-hero__bg" aria-hidden="true">
        <span className="iz-blob iz-blob--a" />
        <span className="iz-blob iz-blob--b" />
        <span className="iz-blob iz-blob--c" />
        <span className="iz-hero__stitch" />
      </div>
      <div className="iz-container iz-hero__inner">
        <div className="iz-hero__copy">
          <a href={TRUSTPILOT.url} target="_blank" rel="noopener noreferrer" className="iz-tp-pill">
            <Stars />
            <strong>{TRUSTPILOT.score}</strong>
            <span className="iz-muted">
              {TRUSTPILOT.label} on Trustpilot · {TRUSTPILOT.count} reviews
            </span>
          </a>

          <h1>
            <mark>Top Quality</mark> Embroidery Digitizing &amp; Vector Art Services
          </h1>

          <p className="iz-hero__lead">
            Inizio Solutions is your trusted partner for professional apparel branding. Send us any logo and get back a clean,
            machine-ready embroidery file, a print-ready vector or premium custom patches, fast. Trusted by embroidery shops and
            apparel brands since 2015.
          </p>

          <ul className="iz-checks">
            <li><span className="iz-check" aria-hidden="true">✓</span>4–5 hr standard delivery</li>
            <li><span className="iz-check" aria-hidden="true">✓</span>3 hr rush jobs</li>
            <li><span className="iz-check" aria-hidden="true">✓</span>DST, PES &amp; more</li>
            <li><span className="iz-check" aria-hidden="true">✓</span>First order free</li>
          </ul>

          <div className="iz-stats">
            <div><strong>10K+</strong><span>projects delivered</span></div>
            <div><strong>200+</strong><span>active clients</span></div>
            <div><strong>10+ yrs</strong><span>experience</span></div>
          </div>

          <div className="iz-brands">
            <span className="iz-brands__label">Trusted by brands like</span>
            <div className="iz-brands__row">
              {BRANDS.map((b) => (
                <img key={b} src={`/assets/images/logo/${b}.webp`} alt="Client brand logo" loading="lazy" />
              ))}
            </div>
          </div>
        </div>

        <UploadQuoteForm />
      </div>
    </section>
  );
}
