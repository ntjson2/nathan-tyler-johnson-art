import type { Metadata } from "next";
import Link from "next/link";
import { ArtworkImage } from "@/components/artwork-image";
import { collectFromCollection } from "@/lib/catalog";
import { getArtworks, getCollections } from "@/lib/content";
import { CATEGORY_LABELS } from "@/lib/types";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Bodies of work from the studio: graphite drawings, reduction-fired ceramics, mahogany shelving laminated with glass, on-chain editions, and single-channel video.",
  alternates: { canonical: "/collections" },
};

export default async function CollectionsPage() {
  const [collections, artworks] = await Promise.all([
    getCollections(),
    getArtworks(),
  ]);

  return (
    <div className="container-page pt-12 pb-8 md:pt-16">
      <header className="max-w-[62ch] border-b border-line pb-8">
        <p className="eyebrow">{collections.length} collections</p>
        <h1 className="mt-3 font-display text-[clamp(2.2rem,5vw,3.5rem)]">
          Collections
        </h1>
        <p className="prose-gallery mt-4">
          The work is grouped by material and by what it is for — a drawing, a
          vessel to use, a shelf that changes a wall, a token that travels. Each
          collection is an argument made in one material at a time.
        </p>
      </header>

      <div className="mt-4">
        {collections.map((collection) => {
          const works = collectFromCollection(artworks, collection);
          const cover = works[0];
          const available = works.filter(
            (artwork) => artwork.status === "available",
          ).length;

          return (
            <article
              key={collection.slug}
              className="grid gap-6 border-b border-line py-10 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-12"
            >
              <Link
                href={`/collections/${collection.slug}`}
                className="art-card block"
              >
                {cover ? (
                  <ArtworkImage
                    src={cover.images[0]!.url}
                    alt={cover.images[0]!.alt}
                    aspect="4 / 3"
                    sizes="(min-width: 768px) 32vw, 100vw"
                  />
                ) : (
                  <div className="art-frame" style={{ aspectRatio: "4 / 3" }} />
                )}
              </Link>

              <div className="md:pt-2">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="font-display text-2xl md:text-3xl">
                    <Link
                      href={`/collections/${collection.slug}`}
                      className="link-quiet hover:text-mahogany"
                    >
                      {collection.title}
                    </Link>
                  </h2>
                  <p className="text-[0.7rem] uppercase tracking-[0.14em] text-graphite">
                    {works.length} {works.length === 1 ? "work" : "works"}
                    {available > 0 ? ` · ${available} available` : ""}
                  </p>
                </div>

                <p className="mt-3 max-w-[54ch] font-display text-lg text-ink-soft">
                  {collection.lede}
                </p>
                <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-ink-soft">
                  {collection.body.split(". ").slice(0, 2).join(". ")}.
                </p>

                {collection.categories.length > 0 ? (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {collection.categories.map((category) => (
                      <li
                        key={category}
                        className="border border-line px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.14em] text-graphite"
                      >
                        {CATEGORY_LABELS[category]}
                      </li>
                    ))}
                  </ul>
                ) : null}

                <Link
                  href={`/collections/${collection.slug}`}
                  className="mt-6 inline-flex text-[0.7rem] uppercase tracking-[0.16em] text-ink hover:text-mahogany"
                >
                  View collection →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
