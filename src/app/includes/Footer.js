import Link from "next/link";
import { CookieSettingsButton } from "../components/CookieConsent";

const PAYMENTS = [
  ["paypal", "PayPal"],
  ["visa", "Visa"],
  ["master-card", "Mastercard"],
  ["amex", "American Express"],
  ["Applypay-03", "Apple Pay"],
];

export default function Footer() {
  return (
    <footer className="iz-root iz-footer">
      <div className="iz-container iz-footer__inner">
        <div className="iz-footer__cols">
          <div className="iz-footer__brand">
            <Link href="/" aria-label="Inizio Solutions home">
              <img src="/assets/images/inizo-logo-removebg-preview.png" alt="Inizio Solutions" width="190" height="44" />
            </Link>
            <p>Embroidery digitizing, vector art and custom patches for the USA since 2015.</p>
            <div className="iz-footer__social">
              <a href="https://www.facebook.com/iniziosolutionsllc/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="is-facebook">
                <i className="fab fa-facebook-f" aria-hidden="true"></i>
              </a>
              <a href="https://www.instagram.com/iniziosolutions/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="is-instagram">
                <i className="fab fa-instagram" aria-hidden="true"></i>
              </a>
              <a href="https://www.linkedin.com/company/iniziosolutions/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="is-linkedin">
                <i className="fab fa-linkedin-in" aria-hidden="true"></i>
              </a>
              <a href="https://x.com/Iniziosolutions" target="_blank" rel="noopener noreferrer" aria-label="X" className="is-x">
                {/* drawn here because the site's icon font has no X logo */}
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
            <ul className="iz-footer__pay" aria-label="Payment options">
              {PAYMENTS.map(([file, name]) => (
                <li key={file}>
                  <img src={`/assets/images/payment/${file}.webp`} alt={name} loading="lazy" />
                </li>
              ))}
              <li>Wire</li>
            </ul>
          </div>

          <div className="iz-footer__col">
            <strong>Services</strong>
            <Link href="/services/embroidery-digitizing">Embroidery Digitizing</Link>
            <Link href="/services/vector-art">Vector Art</Link>
            <Link href="/services/custom-patches">Custom Patches</Link>
            <Link href="/services/custom-embroidery">Custom Embroidery</Link>
            <Link href="/caps">Caps</Link>
            <a href="https://www.etsy.com/shop/iniziosolutionsshop/?etsrc=sdt" target="_blank" rel="noopener noreferrer">Etsy Shop</a>
          </div>

          <div className="iz-footer__col">
            <strong>Company</strong>
            <Link href="/about-us">About Us</Link>
            <Link href="/our-team">Our Team</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/portfolio">Portfolio</Link>
            <a href="https://www.behance.net/iniziosolutionsllc" target="_blank" rel="noopener noreferrer">Behance</a>
            <Link href="/blog">Blog</Link>
            <Link href="/place-an-order">Place an Order</Link>
          </div>

          <div className="iz-footer__col">
            <strong>Contact</strong>
            <a href="https://maps.app.goo.gl/m5ZVT8chR1iBS3fj8" target="_blank" rel="noopener noreferrer">
              131 Continental Dr Ste 305, Newark, DE 19713, USA
            </a>
            <a href="mailto:orders@iniziosolutions.com">orders@iniziosolutions.com</a>
            <a href="tel:+13027791338">+1 (302) 779-1338</a>
          </div>
        </div>

        <div className="iz-footer__bottom">
          <span>
            © Inizio Solutions {new Date().getFullYear()}. All rights reserved. Designed &amp; Developed by{" "}
            <a href="https://sitechs.co" target="_blank" rel="noopener noreferrer">Sitechs</a>.
          </span>
          <span className="iz-footer__legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-conditions">Terms &amp; Conditions</Link>
            <CookieSettingsButton />
          </span>
        </div>
      </div>
    </footer>
  );
}
