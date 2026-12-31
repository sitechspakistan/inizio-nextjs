import LogoDrop from "./ui/LogoDrop";

const SAMPLES = [
  { src: "/assets/images/home/patch-chenille.webp", alt: "Chenille patches made by Inizio Solutions" },
  { src: "/assets/images/1.jpeg", alt: "Beanies embroidered with the Blades N Fades logo" },
  { src: "/assets/images/home/patch-embroidered-empire.webp", alt: "Embroidered Empire Dragway patches" },
];

const FACTS = [
  ["4–5 hours", "standard delivery"],
  ["$0", "first order under 6,000 stitches"],
  ["24/7", "free quotes"],
];

/** "Upload a logo" banner used on the home, service, pricing, portfolio and city pages. */
export default function Cta({
  title = "Ready to transform your artwork into a perfect stitch file?",
  body = "Upload your logo and let our experts prepare a flawless embroidery file for you.",
  facts = FACTS,
}) {
  return (
    <section className="iz-root iz-cta">
      <div className="iz-cta__box iz-reveal">
        <div className="iz-cta__copy">
          <h2>{title}</h2>
          <p>{body}</p>
          <ul className="iz-cta__facts">
            {facts.map(([value, label]) => (
              <li key={value}><strong>{value}</strong>{label}</li>
            ))}
          </ul>
          <div className="iz-cta__samples">
            {SAMPLES.map((s) => (
              <img key={s.src} src={s.src} alt={s.alt} loading="lazy" />
            ))}
          </div>
        </div>
        <LogoDrop />
      </div>
    </section>
  );
}
