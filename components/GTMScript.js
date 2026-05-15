// components/GTMScript.js
// ─────────────────────────────────────────────────────────────────────────────
// Standard GTM snippet — works as a fallback when Google Tag Gateway
// (Cloudflare) is NOT yet configured, and also works alongside it.
//
// HOW GOOGLE TAG GATEWAY WORKS (no server required):
//   When Cloudflare is configured via GTM Admin → Google Tag Gateway, Cloudflare
//   automatically INJECTS a modified GTM snippet into every HTML page it serves.
//   That injected snippet points gtm.js at your own domain subfolder
//   (e.g. yoursite.com/a/g/c...) instead of googletagmanager.com.
//
//   This means:
//   - You do NOT need to change this file for Tag Gateway to work.
//   - The snippet below is just a clean fallback / local dev setup.
//   - Cloudflare's injected snippet will coexist with this one safely —
//     GTM detects the duplicate and only runs one container.
//
// .env.local:
//   NEXT_PUBLIC_GTM_ID=GTM-MSQNNK5R   ← your Web Container ID
// ─────────────────────────────────────────────────────────────────────────────
import Script from 'next/script';

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

export default function GTMScript() {
  if (!GTM_ID) return null;

  // Standard GTM dataLayer init + loader.
  // Google Tag Gateway (Cloudflare) will override/supplement this automatically.
  const initScript = `
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
  `;

  return (
    <>
      {/* dataLayer init — must run before GTM loads */}
      <Script id="gtm-init" strategy="beforeInteractive">
        {initScript}
      </Script>

      {/* Standard GTM loader from Google CDN.
          After Tag Gateway is set up, Cloudflare injects its own version
          pointing at your domain subfolder — this one becomes the fallback. */}
      <Script
        id="gtm-script"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}

// Noscript fallback — place inside <body> via _document.js if needed
export function GTMNoScript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        title="GTM"
      />
    </noscript>
  );
}
