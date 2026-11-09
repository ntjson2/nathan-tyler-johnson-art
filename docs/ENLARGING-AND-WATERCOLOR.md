# From a 3 × 4 study to a 24 × 36 watercolor

You have a small graphite piece, you want it big, and you want colour on it. There
are two completely different things that can mean, they cost different amounts, and
they sell as different products. Pick deliberately before you buy anything.

| | **A. Hand-finished print** | **B. New original** |
| --- | --- | --- |
| What it is | The drawing is scanned and printed large on cotton paper; you paint watercolour over the printed image | You enlarge the drawing by hand onto watercolour paper and draw it again at scale, then paint |
| Labour | 1–4 h per piece | 8–20 h for the first, less thereafter |
| Repeatable | Yes — an edition of 10–25 | No — one of one |
| Sells as | "Hand-finished pigment print, variable edition of 10" | "Graphite and watercolour on paper, original" |
| Price band | $450–$900 | $1,400–$2,400 (24 × 32 at your $2.12/in² rate) |
| Risk | **Inkjet ink vs water** (§4 — this is the whole difficulty) | Time, and 8× scale changes how the drawing behaves |
| Buy-in | ~$150–$300 to test properly | Paper + paint + maybe $200 of materials |

There's also **C. Hybrid**: a very light printed "ghost" as an under-drawing, redrawn
by hand and painted. Legitimate, common, and **must be disclosed** in the listing
("ink transfer under-drawing, graphite and watercolour"). See §6.

---

## 1. First: the geometry. 3 × 4 does not fit 24 × 36.

Your study is **3:4 (0.750)**. A 24 × 36 sheet is **2:3 (0.667)**. They are not the
same shape, so "blow it up to 24 × 36" has three honest answers:

| What you do | Result | Verdict |
| --- | --- | --- |
| Scale to fill the width | image **24 × 32**, with a 2 in border top and bottom of a 24 × 36 sheet | **Best.** Borders are the fine-art convention; they protect the edges and let a mat sit clear of the painting |
| Scale to fill the height | image 27 × 36 — 3 in wider than the sheet | Doesn't fit |
| Stretch to fit | a 24 × 36 image | **Never.** It's an 8% distortion of your own drawing |

So the real target is **a 24 × 32 image on a 24 × 36 sheet** (or trimmed to 24 × 32
later). Note the frame consequence: 24 × 36 frames are everywhere and cheap; a
24 × 32 image inside one needs a **custom-cut mat** (~$20–40), which is normal.

**And seriously consider 18 × 24 instead** for the first one:

| Target image | Enlargement | Standard frame that fits |
| --- | --- | --- |
| 12 × 16 | 4× | 12 × 16 or 16 × 20 with a mat — off the shelf |
| **18 × 24** | **6×** | **18 × 24 — off the shelf, exact 3:4 fit** |
| 22 × 29.3 | 7.3× | 22 × 30 full sheet; 24 × 36 frame + mat |
| **24 × 32** | **8×** | 24 × 36 frame + custom mat |

18 × 24 is the sweet spot: exact ratio, standard frame, 6× instead of 8×, and it's a
size you can actually ship. Paint the 18 × 24 first, learn the ink behaviour, then go
to 24 × 36.

## 2. Resolution: a 3 × 4 is the *easy* size to scan

This is the good news in the whole project. Small originals are the only ones a
flatbed can capture at enlargement resolution.

| Final image | Pixels needed at 300 ppi | Scan dpi from a 3 × 4 |
| --- | --- | --- |
| 12 × 16 | 3600 × 4800 | 1200 dpi |
| 18 × 24 | 5400 × 7200 | 1800 dpi |
| 24 × 32 | 7200 × 9600 | **2400 dpi** |

