import Link from "next/link";

// Price per patch. Change the numbers here.
// Quantities start at 50 because that is the minimum order in the patch FAQs.
const PATCH_SIZE = "3″";
const PATCH_PRICES = [
  { qty: "50", each: "$3.90" },
  { qty: "100", each: "$3.20" },
  { qty: "250", each: "$2.50" },
  { qty: "500", each: "$2.05" },
  { qty: "1,000", each: "$1.70" },
];

export default function PatchPricing() {
  return (
    <section id="patches" className="iz-root iz-container iz-section iz-patchprice">
      <div className="iz-patchprice__panel iz-reveal">
        <div className="iz-patchprice__copy">
          <span className="iz-eyebrow">Custom patches</span>
          <h2 className="iz-h2">The more you order, the less each patch costs.</h2>
          <p>
            Prices are for a {PATCH_SIZE} embroidered patch with iron-on or sew-on backing. You get a sample to review in 1–2 days,
            and we usually ship 7–10 days after you approve it.
          </p>
          <Link href="/place-an-order?type=Custom+Patches" className="iz-btn iz-btn--teal">Order patches</Link>
        </div>

        <div className="iz-patchprice__photo">
          <img
            src="/assets/images/home/patch-embroidered-empire.webp"
            alt="Embroidered Empire Dragway patches made by Inizio Solutions"
            width="900"
            height="1200"
            loading="lazy"
          />
        </div>

        <ul className="iz-patchprice__tiers">
          {PATCH_PRICES.map((p) => (
            <li key={p.qty}>
              <span>{p.qty} patches</span>
              <strong>
                {p.each} <small>each</small>
              </strong>
            </li>
          ))}
        </ul>
      </div>

      <p className="iz-pricing__foot iz-reveal">
        Need another size, Velcro backing, or woven, PVC, leather or chenille patches?{" "}
        <Link href="/place-an-order?type=Custom+Patches" className="iz-link">Get a free patch quote →</Link>
      </p>
    </section>
  );
}
