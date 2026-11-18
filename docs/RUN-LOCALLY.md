# Running the site on your own computer

This is the "just look at it" guide. No accounts, keys, or internet services are
needed — with an empty `.env.local` the site reads the catalog straight out of
`src/content/` and every page works.

> Replacing the example works with your own 12 pieces? Start with
> **`docs/THIS-WEEK-MVP.md`** — it covers the photos, the image helper, and every catalog
> field in plain English. Come back here if the site won't start.

## Option A — double click (easiest)

1. Open `C:\Users\Lenovo\Documents\Nathan\Art\ART SITE` in File Explorer.
2. Double click **`start-local.cmd`**.
3. A black window opens, prints `Node in use: v22.20.0`, then a line like
   `✓ Ready in 2.6s`, and your browser opens **http://localhost:3000**.
4. Leave the black window open while you click around. Closing it, or pressing
   `Ctrl + C` inside it, stops the site.

The first run also installs dependencies, which can take a few minutes.

## Stopping it

Double click **`stop-local.cmd`**. It closes the preview window, ends any leftover
dev server still holding port 3000, and tells you whether the port is free. Use it
if the preview window was closed with the X and port 3000 is still busy, or if the
site went unresponsive.

Why a script instead of just closing the window: on Windows, closing a console
window does not always end the `node` process it started, and the next launch then
fails with *"Port 3000 is in use."* `stop-local.cmd` guarantees the port is
released.

## Option B — from a terminal

```powershell
cd "C:\Users\Lenovo\Documents\Nathan\Art\ART SITE"
$env:PATH = "C:\Users\Lenovo\node-v22.20.0-win-x64;$env:PATH"
node node_modules\next\dist\bin\next dev -p 3000
```

Always include the `$env:PATH` line. The default `node` on this machine is
v20.11 and the Tailwind 4 plugin refuses to run on it (see Troubleshooting).

## What to click through

| URL | What it proves |
| --- | --- |
| `/` | Home — hero, selected work, on-chain strip, video, studio note |
| `/work` | Catalog grid + category filters |
| `/work/hollow-ridge` | Artwork detail, price, "Inquire to purchase" |
| `/collections` and `/collections/clay` | Collection index and detail |
| `/on-chain` | Minted registry table |
| `/commissions` | Commission funnel, deposit and lead-time copy |
| `/about` | Bio, process, CV blocks |
| `/contact` | Inquiry form (works with zero credentials) |
| `/studio` | Private dashboard — shows the sign-in screen |
| `/checkout/success` | Post-payment receipt page (reads `?session_id=`) |
| `/sitemap.xml`, `/robots.txt` | SEO files |
| `/anything-else` | Custom 404 page |

Verified locally: all of the above return `200`, the 404 page returns `404`.

## Try the forms

The inquiry form on `/contact` really submits:

* With no Firebase credentials it returns `{ "ok": true, "persisted": false }` and
  the message is printed in the black window. Nothing is stored.
* With Firebase configured the inquiry is written to the `inquiries` collection
  and appears on `/studio`.

Checkout degrades on purpose:

* With no `STRIPE_SECRET_KEY`, the artwork page shows **Inquire to purchase**
  instead of a buy button (an inquiry link with the piece pre-filled).
* If you call `/api/checkout` directly you get HTTP 503 with a friendly message.

To test a real card payment locally you need Stripe **test** keys plus the CLI
(`stripe listen --forward-to localhost:3000/api/stripe/webhook`), then pay with
card `4242 4242 4242 4242`, any future expiry, any CVC. Use test keys only — real
cards will be charged for real.

## Editing content while it runs

Everything you will want to change is plain JSON and image files:

| Want to change | Edit |
| --- | --- |
| Titles, prices, descriptions, status, shipping copy | `src/content/artworks.json` |
| Collection names, blurbs, hero images | `src/content/collections.json` |
| Email, Instagram, OpenSea, location, tagline | `src/lib/site.ts` |
| Photos | drop files in `public/images/…`, then point `images[].url` at them |

Save the file and the browser refreshes itself. If a JSON file is malformed the
page shows a build error with the line number — fix the comma and it recovers.

A quick safety check after editing:

```powershell
npm test          # validates the catalog: unique slugs, real image files, pricing rules
```

## Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `require() of ES Module … magic-string … not supported` | An old `node` (v20.11) is being used | Prepend the Node 22 folder to `PATH` as shown above, or use `start-local.cmd`, which does it for you |
| `Node in use: v20.x` in the launcher | `C:\Users\Lenovo\node-v22.20.0-win-x64` was moved or deleted | Re-download Node 22 LTS and update the `NODE22` line in `start-local.cmd` |
| `Port 3000 is in use` | Another copy is already running | Close the other black window, or run `node node_modules\next\dist\bin\next dev -p 3001` |
| Page loads with no styling | Tailwind failed to compile — check the black window for the error above | Same Node fix |
| Images are grey/abstract | The catalog still points at the generated placeholders in `public/images/placeholder/` | Replace `images[].url` with real photos |
| `npm : The term 'npm' is not recognized` | Node isn't on `PATH` | Use `start-local.cmd`, which don't need npm once `node_modules` exists |
| `start-local.cmd` opens and closes instantly | It hit an error and paused — read the text before closing | Fix the reported error, or run Option B to see the full log |

## Production build, locally

```powershell
$env:PATH = "C:\Users\Lenovo\node-v22.20.0-win-x64;$env:PATH"
node node_modules\next\dist\bin\next build
node node_modules\next\dist\bin\next start -p 3000
```

Last verified run: build succeeds with 30 routes prerendered, `tsc --noEmit`
clean, 26/26 tests passing.
