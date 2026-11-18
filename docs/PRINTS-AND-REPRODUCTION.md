# Reproducing the drawings: small pencil sheet → sold print

Your three graphite pieces are **12 × 16, 18 × 24, and 22 × 30 inches**. Two of
them are physically larger than any consumer flatbed scanner, which is exactly
why "how do I blow these up" feels hard. It isn't hard — it's three separate
jobs that people usually collapse into one, and then get bad prints:

1. **Capture** — turn the sheet into a file with enough real detail.
2. **File prep** — clean, colour-neutral, correctly sized.
3. **Output** — right ink, right paper, right printer.

In that order of importance: **capture is ~60% of how good the print looks,
paper ~25%, and which printer you choose ~15%.** You can swap labs in a week; you
cannot fix a mushy capture later. So do not rush step 1.

And honestly: **"blow them up" only works within limits.** A 12 × 16 drawing
printed at 24 × 32 is a 2× enlargement and reads as a poster of a drawing. The
same drawing printed at 12 × 16 reads as *a drawing you can own for $95*. Enlarge
if you want wall presence; print at 100% if you want the graphite to stay
graphite.

---

## 0. The resolution cheat sheet

Print resolution is measured in **ppi** (pixels per inch of paper). Your file must
be at least this big:

| Print size | At 300 ppi (ideal, close viewing) | At 200 ppi (fine for wall pieces) |
| --- | --- | --- |
| 8 × 10 in | 2400 × 3000 | 1600 × 2000 |
| 9 × 12 in | 2700 × 3600 | 1800 × 2400 |
| 11 × 14 in | 3300 × 4200 | 2200 × 2800 |
| 12 × 16 in | 3600 × 4800 | 2400 × 3200 |
| 16 × 20 in | 4800 × 6000 | 3200 × 4000 |
| 18 × 24 in | 5400 × 7200 | 3600 × 4800 |
| 22 × 30 in | 6600 × 9000 | 4400 × 6000 |
| 24 × 36 in | 7200 × 10800 | 4800 × 7200 |

Rules that matter:

* **300 ppi** for anything a buyer holds or views from arm's length (8 × 10 to
  16 × 20). Fine pencil line lives or dies here.
* **200 ppi** is genuinely fine from 18 × 24 up — nobody stands 18 inches from a
  30-inch-wide frame. Large-format fine-art printing is routinely done at
  200–240 ppi.
* **Never go below ~180 ppi.** Below that, hatching starts to look like a
  photocopy.
* **A phone photo is not a capture.** Even at 48 MP it loses to perspective,
  uneven light, JPEG artefacts and lens distortion. Fine for Instagram, not for a
  $180 print.


---

## 1. Capture — three routes, pick by size and budget

### Route A — Flatbed scan (best for the 12 × 16)

A 12 × 16 sheet fits an **A3 flatbed** (11.7 × 16.5 in) with millimetres to spare.
This is the highest-quality, lowest-cost capture that exists for small work.

* Scanner: **Epson Perfection V600 / V850** (V850 is the serious one), or rent
  time on one at any print shop.
* Settings: **600 dpi, 16-bit, TIFF** — not JPEG. Turn **off** auto-exposure,
  unsharp mask, and any dust-removal branding ("Digital ICE" and friends can eat
  pencil grain). 600 dpi on 12 × 16 gives 7200 × 9600 px: 2× enlargement at
  300 ppi. Plenty.
* Face-down under the lid; weight the lid with a book so a curling sheet lies
  flat.
* Watch for **Newton's rings** (rainbow moiré from paper touching glass) on coated
  stock. Bristol is usually safe.
* An 18 × 24 **will not fit** any consumer flatbed. Large-bed units exist (A2,
  Epson 10000XL) but they are lab equipment.

### Route B — Camera capture (the only realistic DIY option for 18 × 24 and 22 × 30)

You need a camera with **≥24 MP** (ideally 40–60 MP), a **50 mm-ish macro or
normal lens**, a sturdy tripod with a horizontal arm or a copy stand, **two lights
at 45°** either side, and — the graphite-specific ingredient —
**cross-polarisation**.

