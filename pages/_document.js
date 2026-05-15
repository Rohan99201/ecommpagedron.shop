// pages/_document.js
// ─────────────────────────────────────────────────────────────────────────────
// Next.js custom Document — the only place you can inject directly into
// <head> and immediately after <body> as GTM requires.
// ─────────────────────────────────────────────────────────────────────────────
import { Html, Head, Main, NextScript } from 'next/document';

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* ── GTM Snippet 1 of 2 ──────────────────────────────────────────
            Paste as HIGH in <head> as possible (GTM requirement).
            When Google Tag Gateway (Cloudflare) is active, Cloudflare will
            replace the googletagmanager.com src with your own domain path.
        ─────────────────────────────────────────────────────────────────── */}
        {GTM_ID && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
(function(w,d,s,l,i){
  w[l]=w[l]||[];
  w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
  var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),
      dl=l!='dataLayer'?'&l='+l:'';
  j.async=true;
  j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
  f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');
              `.trim(),
            }}
          />
        )}
      </Head>
      <body>
        {/* ── GTM Snippet 2 of 2 ──────────────────────────────────────────
            Immediately after opening <body> tag (GTM requirement).
            noscript fallback for browsers with JS disabled.
        ─────────────────────────────────────────────────────────────────── */}
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
              title="Google Tag Manager"
            />
          </noscript>
        )}

        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
