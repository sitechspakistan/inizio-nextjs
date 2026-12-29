import Script from "next/script";

const PIXEL_ID = "1508246187947403";

// Meta (Facebook) Pixel. Loaded once in the root layout; Meta's script also records
// a PageView on client-side navigation, so don't add a second "PageView" call per route.
// The first lines take personal details and Stripe's secret out of the address,
// because the pixel sends the page address to Meta.
const SNIPPET = `
(function(){
  var url = new URL(window.location.href), found = false;
  ['name','email','phone','payment_intent_client_secret'].forEach(function(key){
    if (url.searchParams.has(key)) { url.searchParams.delete(key); found = true; }
  });
  if (found) window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
})();
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${PIXEL_ID}');
fbq('track', 'PageView');
`;

export default function MetaPixel() {
  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">{SNIPPET}</Script>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}