Graphite is a slightly metallic, shiny medium. Straight-on light bounces off it and
photographs as a bright silvery patch that is not in the drawing. The fix is a
**linear polarising filter on the lens plus polarising film over both lights**;
rotate the lens filter until the sheen vanishes. This is the single biggest
difference between amateur and professional drawing reproduction, and it costs
about $40 of filter film.

Setup:

* Camera square to the sheet, sensor plane parallel to the paper (check with a
  spirit level against the camera back). Any tilt is keystone distortion you
  cannot fix later.
* **f/8, ISO 100**, 2-second self-timer or tethered, manual focus in live view on a
  fine hatch mark in the centre.
* Shoot **RAW**. Put a **grey card** and a **ColorChecker** in the first frame of
  every session; crop them out of the final file.
* Light it evenly — all four corners must meter the same. Expose so the paper sits
  at ~90–95% brightness, **not clipped to pure white**. Clipped paper means lost
  tooth texture and a print that looks like a blank page with shading.
* Anything bigger than ~16 × 20: shoot a **grid** (3 × 3 or 3 × 4 frames, ~30%
  overlap) and stitch in Photoshop, Lightroom, PTGui or Hugin. A 3 × 3 stitch from
  a 45 MP body is ~120 MP — more than you will ever need.
* Straighten and crop to the artwork edge, then **write down the pixel dimensions
  of the master file.** That number is your printing budget.

### Route C — Pay a reproduction lab (best result, least work)

Reproduction houses use a **Cruse or Phase One cultural-heritage scanner**: a large
flat bed with controlled lighting and colour management. They scan 22 × 30 in one
pass, dust-free, target-profiled, and hand you a file that needs no rescue.

* Search: *"fine art reproduction scanning"*, *"giclee scanning service"*,
  *"Cruse scanner"*, *"artwork digitisation"* + your area. Museum and university
  digitisation labs also rent scanner time.
* Typical price **$40–$125 per sheet**. Ask for **16-bit TIFF, ≥300 ppi at 100%
  size, ICC profile embedded**; if you'll sell 22 × 30 at 1:1, ask for 360 ppi.
* Ship **flat between two foam-core boards**, insured, marked "do not fold".
  Graphite smudges in transit — a sheet of glassine over the face is cheap
  insurance.
* One good scan is yours forever. **This is the best money in the whole process.**
  Spend it once on the three drawings and stop thinking about capture.

---

## 2. File prep — clean it, don't fix it

Work on a **copy** of the master. Keep the master TIFF untouched, always.

1. **Set the white point on the paper, not on the brightest highlight.** The paper
   is your reference white. If you clip it to 255, the paper texture dies and the
   print looks like a rendering instead of a drawing.
2. **Neutralise** with the grey card or ColorChecker, then slight desaturate —
   scans of white paper usually carry a faint yellow/green cast that looks dirty
   under gallery lighting.
3. **Spot-remove dust and stray graphite smudges** (healing brush, spot healing).
   This is legitimate. Do **not** redraw lines, extend hatching, or "improve"
   values — that crosses from reproduction into forgery, and buyers compare prints
   to the original.
4. **Contrast**: graphite reproduces ~3–5% flatter on matte paper than on screen.
   A gentle S-curve (or +3 to +5 Contrast) compensates. Judge it in a soft proof
   with the lab's ICC profile if they provide one.
5. **Sharpen last, lightly.** Unsharp mask at roughly *amount 60–90, radius 0.6–0.8,
   threshold 2–3* — just enough to restore what the capture lost. Over-sharpening
   creates white halos around every pencil line and is the most common giveaway of
   a bad print file.
6. **Never resize up and then "sharpen for print" at 400%.** See §3.

Exports you will produce from each master:

| File | Purpose | Spec |
| --- | --- | --- |
| `*-master.tif` | archive | 16-bit, full capture resolution, Adobe RGB or the lab's profile, unsharpened |
| `*-print-<size>.jpg` | sent to the lab | 8-bit, sRGB **or** the lab ICC, exactly the pixel size for that paper size at 300 ppi, quality 10–12 |
| `*-web-2000.jpg` / `.webp` | the website, Etsy, Instagram | 2000 px on the long edge, sRGB, ≤ 400 KB |

