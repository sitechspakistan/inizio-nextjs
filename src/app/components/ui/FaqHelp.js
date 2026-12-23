/** Photo + contact card shown beside every FAQ list. */
export default function FaqHelp() {
  return (
    <div className="iz-faqhelp iz-reveal">
      <div className="iz-faqhelp__photo">
        <img src="/assets/images/portfolio/machine.jpg" alt="Embroidery machine stitching a colorful floral design in a hoop" loading="lazy" />
      </div>
      <div className="iz-faqhelp__body">
        <h3>Can’t find your answer?</h3>
        <p>Send us your logo or your question. Our team replies 24/7.</p>
        <div className="iz-faqhelp__actions">
          <a className="iz-btn iz-btn--teal" href="https://wa.me/13027791338" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-whatsapp" aria-hidden="true"></i> WhatsApp us
          </a>
          <a className="iz-btn iz-btn--ghost" href="tel:+13027791338">+1 (302) 779-1338</a>
        </div>
        <a className="iz-faqhelp__mail" href="mailto:orders@iniziosolutions.com">orders@iniziosolutions.com</a>
      </div>
    </div>
  );
}
