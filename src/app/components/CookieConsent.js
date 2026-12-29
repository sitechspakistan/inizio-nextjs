"use client";

import Link from "next/link";
import Script from "next/script";
import { openCookieSettings, setConsent, useShowBanner, useTrackingAllowed } from "@/lib/consent";
import MetaPixel from "./MetaPixel";

const GA_ID = "G-QZLZ17ENJT";

/** Cookie banner, plus the tracking scripts that wait for "Accept". Rendered once in the root layout. */
export default function CookieConsent() {
  const allowed = useTrackingAllowed();
  const show = useShowBanner();

  return (
    <>
      {allowed && (
        <>
          {/* first, because it takes personal details out of the address */}
          <MetaPixel />
          <Script id="ga-src" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
          <Script id="ga-init">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
          </Script>
        </>
      )}
      {show && (
        <section className="iz-root iz-cookies" aria-label="Cookie consent">
          <strong>Cookies on this site</strong>
          <p>
            We’d like to use Google Analytics and Meta cookies to see how the site is used and measure our ads. They stay
            off unless you accept. <Link href="/privacy-policy" className="iz-link">Privacy Policy</Link>
          </p>
          <div className="iz-cookies__actions">
            <button type="button" className="iz-btn iz-btn--outline" onClick={() => setConsent("declined")}>Decline</button>
            <button type="button" className="iz-btn iz-btn--ink" onClick={() => setConsent("accepted")}>Accept</button>
          </div>
        </section>
      )}
    </>
  );
}

export function CookieSettingsButton() {
  return <button type="button" onClick={openCookieSettings}>Cookie Settings</button>;
}