Keep one folder per drawing named by slug (`hollow-ridge/`) so the website, Etsy
and the lab all pull from the same files.

---

## 3. "Blowing up": what upscaling can and cannot do

Two different things get called blowing up:

**Real resolution** (good): you captured at 600 dpi or stitched, so you actually
have 7200 × 9600 px. Printing that at 22 × 30 is ≈320 ppi on the long edge — free
enlargement, no loss. *This is the route you want, and it is why §1 matters more
than anything else here.*

**Interpolated resolution** (acceptable within limits): your file is 3600 × 4800
and you want a 24 × 32 print, which needs 7200 × 9600 at 300 ppi. Something has to
invent the extra pixels.

Options, in order of preference:

1. **Don't.** Print at 200–240 ppi instead of 300. A 3600 × 4800 file is a
   perfectly good 18 × 24 print (200 ppi). This costs $0 and looks better than bad
   interpolation. **This is the answer for your 12 × 16 original at most sizes.**
2. **Rescan/reshoot.** If you need 24 × 32 from a 12 × 16 drawing, rescan at
   1200 dpi or stitch — get real pixels.
3. **Good interpolation.** Photoshop *Image Size → Preserve Details 2.0*,
   *Topaz Gigapixel*, or the free *Upscayl* / *Real-ESRGAN*. Rule: **upscale at most
   2×, in one step, then sharpen lightly.** Beyond 2× the AI starts inventing paper
   tooth and "cleaning" pencil grain — the print gets smoother and less like a
   drawing. Test on one file, print it at final size on cheap paper, and look at it
   from 18 inches before you commit to a run.

Never upscale a JPEG that was already saved at quality 6. Work from the master.

**Going from a 3 × 4 study to 24 × 36 is a different problem** — no interpolation is
needed (a 3 × 4 scans to 7200 × 9600 at 2400 dpi), but the drawing itself has to be
re-thought at 8×, and if you plan to paint watercolour over the enlarged print there is
an ink-vs-water problem this guide doesn't cover. That workflow is documented in
**`ENLARGING-AND-WATERCOLOR.md`**.

---

## 4. Paper — this is where a pencil print succeeds or fails

**Rule one: matte, textured, 100% cotton rag. No exceptions for graphite.**

* **Glossy or satin paper kills the illusion instantly.** A gloss surface reflects
  the room, and graphite never looked like that. Buyers feel it as "poster"
  immediately, even if they can't say why.
* **Cotton rag** (as opposed to alpha-cellulose or resin-coated) is what makes a
  print archival — 100+ years, no yellowing. Say "archival pigment print on 100%
  cotton rag" and you are telling the truth.
* **No optical brightening agents (OBAs)** if you can choose — they make paper look
  blue-white under daylight and age unevenly.

Specific papers to name to your lab (all standard, most labs stock 2–3):

| Paper | Weight | Character | Good for |
| --- | --- | --- | --- |
| **Hahnemühle Photo Rag 308** | 308 gsm | smooth matte, warm-white | the safe default for drawings |
| **Hahnemühle German Etching 310** | 310 gsm | pronounced texture | graphite with visible tooth; the closest to "drawing paper" |
| **Canson Edition Etching Rag 310** | 310 gsm | soft, fine texture | soft, tonal drawings |
| **Epson Hot Press Natural** | 330 gsm | smooth, natural white | excellent value, widely stocked |
| **Hahnemühle Bamboo 290** | 290 gsm | warm, slightly creamy | warmer, more handmade feel |

Ask for a **paper sample pack** (Hahnemühle and Canson both sell them for ~$15–25,
and labs will send free swatches). Print the *same* file on three papers before you
choose — this is the second-best money you spend.

Ink: **pigment** (11-colour archival), never dye. Any lab worth using will say
"pigment" and "archival" unprompted. Ask explicitly: *"pigment inks, archival, on
cotton rag, no auto colour correction."* If they answer "our printer is fine" —
call someone else.

