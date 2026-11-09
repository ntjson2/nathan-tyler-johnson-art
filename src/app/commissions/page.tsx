import type { Metadata } from "next";
import Link from "next/link";
import { ArtworkImage } from "@/components/artwork-image";
import { InquiryForm } from "@/components/inquiry-form";
import { getArtworks } from "@/lib/content";
import { site } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Commissions",
  description:
    "Commissioned mahogany shelving, furniture, drawings, and ceramic sets from the studio of Nathan Tyler Johnson. Six to ten week lead times.",
  alternates: { canonical: "/commissions" },
};

const PROCESS = [
  {
    step: "01",
    title: "Send the wall",
    body: "A photograph, the dimensions, and a note about how the light moves through the room. Phone photos are fine — I care more about the angle of the window than the quality of the image.",
  },
  {
    step: "02",
    title: "Design & quote",
    body: "A drawing at scale, a material list, and a fixed price. Most commissions take one round of revision; changes after that are billed at the shop rate.",
  },
  {
    step: "03",
    title: "Deposit & build",
    body: "Half up front secures the slot and the lumber. You get photographs at the joinery stage and again after the glass is laminated.",
  },
  {
    step: "04",
    title: "Crate & install",
    body: "Crated by the studio, shipped white-glove, or installed in person within the region. The balance is due before the crate leaves.",
  },
];

const OPTIONS = [
  {
    title: "Ledge shelving",
    price: "From $1,800",
    body: "Solid mahogany with laminated colored glass, sized to a single wall. Floating or bracketed, one to four shelves.",
  },
  {
    title: "Studio furniture",
    price: "From $3,200",
    body: "Consoles, low benches, and built-ins in the same joinery language. Veneer work and custom glass available.",
  },
  {
    title: "Drawing commissions",
    price: "From $900",
    body: "Graphite, sized to a wall. Portraits, architecture, and single-object studies; I need one clear reference per piece.",
  },
  {
    title: "Ceramic sets",
    price: "From $600",
    body: "Dinner and serving sets thrown to order in batches of four to twelve, glazed to a palette chosen together.",
  },
];

export default async function CommissionsPage() {
  const artworks = await getArtworks();
  const shelves = artworks.filter(
    (artwork) =>
      artwork.category === "wood-glass" || artwork.category === "furniture",
  );
  const lead = shelves[0];

  return (
    <div className="pb-8">
      <header className="border-b border-line">
        <div className="container-page grid gap-10 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="eyebrow">Commissions</p>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4rem)]">
              Made for one wall, one room, one collection.
            </h1>
            <p className="prose-gallery mt-6">
              Commissions are most of what leaves the studio now. The pattern is
              always the same: somebody has a wall that deserves better than what
              is available, we talk about the light, and a piece gets built
              around that measurement.
            </p>
            <p className="prose-gallery mt-4">
              Lead time runs six to ten weeks depending on the lumber and the
              glass. Slots are limited to three commissions at a time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#inquire" className="btn btn-primary">
                Start a commission
              </Link>
              <a href={`mailto:${site.email}`} className="btn btn-quiet">
                {site.email}
              </a>
            </div>
          </div>

          {lead ? (
            <Link href={`/work/${lead.slug}`} className="art-card block self-end">
              <ArtworkImage
                src={lead.images[0]!.url}
                alt={lead.images[0]!.alt}
                aspect="4 / 5"
                priority
                sizes="(min-width: 1024px) 44vw, 100vw"
              />
              <p className="mt-3 text-xs text-graphite">
                {lead.title} — {lead.dimensions ?? "made to measure"}
              </p>
            </Link>
          ) : null}
        </div>
      </header>

      <section className="border-b border-line bg-paper-deep/50">
        <div className="container-page py-12 md:py-16">
          <h2 className="font-display text-2xl md:text-3xl">
            How a commission runs
          </h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((entry) => (
              <li key={entry.step} className="border-t border-line pt-5">
                <p className="eyebrow">Step {entry.step}</p>
                <h3 className="mt-2 font-display text-xl">{entry.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {entry.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-12 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <h2 className="font-display text-2xl md:text-3xl">
            What can be made
          </h2>
          <p className="text-xs text-graphite">
            Prices are starting points, not quotes
          </p>
        </div>
        <dl className="grid gap-x-10 gap-y-8 pt-8 sm:grid-cols-2">
          {OPTIONS.map((option) => (
            <div key={option.title} className="border-t border-line pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <dt className="font-display text-xl">{option.title}</dt>
                <dd className="text-[0.7rem] uppercase tracking-[0.14em] text-graphite">
                  {option.price}
                </dd>
              </div>
              <dd className="mt-2 max-w-[46ch] text-sm leading-relaxed text-ink-soft">
                {option.body}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        id="inquire"
        className="border-t border-line bg-ink text-paper scroll-mt-24"
      >
        <div className="container-page grid gap-10 py-14 md:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow text-paper/60">Inquire</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              Tell me about the wall.
            </h2>
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-paper/75">
              The most useful first message includes the wall width, the ceiling
              height, what the wall is made of, and a photo showing where the
              light comes from. Nothing else is required.
            </p>
            <dl className="mt-8 space-y-4 border-t border-paper/20 pt-6 text-sm">
              <div>
                <dt className="eyebrow text-paper/60">Lead time</dt>
                <dd className="mt-1 text-paper/85">Six to ten weeks</dd>
              </div>
              <div>
                <dt className="eyebrow text-paper/60">Deposit</dt>
                <dd className="mt-1 text-paper/85">
                  Fifty percent to begin, balance before shipping
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-paper/60">Shipping</dt>
                <dd className="mt-1 text-paper/85">
                  Crating quoted per piece; pickup in {site.location} is free
                </dd>
              </div>
            </dl>
          </div>

          <div className="bg-paper p-6 text-ink md:p-8">
            <InquiryForm defaultType="commission" />
          </div>
        </div>
      </section>
    </div>
  );
}
