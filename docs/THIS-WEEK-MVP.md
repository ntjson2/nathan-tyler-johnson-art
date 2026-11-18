# 12 pieces on the site by Sunday — the plain-English version

You don't need to learn to code. The website is already built, tested, and running. It
currently shows **13 example works with grey placeholder pictures**. Your job this week
is to **swap those examples for 12 real pieces of yours**. That's a folder of pictures
and one text file — plus about 20 minutes of typing per piece.

Work through this in order. Every step is written as if you've never done it before.

---

## 1. The one thing to understand: photos, not "SVG"

You asked about upscaling to "SVG." That's a very common mix-up, so here it is in plain
words:

- **SVG is a recipe, not a photo.** It stores instructions like "draw a line from point
  A to point B." Perfect for logos and flat shapes — the computer re-draws the recipe at
  any size, so it never goes fuzzy. Useless for a pencil drawing: there is no recipe for
  shading, tooth, or grain.
- **Your drawings are a grid of dots (pixels).** A photo, a scan, a screenshot — all
  pixels. The only formats that matter for artwork are **JPG** and **WebP**.

So: **forget SVG for the art.** The grey placeholder pictures on the site happen to be
SVGs only because I generated abstract stand-ins while there were no real photos. They
are not the model for your work.

## 2. How much resolution you actually need (this is the relief)

There are two completely different jobs. For *this week* you only need the easy one.

| Use | Pixels needed on the long side | What it takes |
| --- | --- | --- |
| **On the website (this week)** | **1,600–2,000** | A phone photo or a 300 dpi scan. Almost anything modern works |
| On a 24 × 36 print (later) | 7,200+ | A 2400 dpi scan — the big project, not this week |

In other words: **you probably don't need to upscale anything for the website.** A modern
phone photo is already around 4,000 pixels wide, far more than a website needs. The real
work is *crop it straight, brighten it, shrink the file size* — not make it bigger.

The grey placeholders exist precisely so this week doesn't depend on perfect photos. Ship
a real photo as you get it; leave a placeholder on anything you haven't shot yet and
replace it next week.

## 3. Get a picture of each piece — three options

**Option A — your existing digital renditions.** Use these first. NFT files, large
exports, video stills — anything already on your computer. Zero effort, already high
resolution.

**Option B — flatbed scan (best for pieces 12 × 16 and smaller).** Lay the work face down
on the glass, **300 dpi** (use 600 only if you also intend to print it later), save as
JPG. 300 dpi is plenty for a website.

**Option C — phone photo (free, fast, works for everything).**

1. **Light:** bright, even, and indirect — beside a window on an overcast day, or **two
   lamps, one either side**, at the same brightness. Avoid a bare bulb directly over the
   paper.
2. **Lay the art flat** on a table or the floor.
3. **Hold the phone straight down, parallel to the paper.** Do not angle it — angled
   photos come out skewed. Steady it on a stack of books or tape it to a box.
4. **Tap to focus** on a mid-tone area. **Flash off.** Keep your own shadow off the work.
5. If the graphite throws a silvery glare, **shift a lamp or tilt the paper slightly**
   until it disappears.
6. Take two or three frames; zoom in and keep the sharpest.
7. In the phone's photo editor: **crop to the artwork edges, straighten**, and raise
   brightness until the paper reads white rather than grey.

Ten pencil pieces plus two or three digital/video stills gives you your 12.

## 4. Size and name the files (one command does it)

Put the raw files in a folder — anywhere, e.g. `Desktop\art-import`. Then run:

```bash
npm run web-images -- "C:\Users\Lenovo\Desktop\art-import"
```

That copies every image into `public/images/work/`, resized to 2000 px on the long side,
compressed under ~500 KB, rotated upright, and renamed to lowercase-with-dashes. It prints
one line per file with the size before and after **and the `aspect` value to paste into the
catalog**:

```
[1/12] IMG_0042.JPG -> hollow-ridge.jpg  4032x3024 -> 2000x1500  3.1 MB -> 412 KB  q85
...

aspect for hollow-ridge               "4 / 3  (1.333)"
```

The first line is what happened to that file; the `aspect` line at the bottom is what to
paste into the catalog.

Useful variations:

