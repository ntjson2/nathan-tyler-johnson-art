import type { Metadata } from "next";
import Link from "next/link";
import { ArtworkImage } from "@/components/artwork-image";
import { getArtworks } from "@/lib/content";
import { site } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "About",
  description:
    "Nathan Tyler Johnson is a Montana artist working in graphite, reduction-fired ceramics, mahogany and glass furniture, on-chain editions, and video.",
  alternates: { canonical: "/about" },
};

const PRACTICE = [
  {
    label: "Graphite",
    body: "Long tonal passes on paper and bristol; light is left in, never erased back.",
  },
  {
    label: "Clay",
    body: "Wheel-thrown and hand-built stoneware, reduction fired to cone 10.",
  },
  {
    label: "Mahogany & glass",
    body: "Lumber milled, joined, and finished in the studio; colored glass laminated into the shelf edge.",
  },
  {
    label: "On-chain",
    body: "Minted editions and paired certificates, used as a provenance record rather than a market.",
  },
  {
    label: "Video",
    body: "Fixed-camera studies and process documentation, shot in the same room the work is made in.",
  },
];

export default async function AboutPage() {
  const artworks = await getArtworks();
  const shelf = artworks.find(
    (artwork) => artwork.category === "wood-glass" && artwork.featured,
  );
  const drawing = artworks.find((artwork) => artwork.category === "pencil");

  return (
    <div className="pb-8">
      <header className="border-b border-line">
        <div className="container-page grid gap-10 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="eyebrow">About</p>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4rem)]">
              A studio that keeps changing material.
            </h1>
            <p className="prose-gallery mt-6">
              I am Nathan Tyler Johnson. I work out of a studio in{" "}
              {site.location}, and I make things in whatever material the idea
              actually requires — graphite when a form needs to be understood
              slowly, clay when it needs to be held, mahogany and glass when it
              needs to change a room, and a camera when the interesting part is
              time.
            </p>
            <p className="prose-gallery mt-4">
              The through-line is light. A drawing is built until the light sits
              in the right place. A reduction glaze is picked for how it behaves
              under a lamp at night rather than under gallery track lighting. The
              shelves are laminated so the edge of the glass catches whatever
              light the room already has. None of that is a concept — it is
              craft, repeated until it works.
            </p>
            <p className="prose-gallery mt-4">
              I minted my first on-chain piece in 2022 and sold it that year. It
              is still less a market position than a filing cabinet: a way for a
              digital work to move without a crate and for a physical work to
              carry a record that outlives paper.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/work" className="btn btn-primary">
                See the work
              </Link>
              <Link href="/commissions" className="btn btn-ghost">
                Commission a piece
              </Link>
            </div>
          </div>

          <div className="grid gap-4 self-end sm:grid-cols-2">
            {drawing ? (
              <Link href={`/work/${drawing.slug}`} className="art-card block">
                <ArtworkImage
                  src={drawing.images[0]!.url}
                  alt={drawing.images[0]!.alt}
                  aspect="4 / 5"
                  sizes="(min-width: 640px) 22vw, 45vw"
                />
              </Link>
            ) : null}
            {shelf ? (
              <Link
                href={`/work/${shelf.slug}`}
                className="art-card mt-8 block sm:mt-12"
              >
                <ArtworkImage
                  src={shelf.images[0]!.url}
                  alt={shelf.images[0]!.alt}
                  aspect="4 / 5"
                  sizes="(min-width: 640px) 22vw, 45vw"
                />
              </Link>
            ) : null}
          </div>
        </div>
      </header>

      <section className="container-page py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Practice</p>
            <h2 className="mt-3 font-display text-2xl md:text-3xl">
              Five materials, one set of hands
            </h2>
            <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-ink-soft">
              Nothing here is subcontracted. Drawings, glazing, joinery, glass
              lamination, and finishing all happen in the same room.
            </p>
          </div>
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {PRACTICE.map((entry) => (
              <div key={entry.label} className="border-t border-line pt-4">
                <dt className="font-display text-lg">{entry.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-soft">
                  {entry.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/50">
        <div className="container-page py-12 md:py-16">
          <blockquote className="max-w-[46ch]">
            <p className="font-display text-2xl leading-snug md:text-3xl">
              &ldquo;Build the object until the light does the rest.&rdquo;
            </p>
            <footer className="mt-4 text-[0.7rem] uppercase tracking-[0.16em] text-graphite">
              Studio note, pinned above the bench
            </footer>
          </blockquote>
        </div>
      </section>

      <section className="container-page py-12 md:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="eyebrow">Studio</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {site.location}. Visits by appointment — the shop is a working
              shop, not a showroom.
            </p>
          </div>
          <div>
            <p className="eyebrow">Representation</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Sold directly from the studio. Selected works are available
              on-chain through the studio profile.
            </p>
          </div>
          <div>
            <p className="eyebrow">Enquiries</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              <a href={`mailto:${site.email}`} className="link-quiet text-ink">
                {site.email}
              </a>
              <br />
              Commissions, press, and studio visits.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
