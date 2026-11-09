import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtworkCard } from "@/components/artwork-card";
import { collectFromCollection } from "@/lib/catalog";
import { getArtworks, getCollection, getCollections } from "@/lib/content";
import { site } from "@/lib/site";
import { CATEGORY_LABELS } from "@/lib/types";

export const revalidate = 300;

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const collections = await getCollections();
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) return { title: "Collection not found" };

  return {
    title: collection.title,
    description: collection.lede,
    alternates: { canonical: `/collections/${collection.slug}` },
    openGraph: {
      title: `${collection.title} — ${site.name}`,
      description: collection.lede,
      url: `${site.url}/collections/${collection.slug}`,
    },
  };
}

export default async function CollectionPage({ params }: PageProps) {
  const { slug } = await params;
  const [collection, artworks, allCollections] = await Promise.all([
    getCollection(slug),
    getArtworks(),
    getCollections(),
  ]);
  if (!collection) notFound();

  const works = collectFromCollection(artworks, collection);
  const others = allCollections.filter((entry) => entry.slug !== collection.slug);

  return (
    <div className="pb-8">
      <header className="border-b border-line">
        <div className="container-page pt-8 pb-12 md:pt-12 md:pb-16">
          <nav aria-label="Breadcrumb" className="text-xs text-graphite">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/collections" className="link-quiet hover:text-ink">
                  Collections
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-ink">{collection.title}</li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <h1 className="font-display text-[clamp(2.2rem,5vw,3.75rem)]">
                {collection.title}
              </h1>
              <p className="mt-4 max-w-[46ch] font-display text-xl leading-snug text-ink-soft">
                {collection.lede}
              </p>
            </div>
            <div>
              <p className="prose-gallery">{collection.body}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {collection.categories.map((category) => (
                  <Link
                    key={category}
                    href={`/work?category=${category}`}
                    className="border border-line px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.14em] text-ink-soft hover:border-ink hover:text-ink"
                  >
                    {CATEGORY_LABELS[category]}
                  </Link>
                ))}
                <span className="text-[0.7rem] uppercase tracking-[0.14em] text-graphite">
                  {works.length} {works.length === 1 ? "work" : "works"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container-page py-12 md:py-16">
        {works.length === 0 ? (
          <div className="border border-line bg-[#fffdf9] p-10 text-center">
            <p className="font-display text-2xl">Work in progress.</p>
            <p className="mt-2 text-sm text-ink-soft">
              Nothing from this collection is published yet —{" "}
              <Link href="/contact" className="link-quiet text-ink">
                ask about it
              </Link>
              .
            </p>
          </div>
        ) : (
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {works.map((artwork) => (
              <ArtworkCard key={artwork.slug} artwork={artwork} />
            ))}
          </div>
        )}
      </div>

      {others.length > 0 ? (
        <div className="container-page">
          <div className="border-t border-line pt-8">
            <p className="eyebrow">Other collections</p>
            <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((entry) => (
                <li key={entry.slug}>
                  <Link
                    href={`/collections/${entry.slug}`}
                    className="group block border-t border-line pt-3"
                  >
                    <span className="font-display text-lg group-hover:text-mahogany">
                      {entry.title}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-graphite">
                      {entry.lede}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}
