# Nathan Tyler Johnson — portfolio & shop

A multi-process art site: graphite drawings, reduction-fired ceramics, hand-built
mahogany shelving laminated with colored glass, on-chain editions, and
single-channel video. Next.js 16 (App Router, Turbopack) + React 19, Firestore
for the catalog and orders, Stripe for checkout.

Everything degrades gracefully: with **zero** credentials the site renders from
the JSON catalog in `src/content`, checkout runs in "inquire to purchase" mode,
and inquiries are logged to the server console. Add keys when you want the live
version.

---

## Requirements

| Tool | Version | Notes |
| --- | --- | --- |
| Node | **22.12+** (or 20.19+) | Tailwind 4.3 and Next 16 use `require(esm)`; Node 20.11 fails at build time. |
| npm | 10+ | Ships with Node. |

```bash
npm install
cp .env.example .env.local     # optional at first
npm run dev                    # http://localhost:3000
```

If `node -v` prints something older, npm scripts will fail inside Tailwind's
PostCSS plugin with `require() of ES Module … not supported`. Either upgrade Node
or run the same commands with a newer binary, e.g.:

```powershell
& "C:\path\to\node22\node.exe" node_modules\next\dist\bin\next build
& "C:\path\to\node22\node.exe" node_modules\vitest\vitest.mjs run
```

(Windows note: Turbopack evaluates the PostCSS config in a child `node` process,
so the newer binary has to be first on `PATH` — prepend its folder in the shell
before building, not just for the top-level command.)

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with Turbopack. |
| `npm run build` / `npm start` | Production build and server. |
| `npm run typecheck` | `tsc --noEmit`. |
| `npm test` | Vitest: catalog logic + catalog data integrity. |
| `npm run placeholders` | Regenerates the abstract SVG placeholders in `public/images/placeholder/` from `src/content/artworks.json`. |
| `npm run web-images -- "<folder>"` | Resizes, compresses, uprights, and renames a folder of photos into `public/images/work/`, then prints the `aspect` value for each. `--dry` previews, `--help` lists the options. |
| `npm run seed` | Copies the JSON catalog into Firestore (`npm run seed -- --dry` to preview). |

## Guides

| Document | For |
| --- | --- |
| `docs/THIS-WEEK-MVP.md` | **Start here.** Plain-English, seven-day plan for replacing the 13 example works with 12 of your own: why not SVG, how much resolution a website needs, the phone-photo recipe, the image helper, every catalog field explained, and error fixes. |
| `docs/RUN-LOCALLY.md` | Running the site on your own machine (double-click `start-local.cmd`), what to click through, and fixes for the common errors. |
| `docs/SALES-AND-MARKETING.md` | Selling the work for the first time: product tiers, pricing, photography, channels, **the honest Etsy answer**, a 90-day plan, policies, metrics, and **§12 — profit and revenue tables** (margin and $/hour per product, channel take rates, three year-one scenarios, break-even). |
| `docs/PRINTS-AND-REPRODUCTION.md` | Turning the small pencil drawings into sellable prints: scanning vs camera capture, resolution math, upscaling limits, paper choice, online labs and print-on-demand, edition sizes, packing, and how to list a print in the catalog. |
| `docs/ENLARGING-AND-WATERCOLOR.md` | Taking one 3 × 4 study to 24 × 36 and adding watercolour: the geometry and resolution math, three workflows (hand-finished print, hand-enlarged original, hybrid), the ink-vs-water wash test, paper specifications and where to buy, labs to order from, pricing, edition labelling, and the catalog entry. |


---

## Editing the catalog

`src/content/artworks.json` and `src/content/collections.json` are the source of
truth. Both are validated by zod schemas in `src/lib/types.ts`, so a typo fails
`npm test` and `npm run build` instead of shipping a broken page.

```jsonc
{
  "slug": "hollow-ridge",          // kebab-case, used as the Firestore doc id + URL
  "title": "Hollow Ridge",
  "year": 2025,
  "category": "pencil",            // pencil | ceramic | wood-glass | furniture | nft | video
  "collection": "paper-ground",    // must match a slug in collections.json
  "medium": "Graphite on bristol",
  "dimensions": "22 × 30 in",
  "description": "…",
  "images": [{ "url": "/images/placeholder/hollow-ridge-1.svg", "alt": "…" }],
  "aspect": "4 / 5",               // frame ratio for the grid
  "priceCents": 140000,            // null or omitted = "Inquire"
  "currency": "usd",
  "status": "available",           // available | sold | reserved | nfs
  "unique": true,                  // one-of-one: marked sold by the webhook
  "featured": true,                // lifted onto the home page
  "order": 10,
  "tags": ["drawing"],
  "nft": { "chain": "base", "edition": "1/1" },        // optional, drives /on-chain
  "video": { "provider": "vimeo", "id": "" }           // optional, drives the player
}
```

**Images.** Keep files in `public/images/…` and reference them with a leading
`/`. Remote images must be allowlisted in `next.config.ts` (`images.remotePatterns`);
Firebase Storage hosts are already allowed. The shipped placeholders are
generated abstractions — replace `images[].url` with real photography whenever a
shot is ready, one entry at a time.

**Video.** `video.id` is the YouTube or Vimeo id. While it is empty the poster
card renders instead of an iframe, so the page never ships a dead embed.

