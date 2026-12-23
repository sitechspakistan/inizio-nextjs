const STEPS = [
  { title: "Send your logo", body: "A low-res JPG, a screenshot or a phone photo. Send what you have." },
  { title: "We redraw it clean", body: "Every shape becomes crisp, scalable vector art." },
  { title: "We plan the stitches", body: "Underlay holds the fabric steady. Stitch angles are set shape by shape." },
  { title: "You get a machine-ready file", body: "Delivered in 4–5 hours, ready to sew." },
];
const EMBROIDERY_FORMATS = [".DST", ".PES", ".EXP"];
const VECTOR_FORMATS = [".AI", ".EPS", ".SVG", ".PDF"];

export default function HowItWorks() {
  return (
    <section id="how" className="iz-root iz-story">
      <div className="iz-container iz-section iz-story__inner">
        <div className="iz-story__copy">
          <div className="iz-section-head iz-reveal">
            <span className="iz-eyebrow">How it works</span>
            <h2>From your logo to a machine-ready file.</h2>
          </div>
          <ol className="iz-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="iz-step iz-reveal" style={{ "--d": i }}>
                <span className="iz-step__num" aria-hidden="true">{i + 1}</span>
                <span className="iz-step__body">
                  <strong>{s.title}</strong>
                  <span>{s.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="iz-story__visual iz-reveal" style={{ "--d": 1 }}>
          <img
            src="/assets/images/home/how-it-works-grandview.webp"
            alt="GrandView LLC logo before, as digitized artwork, and after, embroidered on three black trucker caps"
            width="1684"
            height="830"
            loading="lazy"
          />
          <div className="iz-formats">
            {EMBROIDERY_FORMATS.map((f) => (
              <span key={f}>{f}</span>
            ))}
            {VECTOR_FORMATS.map((f) => (
              <span key={f} className="is-vector">{f}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
