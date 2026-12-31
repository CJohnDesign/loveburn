import Script from "next/script";
import { LIVE } from "@/lib/live";

// The same Google Tag Manager container and Google Analytics property that
// theloveburn.com loads today (read from its page source, 2026-12-07), so their
// numbers carry on after the switch. Loaded only on the live site (lib/live.ts):
// a preview sends nothing to their accounts. Their Messenger chat plugin is not
// carried over: Meta shut that plugin down.
const GTM = "GTM-ML6DBJF";
const GA = "G-LL02X12BFG";

export function Analytics() {
  if (!LIVE) return null;
  return (
    <>
      <Script id="gtm" strategy="lazyOnload">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="lazyOnload" />
      <Script id="ga" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA}');`}
      </Script>
    </>
  );
}