---

## 5. Where to print — the three tiers, honestly compared

Yes, online services are the right answer. There is no reason for you to own a
$4,000 pigment printer for a first run of prints. But "online" hides three very
different business models, and the difference in your margin is large.

### Tier 1 — Fine-art labs (recommended for your originals' editions)

You upload a file, they print on the paper you name, on an 11-colour pigment
printer, colour-managed, and ship flat or rolled. They are printing *your* file —
no marketplace, no listing, no cut of the sale.

| Service | Why it's on the list | Notes |
| --- | --- | --- |
| **Bay Photo** | huge paper/print menu, giclée on Hahnemühle & Canson, ships everywhere | easy ordering, good colour management, has paper ICC profiles for download |
| **WHCC** | true pro lab; free shipping on orders over their threshold, superb consistency | requires an account; slightly more setup |
| **Mpix / Mpix Pro** | consumer-simple, real giclée options, fast | cheaper, good for the entry price band |
| **ArtisanHD** | fine-art focus, acrylic/metal too | good for large sizes |
| **American Frame** | prints **and** frames cut to size, ships | the simplest path to "ready to hang" |

What to expect to pay (unframed, cotton rag, check current pricing — it moves):

| Size | Lab cost per print | Your retail (see §7) |
| --- | --- | --- |
| 8 × 10 | ~$8–14 | $45–65 |
| 11 × 14 | ~$12–20 | $85–120 |
| 16 × 20 | ~$20–35 | $160–220 |
| 18 × 24 | ~$30–50 | $240–320 |
| 22 × 30 | ~$45–75 | $380–480 |

**Always order a proof first.** One 8 × 10 of one drawing, on the paper you intend
to use, before you order stock. Approve the proof against the original under
daylight, then order the run. Ordering a run blind is how people end up with 10
prints that are all slightly green.

### Custom sizes — and the "make it vector" question

**24 × 26 is not a paper size, and 300 ppi is 7,200 × 7,800 pixels.** Both facts
matter before you order, and neither requires a vector file.

Labs print a raster image — TIFF or JPEG, sRGB or Adobe RGB, sized so that the
file has 300 pixels for every inch of the finished print. A "vector" (SVG, EPS, AI)
is what you use for a logo that must stay crisp at any size. Run an auto-tracer
over a graphite drawing and it does not become infinitely sharp — it becomes flat
regions of tone with visible steps, because a tracer approximates shading with a
finite number of shapes. You would spend an afternoon to make the print *worse*.
The only artwork that genuinely belongs in vectors is art that was drawn that way
(illustrator line work, screen-print separations). For drawings: scan big, keep it
raster, send 300 ppi.

So for 24 × 26 inches you need **7,200 × 7,800 px**. A 1,200 dpi scan of the
12 × 16 gives 14,400 × 19,200 — plenty. Nothing to trace, nothing to upscale.

Three ways to get that size, cheapest first:

| Route | How | Cost at ~24 × 26 | Notes |
| --- | --- | --- | --- |
| Print the next standard sheet and trim | 24 × 30 (or 24 × 36) on rag, then cut 2 in off the height | **$83–110** | Same paper, no custom fee; keep a straightedge and a fresh blade, or ask the lab to trim |
| Order a custom size | Bay Photo: "any size between 4 × 4 and 43 × 120" — enter 24 × 26 in the size fields | **≈ $95–125** | The genuinely simple option, no trimming |
| Print to a mat window instead | Decide the frame and mat first, print only the visible image | $40–80 | What 90% of framed prints actually are |

Who to order from, for this specific job (verified November 2026 — prices move):