```bash
npm run web-images -- "path\to\folder" --dry                  # preview only, writes nothing
npm run web-images -- "path\to\folder" --name hollow-ridge     # rename a single file
npm run web-images -- "path\to\folder" --max 2400 --quality 88
```

Rules the script follows:

- **Never enlarges.** A 900 px photo stays 900 px — if it looks soft on a big screen,
  reshoot the piece rather than upscaling it.
- **Accepted types:** `.jpg .jpeg .png .webp .tif .tiff`. Anything else is skipped with a
  message.
- **Duplicates get numbered:** `hollow-ridge.jpg`, `hollow-ridge-2.jpg`, `hollow-ridge-3.jpg`.
- **Spaces and capitals are stripped**, so `IMG 0042 Final.JPG` becomes
  `img-0042-final.jpg`. Rename afterwards if you like — the name must match the catalog.

If you'd rather do it by hand, any editor works: crop, set the long side to about 2000 px,
save as JPG at quality ~85, keep it under 500 KB. [Photopea.com](https://www.photopea.com)
does this free in a browser tab.

## 5. Edit the catalog — one text file

Open `src/content/artworks.json` in Notepad (or VS Code — right-click, *Open with…*). It
already holds 13 example entries. Replace each one with your piece, and add or delete
entries so there are 12.

Every field, in plain English:

| Field | What it means | Example |
| --- | --- | --- |
| `slug` | The web address, lowercase-with-dashes, no spaces | `"hollow-ridge"` |
| `title` | Name of the piece | `"Hollow Ridge"` |
| `year` | Year made | `2025` |
| `category` | One word from the fixed list: `pencil`, `ceramic`, `wood-glass`, `furniture`, `nft`, `video` | `"pencil"` |
| `collection` | One of: `graphite`, `clay`, `light-shelves`, `on-chain`, `time-based` | `"graphite"` |
| `medium` | What it's made of | `"Graphite on mixed-media paper"` |
| `dimensions` | Size, inches and cm | `"12 × 16 in (30 × 41 cm)"` |
| `description` | Two to four sentences in your own words | — |
| `images` | A list of `{ "url", "alt" }`. `url` is `/images/work/<file>.jpg`; `alt` is one sentence describing the image | see below |
| `aspect` | The **shape** of the picture, width ÷ height: `"3 / 4"` portrait-ish, `"4 / 3"` landscape, `"1 / 1"` square, `"4 / 5"`, `"16 / 9"`. **Match your photo** or it crops oddly. The script prints the right value | `"3 / 4"` |
| `priceCents` | Price in cents — no `$`, no decimal point. `62000` = $620. `null` shows "Inquire" | `62000` |
| `status` | `available`, `sold`, `reserved`, or `nfs` (not for sale) | `"available"` |
| `unique` | `true` for a one-of-a-kind, `false` for prints and editions | `true` |
| `featured` | `true` puts it on the home page. **Keep it to 3–8 entries** — `npm test` checks | `true` |
| `order` | Sort order — use 10, 20, 30 … | `20` |
| `shipping` | One line, optional | `"Ships flat in a rigid mailer."` |
| `tags` | Words for search and filtering | `["graphite", "drawing"]` |

A complete entry, ready to copy:

```json
{
  "slug": "hollow-ridge",
  "title": "Hollow Ridge",
  "year": 2025,
  "category": "pencil",
  "collection": "graphite",
  "medium": "Graphite on mixed-media paper",
  "dimensions": "12 × 16 in (30 × 41 cm)",
  "description": "A ridge line built from overlapping graphite passes. The light is what was left alone.",
  "images": [
    { "url": "/images/work/hollow-ridge.jpg", "alt": "Graphite drawing of a ridge line in layered tonal shading" },
    { "url": "/images/work/hollow-ridge-2.jpg", "alt": "Detail of graphite hatching at the crest" }
  ],
  "aspect": "3 / 4",
  "priceCents": 62000,
  "status": "available",
  "unique": true,
  "featured": true,
  "order": 20,
  "shipping": "Ships flat in a rigid mailer. Insured.",
  "tags": ["graphite", "landscape", "drawing"]
}
```

Copy-paste rules that prevent 90% of errors:

- Every entry is wrapped in `{ }` and separated from the next by a **comma**.
- Field names and text go inside **double quotes**. Numbers and `true` / `false` / `null`
  do **not**.
- No comma after the last field in an entry.
- Straight quotes only (`"`), never curly quotes from a word processor.

**Four rules `npm test` enforces, which surprise people:**

1. A piece with a price must be `"status": "available"`. `reserved` or `sold` with a
   price fails — set `"priceCents": 0` or `null` once money is settled.
2. `sold` and `nfs` pieces must have **no** price: use `0` or `null`.
3. Between **3 and 8** entries must have `"featured": true`.
4. Every `alt` must be longer than eight characters — a real sentence, not `"art"`.

**The folder of names (optional).** `src/content/collections.json` holds the five
collection names and blurbs. If you want to rename *Graphite* to something of your own,
that's the only other content file. Leave it alone this week if unsure — the site works
fine as is.

## 6. Check it, then look at it

```bash
npm test          # tells you in one line if a field is misspelled or a photo is missing
npm run dev       # opens the site at http://localhost:3000
```

`npm test` is your spell-checker. It fails loudly and names the offending entry, e.g.
`artworks[4]` or an image path that doesn't exist. Fix, save, run again.

Then click through: home → *Works* → each piece → *Collections*. Check that no photo is
cropped oddly (wrong `aspect`), that prices read as dollars, and that nothing still shows
a grey placeholder you meant to replace.

## 7. The seven-day schedule

| Day | Do | Done when |
| --- | --- | --- |
| **Mon** | Choose the 12. Write down title, size, price for each | A list of 12 on paper |
| **Tue** | Gather images: scan or photograph the small pencil pieces; collect the digital renditions into one folder | 8 or more raw images in one folder |
| **Wed** | Run `npm run web-images`, then rename outputs to your slugs | 12 files in `public/images/work/` |
| **Thu** | Edit `src/content/artworks.json` — all 12 entries | File saved |
| **Fri** | `npm test`, fix, `npm run dev`, click through every page | Every piece shows its photo, price, description |
| **Sat** | Publish: follow *Deployment* in `README.md` (Vercel is the shortest path), or run locally and share screenshots | A real URL, or a working local site |
| **Sun** | Buffer, then one review pass: prices, descriptions, 3–6 marked `featured` | You'd send the link to a stranger without apologising |

**Done looks like:** each piece has a real photo, a price (or "Inquire"), and a
description; the home page shows your featured work; nothing 404s. Any piece you couldn't
photograph yet keeps its grey placeholder — the site still builds and still looks
deliberate. Replace it later by editing that one entry.

## 8. When something goes wrong

| Symptom | Cause | Fix |
| --- | --- | --- |
| Photo is squashed or cropped oddly | `aspect` doesn't match the file | Use the value the script printed, e.g. `"4 / 3"` |
| Photo is missing or grey | Catalog file name ≠ file on disk | Names are case-sensitive on the server: `Hollow-Ridge.jpg` ≠ `hollow-ridge.jpg` |
| `npm test` complains about an image path | File isn't in `public/images/work/`, or the `url` doesn't start with `/images/` | Move the file, or fix the `url` |
| `npm test` reports a line and column | A missing or extra comma, or a curly quote | Open that line; compare with the template above |
| `npm test` says "… but still priced" | A price left on a `sold` or `nfs` piece | Set `"priceCents": 0` or `null` |
| Site won't start | Node version | Double-click `start-local.cmd` — it loads the right Node automatically |
| Images load slowly | Files too large | Re-run `npm run web-images` on them, or lower `--quality` |
| Everything is huge on screen | Browser zoom | Press `Ctrl` + `0` |

## 9. One-page cheat sheet

```
Folder for finished web images:  public\images\work\
Catalog to edit:                 src\content\artworks.json
Collections (optional):          src\content\collections.json
Resize + rename a whole folder:  npm run web-images -- "C:\path\to\folder"
Check for mistakes:              npm test
See the site:                    npm run dev   (or double-click start-local.cmd)
Stop the local site:             double-click stop-local.cmd
Price is in cents:               62000 = $620
Aspect is width / height:        "3 / 4" = taller than wide
```

Related reading: `docs/RUN-LOCALLY.md` (running the site),
`docs/SALES-AND-MARKETING.md` (what to charge, where to post),
`docs/PRINTS-AND-REPRODUCTION.md` (turning these files into prints later).