Any decent flatbed (Epson V600/V850 class, or a print shop's) will *claim* 4800–12800
dpi. Ignore those numbers — real optical resolution on consumer flatbeds is roughly
**2400 ppi of true detail**, which is exactly enough. Scan at **2400–3200 dpi, 16-bit,
TIFF**, then look at the file at 100%: if you can see individual paper fibres crisply,
you have real detail and not interpolation.

If you don't own a scanner, this is a cheap ask: a print shop scans a 3 × 4 at
2400 dpi for a few dollars, and a fine-art repro lab will do it perfectly for $40–80.

### The honest warning about 8×

At 8×, every pencil stroke becomes eight times thicker. A line that reads as delicate
at 3 × 4 reads as a **marker line** at 24 × 32, and the paper tooth that gave the
drawing its texture turns into visible mush. Enlarging is a **translation, not a
copy**:

* Choose which study to enlarge based on **line weight**, not subject. Fine, tight
  drawings enlarge badly; drawings with broad tonal areas and few hard lines enlarge
  beautifully.
* Expect to **fix the drawing at scale**: re-darken the darks, thin the lines back
  with an eraser, add texture the enlargement lost. In workflow A you do this on the
  print; in workflow B it's automatic because you're redrawing.
* **Test before you commit:** print one 12 × 16 at 4×, look at it from 3 feet. If it
  looks crude at 4×, it will look worse at 8× — and the answer is workflow B, not a
  bigger printer.

## 3. Preparing the file

1. **Scan** at 2400–3200 dpi, 16-bit greyscale or RGB, TIFF. Scan the *whole sheet*
   including the edges — you may want the original's margins as a guide to image size.
2. **Level it minimally.** Raise the white point until the paper is white, lower the
   black point until the darkest graphite is black. Do *not* add contrast or
   sharpening. You are about to add colour, and heavy contrast fights watercolour.
3. **Lighten the line for painting** — the single most important file decision. What
   you print is a *key*, not a finished drawing. Drop the drawing's density to roughly
   **60–75%** so graphite lines read as an under-drawing and the paint supplies the
   depth. At full strength the print looks like a photocopy with paint on top.
4. **Set canvas to final size** with the image placed proportionally: 24 × 36 at
   300 ppi, image scaled to 24 × 32, centred, 2 in top and bottom, saved as **TIFF or
   high-quality JPEG**, greyscale embedded so the lab doesn't colour-shift it.
5. **Print a proof at 8 × 10 on plain paper** and look at it at arm's length. Fix the
   contrast there, where it costs 10¢, not on a 24 × 36 cotton sheet.
6. **Plan the colour digitally first.** Duplicate the scan, set the copy to **Multiply**,
   and paint on it with a soft brush in Photoshop/Procreate/Krita. Two hours of digital
   planning saves a ruined $60 print, and it doubles as the thumbnail for the listing.

## 4. The crux: watercolour over an inkjet print

This is where the project either works or becomes an expensive lesson.

**Pigment ink is not reliably waterproof on uncoated paper.** On a *coated* inkjet paper
the ink sits in a receptive layer and is reasonably water-fast once dry; on *uncoated*
watercolour paper the ink binds loosely to cotton fibres, so a wet wash can lift and
smear it, and scrubbing can abrade the fibre. Add cotton paper that cockles when wet
and you have three failure modes at once.

Nobody can tell you from a distance whether a given ink/paper pair survives painting.
So **test it**, with the actual materials, before the real sheet.

### The wash test (once, properly — it takes a day)

1. Order or print **four 8 × 10 samples** on four different papers (§7). For lab prints,
   ask for *"no colour correction, as-printed"*.
2. Let them **cure 24 hours** flat, in a dry room. Pigment inks keep binding after
   they're touch-dry.
3. Cut each sheet in half. On the left half lay a **flat wash** (clear water, then a
   pigment wash) straight across a dense graphite passage. On the right half do a
   **lift test**: wet a wash and blot it with white tissue.
4. Score each paper: *no movement / slight softening / visible lift / smear.*
5. Whichever paper gives "no movement or slight softening" **and** looks right is your
   paper for the edition.

### The mitigation ladder (use the highest rung that still looks good)

| Level | Move | Trade-off |
| --- | --- | --- |
| 1 | **Print the key light** (60–75%) so any lift is invisible | You must supply contrast with paint |
| 2 | **Paint with restraint**: 30–50% water, loaded brush, one pass, no scrubbing, never rewet a dry passage | Less bloom and bleed — a tighter look |
| 3 | **Dry media instead of wet** for risky passages: watercolour pencil, pastel pencil, pigment moved with a barely-damp brush | Safest of all; still reads as watercolour |
| 4 | **Ink choice**: ask the lab which of their inks is highest water-resistance (carbon-black pigment) | Restricts lab options |
| 5 | **Protective spray** (Hahnemühle Protective Spray or equivalent) **after** painting | Light coat only — over-spray gives a sheen and kills the matte look |
| 6 | **Switch to workflow B** and stop fighting the printer | Time |

**Never** apply fixative or workable spray *before* painting. It makes the surface
hydrophobic, your washes bead, and you'll wreck the sheet trying to force coverage.

## 5. Workflow A, step by step — hand-finished print

1. **File ready** (§3): 2400 dpi scan, key lightened to ~65%, 24 × 36 at 300 ppi.
2. **Order small proofs** on three papers: 8 × 10 on Hahnemühle William Turner 310,
   Canson Aquarelle Rag 310, Epson Cold Press Natural (or Stonehenge Aqua). ~$8–15 each.
   Run the wash test (§4).
3. **Fix the drawing on the winning proof** at 8 × 10: darken, erase, add tooth, settle
   the colour plan. This proof is your pilot.
4. **Order the big one**: 24 × 36 sheet, image 24 × 32, on the winning paper. Expect
   **$45–90** from a fine-art lab. Order **two** — a spare costs $45, a repaint after a
   ruined piece costs a week.
5. **Cure 24 h**, flat, dry room. Don't handle the surface with damp hands.
6. **Paint.** Tape the sheet to a board on all four edges with **gummed or artist tape**
   (holds the cockle flat, leaves a clean white border). Work **light to dark**, big
   areas first, accents last, letting each pass dry fully. Leave whites as untouched
   paper — you can't get them back.
7. **Dry flat** between blotting paper and boards, 24 h, evenly weighted.
8. **Flatten/press**: lightly dampen the *back of the border only* (never the image) with
   a sponge, then press between blotter and boards overnight. A cockled watercolour
   never sits flat in a frame.
9. **Sign and number in pencil in the bottom margin, outside the image**: `1/10` bottom
   left, signature and year bottom right. Never inside the painted area.
10. **Ship** unframed: rolled in a 4 in tube with glassine against the painted face, or
    flat between rigid boards. Never a soft envelope — watercolour plus a crease is a

## 6. Workflow B, step by step — the hand-enlarged original

More labour, but no ink-vs-water problem at all, and the result is a genuine original
you can price as one.

| Method | Cost | Accuracy | Notes |
| --- | --- | --- | --- |
| **Grid** (the classic) | free | high | Grid a print of the study, grid the good paper, copy square by square |
| **Graphite transfer paper** (Saral, wax-free) | ~$10/sheet | high | Tape the full-size print on top, trace the key lines with a hard pencil or stylus |
| **Window / light table** | free–$40 | very high | Tape the print to a bright window, tape the paper over it — you can see through 140 lb paper in daylight |
| **Digital projector** | $60–150 | medium | Fast for placement; distorts at the edges, so finish by eye |
| **Pounce** (prick holes, dust with charcoal) | free | medium | Historic; good for very large sheets |

**Steps:**

1. **Print the study full-size on cheap paper** (24 × 32 tiled across letter sheets is
   fine, ~$5 at a copy shop). That's your template.
2. **Cut the good sheet** by tearing along a metal straightedge — a soft deckle edge
   looks deliberate and needs no mat to hide a bad cut.
3. **Tape down all four edges** with gummed tape. It holds the cockle and stops the sheet
   shrinking under washes.
4. **Transfer lightly in 2H** — barely visible lines. Heavy transfer indents the paper,
   and those grooves survive watercolour and can't be erased.
5. **Redraw at scale.** This is the real work: at 6–8× you re-decide every line. Build
   tone with the side of the pencil, keep darks where the study had them, add back the
   texture the enlargement lost.
6. **Paint**, light to dark, in passes. Keep the pencil visible where it carries the image.
7. **Finish with pencil after the paint is dry.** Glazes dull and grey the graphite;
   going back over the key darks at the end restores the drawing's bite. Best single
   trick for mixed graphite/watercolour.
8. **Sign, flatten, ship** exactly as §5.9–10.

Budget **8–20 hours** for the first 24 × 32, most of it in step 5. That's the argument
for doing 18 × 24 first.

## 7. Workflow C — the hybrid "ghost" print

Keep the exact composition of the study *and* draw on the paper.

1. Print the scan on the final watercolour paper at **15–25% density** — a pale grey
   ghost, not a picture.
2. Tape down, then **redraw the whole key in graphite over it**, using the ghost for
   registration and proportion. You're drawing the piece for real, just with perfect
   geometry.
3. Paint over the top.

Disclose it in the listing: *"graphite and watercolour over a pigment under-print."*
It's neither a print nor a pure hand-drawn original, buyers at this price band do ask,
and the ghost lines are visible on close inspection anyway.


## 8. Paper — what to buy and where

### Decode the label

* **100% cotton / rag** — required. Wood-pulp ("cellulose", "student") paper yellows and
  cockles badly; practice only.
* **140 lb / 300 gsm** — standard weight, fine up to ~18 × 24.
* **300 lb / 640 gsm** — heavy, resists cockling on big sheets. **For 24 × 32 this is
  worth the money** if you don't want to stretch.
* **Cold press (CP)** — slight tooth, forgiving, the default.
* **Hot press (HP)** — smooth; better with sharp graphite, shows every brush mark.
* **Rough** — heavy texture; eats fine pencil lines, great under loose washes.
* **No OBA / "natural white"** — no optical brighteners, so it won't shift colour in ten
  years. Arches Natural White, Fabriano Artistico Traditional White.

### Sheet sizes — the thing that surprises everyone

A standard watercolour "full sheet" is **22 × 30 in (Imperial)**, *not* 24 × 36.

| Need | Buy |
| --- | --- |
| 18 × 24 image | cut from a **22 × 30** sheet, borders left over |
| 22 × 30 image | one **Imperial full sheet** |
| **24 × 32 image on a 24 × 36 sheet** | **Double Elephant 27 × 40** (Saunders Waterford, Fabriano) or 30 × 44, cut down |
| Edition of 10 hand-painted | **a roll** (44 in × 10 yd) — cheapest per square foot |

Cutting down also produces off-cuts for wash-test proofs, so nothing is wasted.

### For hand painting (workflow B)

| Paper | Weight | 22 × 30 sheet | Why |
| --- | --- | --- | --- |
| **Arches Aquarelle** | 140 lb | $15–22 | The industry standard: hard-sized, takes abuse, lifts cleanly. Start here |
| Arches Aquarelle | 300 lb | $40–60 | For 24 × 32 without stretching |
| **Fabriano Artistico** | 140 lb | $12–18 | 100% cotton, no OBA, both whites; slightly softer than Arches |
| Saunders Waterford | 140 lb | $16–24 | St Cuthbert's Mill; superb for big washes; sold in 27 × 40 |
| Hahnemühle Cézanne | 140 lb | $20–28 | Very forgiving surface for graphite mixes |
| Stonehenge Aqua | 140 lb | $10–14 | Cheap 100% cotton, made for mixed print + wet media — ideal for tests |
| Canson Montval | 140 lb | $6–9 | **Cellulose.** Practice only |

### For lab printing (workflow A) — inkjet-receptive cotton, textured

| Paper | Weight | Notes |
| --- | --- | --- |
| **Hahnemühle William Turner** | 310 gsm | Textured mould-made; the classic watercolour-look giclée surface |
| **Canson Aquarelle Rag** | 310 gsm | Made specifically to imitate watercolour paper |
| Epson Cold Press Natural | 305 gsm | Widely stocked, cheap, slightly warm |
| Hahnemühle Torchon / Photo Rag | 285 / 308 | Rougher / smoother, for comparison |
| Stonehenge Aqua (print side) | 300 gsm | Real watercolour paper that also takes inkjet — best candidate for heavy painting because it doesn't rely on a coated layer |

Ask the lab for the **exact paper and profile** they used on your proof; you must reorder
the same combination.

### Where to buy

| Source | Good for | Notes |
| --- | --- | --- |
| **Blick (dickblick.com)** | everything, fast | Biggest selection, constant sales; own-brand brushes are fine |
| **Jerry's Artarama** | cheap paper, big sheets | Aggressive pricing on Arches/Fabriano |
| **Cheap Joe's** | watercolour specialist | "Paper sampler" packs are the cheapest way to test five papers |
| **Jackson's Art (UK)** | 20–30% cheaper even after shipping | Best for a large paper order; slower |
| **Legion Paper** | Stonehenge Aqua direct | Sample packs of every Legion surface |
| **Fine-art print labs** | the actual 24 × 36 prints | Request paper samples before ordering big (§9) |
| **Local art supply / university bookstore** | one sheet today | In Missoula, check local first — a sheet in hand beats a $30 expedited order |
| **Amazon** | last resort | Counterfeit Arches exists. Avoid |

**Buy a sample pack before a big order.** $15 of 5 × 7 samples teaches you more than any
review, and every rejected sheet costs a tenth of a ruined 24 × 36.


## 9. Ordering the big print — labs that will do this

You need a lab that (1) prints on **textured cotton/watercolour paper**, (2) will print
**custom sheet sizes** and put a 24 × 32 image on a 24 × 36 sheet, (3) will print **as-is
with no colour correction**, and (4) will send **paper samples**.

| Lab | Fits this job? | Notes |
| --- | --- | --- |
| **Bay Photo** | yes | Wide paper list, custom sizing, real proofs; the safe default |
| **WHCC** | yes | Pro accounts, custom sizes, excellent consistency |
| **ArtisanHD** | yes | Fine-art giclée specialist, big paper menu, custom sizes |
| **American Frame** | yes | Print + custom frame from one order — useful for the framed hero |
| **Local Missoula giclée printer** | **try this first** | You can walk in with the file, feel the papers, and get one sheet tomorrow |

**Ask them exactly these five questions on the phone/in the contact form:**

1. "Can you print on Hahnemühle William Turner or Stonehenge Aqua, and which ICC profile
   do you use?"
2. "Will you print my file with **no colour correction and no sharpening**?"
3. "Can you put a 24 × 32 image on a 24 × 36 sheet with 2 in margins?"
4. "Which of your papers holds up best if I **paint watercolour over the print**?" (Their
   answer tells you whether they've done this before. If they hesitate, order elsewhere.)
5. "Can you send a **paper sample pack**, or run three 8 × 10 proofs on different papers?"

Costs: 8 × 10 proof $8–15 · 18 × 24 cotton print $28–45 · 24 × 36 cotton print $45–90 ·
scan of a 3 × 4 at 2400 dpi $30–80.

**If you'd rather print at home:** you need a pigment printer **24 in wide or more**
(Epson SureColor P7000/P8000/P9000 class, Canon PRO-4000/4100). A 17 in printer like the
Epson P900 physically cannot do 24 × 36. Do not buy a wide printer for one project —
outsource until you're selling enough prints to justify $2,000+.

## 10. Tools and materials — the shopping list

**Must have:**

| Item | Cost | Note |
| --- | --- | --- |
| Arches or Fabriano 140 lb, 22 × 30, ×2 | $30–45 | One to test, one to keep |
| Stretched/heavy sheet for the 24 × 36 (300 lb 27 × 40, or a roll) | $50–110 | Or a 140 lb sheet plus gummed tape and stretching |
| **Gummed watercolour tape** (2 in) | $10–15 | Not masking tape — masking tape lifts sized paper |
| Watercolour set, artist grade | $50–120 | Winsor & Newton Professional, Daniel Smith, M. Graham, Schmincke, Holbein. **Artist grade, not student** |
| Brushes: 2 in flat or hake, #12 round, #6 round, rigger | $40–90 | Two good brushes beat eight cheap ones |
| Palette (white ceramic or enamel) + 2 water jars | $15–25 | White so you can see the true colour |
| 2H, HB, 2B pencils + kneaded eraser | $10 | 2H for transfer, 2B for finishing darks |
| Blotting paper or newsprint + boards + weights | $15–30 | For flattening |
| Glassine + 4 in mailing tube | $10 | For shipping |

**Your palette to start (8 colours, earthy and tonal — suits graphite):** yellow ochre,
raw umber, burnt sienna, ultramarine, Prussian or indigo, alizarin crimson, sap green,
Payne's grey. You can mix everything else from these plus white paper.

**Nice to have:** Saral transfer paper ($10), a cheap LED projector ($60–150), watercolour
pencils for the risky passages ($25), Hahnemühle Protective Spray ($18), a paper sample
pack ($15).

Budget for the first 24 × 36: **$250–400** if you buy paper and paint from scratch and
outsource printing; **$120–200** if you already own paint and brushes.

## 11. Pricing it, and what you're allowed to call it

**Label honestly — this is the part that protects your reputation:**

| You made | Label it | Not this |
| --- | --- | --- |
| Hand-painted over a lab print | "Hand-finished pigment print on cotton rag, variable edition of 10" — `VE 1/10` or `1/10 unique variant` | "Original" |
| Hand-drawn and painted at scale | "Graphite and watercolour on paper, original" — one of one | — |
| Ghost print + hand drawing | "Graphite and watercolour over pigment under-print, original" | — |

A **variable edition** means each one is hand-painted and therefore slightly different —
that's a selling point, not a defect. Say so on the listing.

**Price it like this:**

* **Hand-finished print, 24 × 32:** print $60 + paper + paint + 2–4 h labour → sell
  **$450–$900**. At an edition of 10 that's $4,500–$9,000 of work from one scan.
* **Hand-enlarged original, 24 × 32:** 768 in² × your $2.12/in² rate → **$1,600**. Round
  to $1,650 and hold it. 18 × 24 (432 in²) → **$900**.
* **Never** price by "what it cost me". Price by size and time, consistent with the rest
  of the catalogue, so a 24 × 32 doesn't undercut your 22 × 30.

**Framing:** for hand-painted watercolour, mat + **UV glass or acrylic with an air gap**,
never glazing against the paper. See `PRINTS-AND-REPRODUCTION.md` §6.


## 12. Putting it on the site

Both products drop straight into `src/content/artworks.json`. Two entries, same image
family, different `unique` flag — that flag is what stops the Stripe webhook marking a
print "sold" after the first sale.

**The hand-finished edition:**

```json
{
  "slug": "hollow-ridge-hand-coloured",
  "title": "Hollow Ridge (Hand-Coloured)",
  "year": 2026,
  "category": "pencil",
  "collection": "graphite",
  "medium": "Watercolour over pigment print on 300 lb cotton rag",
  "dimensions": "24 × 32 in image on 24 × 36 in sheet (61 × 81 cm)",
  "edition": "Variable edition of 10 — each one hand-painted",
  "description": "The 3 × 4 studio study of Hollow Ridge, printed at eight times its size on cotton rag and finished by hand. Every sheet is painted individually, so the washes sit differently on each one: they are variations, not copies.",
  "images": [
    { "url": "/images/placeholder/hollow-ridge-hand-coloured-1.svg", "alt": "Enlarged graphite ridge drawing with watercolour washes" }
  ],
  "aspect": "3 / 4",
  "priceCents": 65000,
  "status": "available",
  "unique": false,
  "featured": false,
  "order": 25,
  "shipping": "Ships rolled in a rigid tube with glassine against the painted surface. Insured; US and Canada.",
  "tags": ["graphite", "watercolor", "hand-finished", "edition"]
}
```

**The hand-enlarged original** is the same block with five changes:

| Field | Value | Why |
| --- | --- | --- |
| `slug` | `hollow-ridge-large` | distinct route |
| `medium` | `"Graphite and watercolour on cotton rag"` | no print involved |
| `edition` | *omit the key entirely* | it's one of one |
| `aspect` | `"3 / 4"` | **24:32 image, not 24:36** — using `"2 / 3"` would crop or letterbox your image |
| `priceCents` | `165000` | 768 in² × $2.12 |
| `unique` | `true` | webhook marks it sold |

Then:

```bash
npm run placeholders   # regenerates the SVG stand-ins at the right aspect
npm test               # zod-validates the new entries
```

Replace the placeholder paths with real photographs when the piece is finished; the
`aspect` value is what the image frame uses, so `"3 / 4"` is correct for anything 3:4 —
24 × 32, 18 × 24, 12 × 16.

## 13. The first one, concretely

**Week 1 — decide and test (cheap):**

1. Choose the study by **line weight**, not subject (§2).
2. Scan at 2400 dpi (§3). If you can't see the paper fibres at 100%, rescan or pay a shop.
3. Print a 12 × 16 at 4× on plain paper — the "does this enlargement work at all" test.
4. Order three 8 × 10 cotton proofs, run the **wash test** (§4).
5. Buy one Arches 140 lb 22 × 30 and one sheet of the 27 × 40 heavyweight.

**Week 2 — the pilot:**

6. Paint an **18 × 24** from start to finish (§5 or §6). This is the piece that teaches you
   everything; don't skip it.
7. Photograph it properly, list it, price it at $900.

**Week 3–4 — the 24 × 36:**

8. Order two 24 × 36 prints on the winning paper.
9. Paint both over two sessions; keep the better one, sell the other as a variant.
10. Sign, flatten, photograph, list (§12), frame one for the hero photo.

**Cost of the whole first run:** ~$250–400 in materials and printing, ~15–25 hours.
**Likely revenue:** $900 for the 18 × 24 pilot, $650 for the 24 × 32 edition print, and
$4,500–$9,000 if the edition of 10 sells out over a year.

## 14. Checklist

- [ ] Study chosen for line weight, not subject
- [ ] 2400 dpi scan, fibres visible at 100%
- [ ] Key lightened to 60–75% before printing
- [ ] Colour planned digitally on a Multiply layer
- [ ] 4× plain-paper proof looked at from 3 feet
- [ ] Wash test run on 3+ papers, results scored
- [ ] Lab answered the five questions (§9), or local printer found
- [ ] Two big prints ordered (not one)
- [ ] 24 h ink cure before any water touches the sheet
- [ ] Sheet taped on all four edges before painting
- [ ] Whites left as untouched paper
- [ ] Signed and numbered in the bottom margin, in pencil
- [ ] Flattened flat enough to frame without a fight
- [ ] Labelled honestly: hand-finished print / variable edition / original
- [ ] `aspect: "3 / 4"`, `unique: false` for the edition, `npm test` green
- [ ] Hero photo framed and shot on a wall with something for scale

## Related

* `PRINTS-AND-REPRODUCTION.md` — printing, sizing, framing, packing, pricing ladders
* `SALES-AND-MARKETING.md` — pricing psychology, channels, photography
* `RUN-LOCALLY.md` — if you change the catalogue and want to see it

    refund.