| Service | Custom sizes? | 100% cotton rag (Hahnemühle Photo Rag 308, print only) | Fulfillment |
| --- | --- | --- | --- |
| **Bay Photo** | Yes — online, 4 × 4 to 43 × 120 in | 20 × 30 **$95.60**, 24 × 30 **$109**, 24 × 36 **$132** | Ship flat or rolled; ICC profiles for download |
| **WHCC** | Yes — standard 4 × 5 to 40 × 60, custom trimmed to spec by quote | Quote-based; typically similar to Bay | Free 2-day shipping, drop-ship to your buyer |
| **Finerworks** | Yes — custom, priced by area | 20 × 30 **$99**; also Moab, Canson, Epson rag | API + Etsy/Shopify/WooCommerce drop-ship — the one to wire into the site later |
| **Mpix** | Standard sizes only | cheaper paper menu | Fast, cheap proofs |
| **Prodigi** (POD) | Fixed sizes only — no 24 × 26 | Photo Rag and German Etching in set sizes | Use for A-sizes and 8 × 10–24 × 36, not for one-offs |

Two things the price list teaches, both worth knowing before you pick paper:
**the paper you name can nearly double the cost** — at 24 × 30, Moab Entrada Bright
Rag is $83 where Photo Rag 308 is $109 — and **cost is roughly area-driven**, about
$0.12–$0.15 per square inch on rag at this size. At $380–450 retail (see §7), even
the expensive paper is a 70% margin. Do not let a $20 paper difference change the
product; let it decide which tier you put the print in.

**On the size itself, be sceptical of 24 × 26.** It is 12:13 — nearly square. Your
drawings are 3:4 (0.750) or 11:15 (0.733), so on a 24 × 26 sheet a 3:4 image can
only be **19.5 × 26**, losing four and a half inches of width to margins; fill the
sheet instead and you crop six inches off the drawing. 24 × 26 also has no
off-the-shelf frame, which pushes a buyer into $150–300 of custom framing and makes
the print feel expensive for a reason you did not choose. If 24 × 26 is a frame you
already own, print to the mat window. Otherwise print **18 × 24, 22 × 30, 24 × 30,
or 24 × 36** — standard sheets that frame cheaply and ship upright.

### Tier 2 — Print-on-demand fulfillment (right for the entry tier and Etsy)

These print *and ship per order*, so you hold **zero inventory** and never pack a
box. You connect a product, they fulfill. The trade is lower margin and less
control over paper.

* **Prodigi** — best POD paper range for fine art (they carry Hahnemühle Photo Rag
  and German Etching), ships from US/EU/UK/AU, has an API. This is the one to look
  at if you later want automated printing from your own site.
* **Gelato** — wide paper and framing selection, local production in ~30 countries,
  good for international buyers.
* **Fine Art America** — a marketplace *and* a fulfillment service; brings you
  traffic but takes a big cut and dictates presentation.
* **Printful** — excellent for apparel/posters, weaker for archival rag.

Rule of thumb: POD margins run ~30–45% of retail, so an 11 × 14 that nets you $90
through Bay Photo nets you ~$35–45 through POD. But POD lets you list 20 sizes
today with no cash outlay, which is exactly what a new shop needs. **Use POD for
the cheap tiers, Tier 1 for the signed/numbered ones.**

### Tier 3 — Local (do this for at least one thing)

A local shop in Missoula that can inkjet on decent matte paper is worth knowing
personally: same-day proofs, no shipping, and you can *see* a test print before
committing. Also useful: your local university's art department or a community print
studio may let you use a wide-format printer for material cost. Ask for **"fine art
matte, pigment ink, 300 gsm+"** and expect to supply the paper yourself if their
stock is thin. Skip the office-supply chains — their machines are toner or dye on
cheap stock and it shows.

---

## 6. Sizing and framing — the arithmetic nobody explains

Two numbers decide every print: the **image's aspect ratio** (width ÷ height of the
drawing) and the **frame size** you can actually buy.

Standard frame sizes available off the shelf everywhere: **8 × 10, 11 × 14, 16 × 20,
18 × 24, 24 × 36**. Their ratios are 0.8, 0.786, 0.8, 0.75, 0.667.

Your drawings:

| Drawing | Paper size | True ratio | Nearest standard frame | What happens |
| --- | --- | --- | --- | --- |
| Study for a Cold Window | 12 × 16 | 0.75 (3:4) | 12 × 16, 18 × 24 | exact fit at 3:4 — the easy one |
| Three Sittings | 18 × 24 | 0.75 (3:4) | 18 × 24, 12 × 16 | exact fit at 3:4 |
| Hollow Ridge | 22 × 30 | 0.733 (11:15) | 18 × 24 (0.75) | close — a mat absorbs it, or trim 0.4 in |

**Never let a lab crop your drawing to fit a frame.** Instead pick one of these:

1. **Print to the frame's ratio with a white border.** e.g. Hollow Ridge printed so
   the *sheet* is 18 × 24 with the image 17.6 × 24 centred — the border is invisible
   once matted and the composition is untouched.
2. **Print at true ratio and cut a custom mat.** A mat is cheap; a cropped drawing
   is not recoverable. Standard frame + custom mat opening = solved.
3. **Standardize your print sizes** to 3:4 and 4:5 and let the border do the rest.

Frame and mat aesthetics for this work: **a generous mat (2.5–4 in on a 16 × 20) and
a thin natural or black frame** — wide mats are what make a small drawing look
expensive. Skip anything ornate.

**Sell unframed by default.** Framed shipping means glass, weight, breakage claims
and $40 of freight. Offer framing as an add-on through a partner (Simply Framed,
Level Frames and American Frame all do print-and-frame mail order) and let the buyer
choose their own frame for their own wall.

### Framing: "yes twice, no for stock"

Framing is where new artists lose money in two opposite directions. Frame everything
and you have dead capital, breakage risk, and a style the buyer didn't choose. Frame
nothing and a loose sheet is hard to see as an *object* worth $300. The split:

| Thing | Frame it? | Why |
| --- | --- | --- |
| **Originals — the ones you show** | **Yes, 1–2** | A framed drawing photographs better, hangs at First Friday, and closes faster in a local sale |
| **Originals — anything shipping** | **No** | Glass + weight + breakage claims; ship flat between boards |
| **Prints — stock** | **No** | Kills the margin, and buyers want their own frame |
| **Prints — one "hero"** | **Yes, one** | One good framed photo can be reused on every listing |
| **Anything exhibited** | **Yes, matted** | Unframed sheets pinned to a wall read as a student portfolio, not a show |

Costs (frame + mat + glazing, retail — verify locally):

| Size | Ready-made (store) | Custom frame shop | DIY mail order |
| --- | --- | --- | --- |
| 11 × 14 | $25–45 | $90–160 | $35–60 |
| 16 × 20 | $45–75 | $150–260 | $60–95 |
| 22 × 30 | rarely stocked | $260–450 | $110–170 |

Price, framed: **add roughly 2× the frame cost as an uplift** and expect 40–60% of
buyers to still prefer unframed. On a $1,400 original, "+$350 framed and ready to
hang" is easier to sell than "$1,400, you'll deal with framing."

**Conservation rules — non-negotiable for works on paper:**

1. **Mat must be 100% cotton rag / acid-free.** Corrugated or cardboard mats "burn"
   brown lines into paper within a decade. This is the number-one way cheap framing
   destroys art.
2. **Art must never touch the glass** — a 4-ply mat window or spacers keep an air gap.
   Graphite in contact with glass can transfer and is unrecoverable.
3. **Hinge, don't glue.** Two small linen-tape hinges or photo corners. Never
   dry-mount, never spray adhesive on an original.
4. **Backing: acid-free foam board**, not cardboard.
5. **Glazing: UV-filtering** if it hangs in daylight. Graphite itself is very
   lightfast, but the paper isn't; UV acrylic/glass adds ~$30–80 on a 22 × 30.
6. **Seal the back** (kraft paper + tape) so dust and insects stay out.

If you ever do ship framed: **acrylic, not glass**, corner protectors, box-in-box
with 2 in of padding, insured. Glass shipped is a claim waiting to happen.

**The workaround that avoids all of it:** partner framing. American Frame, Simply
Framed and Level Frames all cut to any size a buyer enters — put one line in the
listing ("frame cut to size: *link*") and take the referral credit. Zero capital,
zero breakage, and the buyer gets the frame that matches their room.

