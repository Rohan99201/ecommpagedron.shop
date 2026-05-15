# Brainstore — E-Commerce Demo with Google Tag Gateway

A Next.js 14 e-commerce store with full GA4 ecommerce dataLayer, ready for
**Google Tag Gateway** — Google's free, no-server-required solution for routing
GTM/GA4 requests through your own domain via Cloudflare.

---

## 🚀 Deploy to Vercel

```bash
cd ecom-sgtm
npm install
cp .env.example .env.local
# Edit .env.local → set NEXT_PUBLIC_GTM_ID=GTM-MSQNNK5R
npm run dev
# When ready:
npx vercel --prod
```

In Vercel → Settings → Environment Variables, add:
- `NEXT_PUBLIC_GTM_ID` → your GTM container ID (e.g. `GTM-MSQNNK5R`)

That's it for the Next.js side. Google Tag Gateway is configured entirely inside GTM + Cloudflare.

---

## What is Google Tag Gateway?

A **free Google feature** that routes your GA4 / GTM / Google Ads requests through
your **own domain** instead of googletagmanager.com or google-analytics.com.

| Without Tag Gateway | With Tag Gateway |
|---|---|
| `googletagmanager.com/gtm.js` | `yoursite.com/a/g/c/gtm.js` |
| `google-analytics.com/g/collect` | `yoursite.com/a/g/c/collect` |

Because the requests go to your own domain, **some** browser extensions that block
Google's domains no longer block your tracking.

**Important caveats:**
- Reduces the impact of *some* blockers, not all. Ghostery still blocks.
- Does NOT extend cookie lifetime on its own (that needs server-side GTM).
- Some requests will still go directly to Google's servers (especially EU traffic).
- Not a replacement for server-side GTM — a free, low-effort upgrade.

---

## Google Tag Gateway Setup — Step by Step

### Requirements
- A GTM Web container (`GTM-MSQNNK5R`)
- Your site behind **Cloudflare** (free plan works)
- No server, no Cloud Run, no extra cost

---

### Step 1 — Connect your domain to Cloudflare

1. Sign up at [cloudflare.com](https://cloudflare.com) (free plan)
2. Add your site and follow Cloudflare's DNS setup wizard
3. Update your domain's nameservers to point at Cloudflare's

If hosting on Vercel: add a CNAME in Cloudflare pointing your domain at `cname.vercel-dns.com`.

---

### Step 2 — Enable Google Tag Gateway in GTM

1. Go to [tagmanager.google.com](https://tagmanager.google.com)
2. Open your container → click **Admin** in the top tab
3. Under the Container section, find **Google Tag Gateway** (shows "Not set up")
4. Click it, read the overview, then click **Continue**

---

### Step 3 — Configure the measurement path

On the setup page:

- **Measurement path** — the subfolder on your domain where requests route (e.g. `/a/g/c`). Keep the default unless it conflicts with existing routes.
- Click **Sign in to Cloudflare** → click **Allow** to grant GTM access
- Click **Complete setup**

GTM automatically configures a Cloudflare Worker on your account. Done.

---

### Step 4 — Verify Cloudflare injected the snippet

1. Go to your live site → right-click → **View Page Source**
2. Look for a GTM snippet loading from `yoursite.com/[path]/gtm.js` instead of `googletagmanager.com/gtm.js`

> Cloudflare injects this at the CDN edge — your server source code is unchanged.
> The Next.js app's own `GTMScript.js` snippet coexists safely — GTM detects
> the duplicate and only runs one container.

---

### Step 5 — Verify in DevTools

1. Chrome DevTools → **Network** tab
2. Filter by your measurement path (e.g. `/a/g/c`)
3. Reload the page — you should see `gtm.js` and GA4 collect calls going to **your domain**

---

### Step 6 — Verify with GTM Preview

1. GTM → click **Preview** → enter your site URL
2. Browse: add to cart, checkout, complete purchase
3. All dataLayer events appear in the GTM Preview panel

---

## DataLayer Events Fired

All follow the [GA4 Ecommerce spec](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce).

| Interaction | Event | Key data |
|---|---|---|
| Any page load | `page_view` | page_path, page_title |
| Product grid loads | `view_item_list` | all products + list name |
| Click product card | `select_item` | product + index |
| Open quick-view modal | `view_item` | product + value |
| Add to Cart | `add_to_cart` | product + quantity + value |
| Remove from Cart | `remove_from_cart` | product + quantity |
| Open Cart page | `view_cart` | all cart items + value |
| Proceed to Checkout | `begin_checkout` | all items + value |
| Submit shipping form | `add_shipping_info` | items + shipping_tier |
| Submit payment form | `add_payment_info` | items + payment_type |
| Place Order | `purchase` | transaction_id + value + items |

---

## Project Structure

```
ecom-sgtm/
├── components/
│   ├── GTMScript.js       # Standard GTM snippet (Cloudflare overrides automatically)
│   ├── Navbar.js
│   ├── ProductCard.js
│   └── ProductModal.js
├── lib/
│   ├── dataLayer.js       # All GA4 ecommerce event helpers
│   ├── CartContext.js     # Cart state — auto-fires add/remove events
│   └── products.js        # Product catalogue
├── pages/
│   ├── _app.js            # CartProvider + GTM on all pages
│   ├── index.js           # Product listing
│   ├── cart.js            # Cart page
│   ├── checkout.js        # 3-step checkout
│   └── confirmation.js    # Order confirmation
├── .env.example           # Only NEXT_PUBLIC_GTM_ID needed
└── vercel.json
```

---

## Tag Gateway vs Server-Side GTM

| Situation | Use |
|---|---|
| GA4 + Google Ads + client-side GTM | Tag Gateway — free, no server |
| Already on server-side GTM + custom loader | Neither — sGTM already covers it |
| Mix of Google + non-Google tags | Tag Gateway still helps |
| Need cookie lifetime extension (ITP bypass) | Full server-side GTM required |

---

## References

- [Google Tag Gateway docs](https://support.google.com/tagmanager/answer/14527230)
- [Analytics Mania guide](https://www.analyticsmania.com/post/google-tag-gateway/)
- [GA4 Ecommerce spec](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce)