**On-chain.** Works with an `nft` object appear in the registry table and the
minted grid on `/on-chain`. `openseaUrl` should be the real asset link.

### Moving the catalog to Firestore

```bash
# 1. put FIREBASE_SERVICE_ACCOUNT_KEY in .env.local (see .env.example)
npm run seed -- --dry     # prints what would be written
npm run seed              # upserts artworks/ and collections/, keyed by slug
```

---

## Commerce (Stripe)

Checkout is created server-side in `src/app/api/checkout/route.ts` from catalog
data only — the browser posts slugs, never prices. The webhook
(`src/app/api/stripe/webhook/route.ts`) records the order in Firestore and marks
one-of-one works sold.

1. `STRIPE_SECRET_KEY` — [dashboard.stripe.com/apikeys](https://dashboard.stripe.com/apikeys)
2. `STRIPE_WEBHOOK_SECRET` — add an endpoint pointing at `/api/stripe/webhook`
   with events `checkout.session.completed` and `checkout.session.async_payment_succeeded`
3. Local testing:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Optional: `STRIPE_AUTOMATIC_TAX=true` once tax is configured, and
`STRIPE_SHIPPING_COUNTRIES=US,CA` to restrict the address form.

Without a secret key the buy panel falls back to an inquiry CTA, so the shop is
still usable before payments go live.

## Studio dashboard (`/studio`)

Private, `noindex`, and gated by an httpOnly session cookie:

1. Enable **Email/Password** and **Google** in Firebase Authentication.
2. Create your own account, then list its email in `ADMIN_EMAILS`
   (comma separated, e.g. `ADMIN_EMAILS=ntjson@gmail.com,assistant@example.com`).
3. Set the five `NEXT_PUBLIC_FIREBASE_*` values plus
   `FIREBASE_SERVICE_ACCOUNT_KEY` (paste the service-account JSON on one line, or
   base64 it with `base64 -w0 serviceAccount.json`).
4. Add your domain under Authentication → Settings → Authorized domains.

Sign-in happens in the browser (`src/components/studio-login.tsx`) and the ID
token is exchanged for a cookie at `/api/auth/session`. The browser never reads
Firestore — all reads and writes go through the server with the Admin SDK, so
`firestore.rules` denies client access entirely.

## Deployment

Any Node host works; Vercel is the least work (Turbopack builds are supported
natively). Set these environment variables in the project:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET
NEXT_PUBLIC_FIREBASE_API_KEY, NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
NEXT_PUBLIC_FIREBASE_PROJECT_ID, NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
NEXT_PUBLIC_FIREBASE_APP_ID
FIREBASE_SERVICE_ACCOUNT_KEY
ADMIN_EMAILS
```

`NEXT_PUBLIC_SITE_URL` drives canonical URLs, `sitemap.xml`, `robots.txt`, and
Stripe's return URLs — it must be the real origin in production.

## Project structure

```
src/
  app/
    page.tsx                 home: hero, selected work, on-chain, video
    work/                     index + /work/[slug] (VisualArtwork JSON-LD)
    collections/              index + /collections/[slug]
    on-chain/                 registry of minted work
    commissions/ about/ contact/
    checkout/success/         post-payment receipt page
    studio/                   private dashboard (orders, inquiries, status)
    api/checkout|inquiries|auth/session|stripe/webhook
    sitemap.ts robots.ts not-found.tsx globals.css
  components/                 header, footer, cards, buy panel, forms, players
  content/                    artworks.json, collections.json
  lib/                        catalog, content, types, validation, stripe,
                              firebase-admin, firebase-client, auth, format, site
scripts/
  generate-placeholders.mjs   abstract SVGs for every image slot
  prepare-web-images.mjs      photo folder -> resized, compressed, kebab-cased JPEGs
  seed-firestore.mjs          JSON catalog -> Firestore
  lib/firebase-admin.mjs      shared Admin SDK bootstrap for scripts
docs/
  THIS-WEEK-MVP.md            12 real pieces on the site: plain-English, seven-day plan
  RUN-LOCALLY.md              running the site on your own machine
  SALES-AND-MARKETING.md      first-time selling playbook (pricing, channels, Etsy, 90-day plan,
                              profit and revenue tables in section 12)
  PRINTS-AND-REPRODUCTION.md  scan -> print: capture, labs, paper, editions, packing, framing
  ENLARGING-AND-WATERCOLOR.md 3 x 4 study -> 24 x 36, three workflows, the wash test, paper specs
start-local.cmd               double-click launcher for the local preview
stop-local.cmd                double-click shutdown (frees port 3000)
```

## Tests

```bash
npm test          # 26 specs: sorting, filtering, labels, catalog integrity
npm run typecheck
```

`src/lib/__tests__/content.test.ts` parses the real catalog and asserts slugs are
unique, collection references resolve, images exist on disk, featured work is
present, and pricing never contradicts status.

## Before launch

- [ ] Replace the placeholder SVGs with photography (`images[].url`)
- [ ] Set the real OpenSea profile in `src/lib/site.ts` (`opensea`)
- [ ] Fill in video ids for the works that have video
- [ ] Confirm `ADMIN_EMAILS` and the studio account
- [ ] Point `NEXT_PUBLIC_SITE_URL` at the live domain
- [ ] Add a Stripe webhook endpoint for the production URL
- [ ] Run `npm run seed` so Firestore matches the JSON catalog

