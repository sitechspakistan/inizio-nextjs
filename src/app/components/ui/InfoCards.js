/** Plain text cards. items: [{ title, body }] */
export default function InfoCards({ eyebrow, title, items }) {
  return (
    <section className="iz-root iz-container iz-section">
      <div className="iz-section-head iz-reveal iz-tiles__head">
        {eyebrow && <span className="iz-eyebrow">{eyebrow}</span>}
        <h2 className="iz-h2">{title}</h2>
      </div>
      <div className="iz-infocards">
        {items.map((c, i) => (
          <article key={c.title} className="iz-infocard iz-reveal" style={{ "--d": i % 4 }}>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