**What to frame first, concretely:** Hollow Ridge (22 × 30) in a thin black or
whitewashed frame, 3 in rag mat, UV acrylic — then photograph it on a wall with a
chair or plant for scale. That single photo sells more than the frame does.


---

## 7. Editions, signing, and what "print" is allowed to mean

**Decide the edition size before you sell print #1.** You cannot change it later
without lying to somebody.

| Model | Use it when | Notes |
| --- | --- | --- |
| **Open edition** | entry tier, $45–$120 | unlimited; no numbering; just sign. Simplest, and honest — most people do this badly by pretending otherwise |
| **Limited edition, 25** | 16 × 20 and up, $160+ | number each print *"3/25"* in soft pencil under the image, bottom-left, sign bottom-right. Sell the same size only in that edition |
| **Artist proof** | optional | mark "AP" — traditionally ~10% of the edition, same price or slightly more |

Also:

* **The original must stay distinguishable.** A print is a *reproduction*. Label it
  that way in the listing ("archival pigment print from the original graphite
  drawing"). Never sell a print as an original, never hand-touch a print with pencil
  to "make it unique," and never varnish a print to pass it off. That is fraud, and
  it is the fastest way to lose a collector forever.
* **Sign in pencil**, not pen — pencil is the convention for works on paper and it
  doesn't smear when framed.
* **Include a small certificate** (half a page: title, original medium and size,
  print size, paper, edition number, date, your signature). Cheap to make, and it is
  what a first-time buyer shows their spouse to justify the purchase.
* **Keep a ledger** — a spreadsheet with number, size, paper, date sold, buyer. This
  is the whole difference between a hobby and an edition.

### Print pricing ladder (consistent with the main playbook)

| Size | Model | Retail | Your cost | Margin |
| --- | --- | --- | --- | --- |
| 8 × 10 | open | $45–65 | ~$10 | 80% |
| 11 × 14 | open | $85–120 | ~$16 | 82% |
| 12 × 16 | open | $110–150 | ~$20 | 82% |
| 16 × 20 | limited /25 | $160–220 | ~$28 | 83% |
| 18 × 24 | limited /25 | $240–320 | ~$40 | 84% |
| 22 × 30 | limited /15 | $380–480 | ~$60 | 85% |
| 24 × 36 | limited /10, hand-coloured | $600–750 | ~$85 | 84% |

These costs assume a mid-price rag (Moab Entrada-class) from a lab like Bay Photo.
Hahnemühle Photo Rag 308 runs 1.5–2× that at the same size — the full price table is
in §5. Pick the paper per tier, not per habit; the margin survives either way.

Shipping is *not* margin — charge it. Flat $8–12 for a rigid mailer, $15–25 rolled in
a tube for 18 × 24 and up. (Site: the `shipping` field on an artwork prints under the
buy panel, so put the real number there.)

### Packing and shipping (the part that decides your reviews)

* **11 × 14 and smaller:** ship **flat** between two sheets of 2 mm board in a rigid
  "stay-flat" mailer, print wrapped in glassine, inside a **poly bag** so rain can't
  reach it. Never a paper envelope.
* **16 × 20 and up:** roll *image-side out* around a 3-inch kraft tube (rolling inward
  cracks the ink surface), tissue + glassine, tube in a triangular box. Note in the
  listing: *"ships rolled; unroll face-down for 24 hours."*
* Corner protectors on anything flat. Insurance on anything over $150.

---

## 8. Putting prints on your own site

Your catalog already has everything needed — the artwork page renders `edition` and
`shipping`, and `unique: false` tells the checkout not to mark it sold when one copy
sells.

Add a print as **its own artwork entry**, related to the drawing by collection and
tags, e.g. in `src/content/artworks.json`:

```json
{
  "slug": "hollow-ridge-print-16x20",
  "title": "Hollow Ridge (print)",
  "year": 2025,
  "category": "pencil",
  "collection": "graphite",
  "medium": "Archival pigment print on Hahnemühle German Etching 310 gsm, from the original graphite drawing",
  "dimensions": "16 × 20 in (41 × 51 cm), image 15.6 × 20 in",
  "edition": "Limited edition of 25",
  "description": "Pigment print of the 2024 graphite drawing, printed at 300 ppi from a 600 dpi capture and hand-signed and numbered in pencil below the image. Ships flat in a rigid mailer.",
  "images": [{ "url": "/images/work/hollow-ridge-print-16x20-1.jpg", "alt": "Hollow Ridge print on textured cotton rag paper" }],
  "aspect": "4 / 5",
  "priceCents": 19000,
  "status": "available",
  "unique": false,
  "featured": false,
  "order": 40,
  "shipping": "Ships flat, insured, 3–5 business days",
  "tags": ["print", "edition", "graphite"]
}
```

Three things to get right:

1. **`aspect` must match the proportions of the image file** you upload, or the grid
   card and detail frame will letterbox oddly. Right now your pencil entries are
   slightly off their real paper ratios: `hollow-ridge` says `4 / 5` but 22 × 30 is
   **11:15 (0.733)**, `three-sittings` says `4 / 5` but 18 × 24 is **3:4 (0.75)**.
   Set those to `"3 / 4"` and `"11 / 15"` and the images will line up with the art.
2. **Photograph the print itself** for the listing (raking light, on a wall, plus one
   detail of the paper texture). The digital file shows the drawing; the photo shows
   the *object* — which is what the buyer is paying for.
3. **`unique: false`** — essential. With `unique: true` the Stripe webhook flips the
   piece to `sold` after one sale and you'll look like you sold out.

Later, if you want a `Prints` filter on `/work` instead of filing prints under
Graphite, that's a one-line addition to `CATEGORIES` in `src/lib/types.ts` plus a
label — say the word and I'll wire it up.

---

## 9. Your first run, concretely

Do not print everything. The goal of run #1 is to learn what your buyers want while
risking about **$150**.

**Week 1 — capture.** Take the 12 × 16 to a flatbed at 600 dpi (free if you know
anyone with a V600/V850, otherwise ~$10–20 at a print shop). For the 18 × 24 and
22 × 30, either shoot the stitched camera capture or send them to a reproduction lab
(~$50–100 each). End the week with three master TIFFs and their pixel dimensions
written down.

**Week 2 — proof.** Order **one 8 × 10 on two different papers** from one Tier-1 lab
(~$30 total with shipping). Compare against the original in daylight. Adjust the file
(§2) and re-order if the first attempt is green, flat, or too contrasty. Keep notes on
which paper won — that becomes your house paper.

**Week 3 — stock.** Order what you can afford to sit on:
**5 × 11 × 14 (open) + 3 × 16 × 20 (ed. 25) + 1 × 22 × 30 of Hollow Ridge**,
approximately $150–$200 of printing. Sign and number them. Photograph each one.

**Week 4 — list.** Add the print entries to `artworks.json` (§8), push, and add the
same images to Etsy at the same prices (see the Etsy section of
`docs/SALES-AND-MARKETING.md` — prints are exactly what belongs there).

### The seven-item checklist

- [ ] Decided **edition sizes** and wrote them down before selling anything
- [ ] 16-bit master TIFF per drawing, backed up in two places (cloud + drive)
- [ ] Pixel dimensions of each master recorded, so you know your max print size
- [ ] One **approved proof** on the real paper, compared against the original
- [ ] Wet signature spec decided: number bottom-left, signature bottom-right, pencil
- [ ] Shipping supplies bought *before* the first order lands (rigid mailers, tubes,
      glassine, poly bags)
- [ ] Listings state: it's a reproduction, the paper, the edition size, the shipping
      method

### The two mistakes to avoid

1. **Ordering 20 prints before one proof.** Every dollar of waste in this process
   comes from skipping the proof.
2. **Upscaling a weak capture to hit a big size.** If the file won't support 22 × 30
   at 200 ppi, sell 16 × 20 until you rescan. A soft 22 × 30 gets returned; a crisp
   16 × 20 gets reordered.




