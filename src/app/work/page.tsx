import type { Metadata } from "next";
import { ArtworkCard } from "@/components/artwork-card";
import { FilterBar } from "@/components/filter-bar";
import { isPurchasable, sortArtworks } from "@/lib/catalog";
import { getArtworks } from "@/lib/content";
import { site } from "@/lib/site";
import {
  CATEGORIES,
  CATEGORY_BLURBS,
  CATEGORY_LABELS,
  type Category,
} from "@/lib/types";


export const revalidate = 300;

export const metadata: Metadata = {
  title: "Work",
  description:
    "Graphite drawings, reduction-fired ceramics, mahogany shelving laminated with colored glass, on-chain editions, and single-channel video.",
  alternates: { canonical: "/work" },
};

type SearchParams = Promise<{
  category?: string | string[];
  status?: string | string[];
}>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function WorkPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const rawCategory = first(params.category);
  const category: Category | "all" = CATEGORIES.includes(
    rawCategory as Category,
  )
    ? (rawCategory as Category)
    : "all";
  const onlyAvailable = first(params.status) === "available";

  const all = sortArtworks(await getArtworks());
  const filtered = all.filter((artwork) => {
    if (category !== "all" && artwork.category !== category) return false;
    if (onlyAvailable && !isPurchasable(artwork)) return false;
    return true;
  });

  // Available first, then sold/archived — an old work is still worth seeing.
  const ordered = [
    ...filtered.filter((artwork) => artwork.status === "available"),
    ...filtered.filter((artwork) => artwork.status !== "available"),
  ];

  const heading = category === "all" ? "Work" : CATEGORY_LABELS[category];

  return (
    <div className="container-page pt-12 pb-8 md:pt-16">
      <header className="border-b border-line pb-8">
        <p className="eyebrow">
          {ordered.length} {ordered.length === 1 ? "work" : "works"}
          {onlyAvailable ? " · available" : ""}
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.2rem,5vw,3.5rem)]">
          {heading}
        </h1>
        <p className="prose-gallery mt-4">
          {category === "all"
            ? "Everything currently in the studio and archive. Prices are for the work as photographed; shipping and crating are quoted at checkout."
            : CATEGORY_BLURBS[category]}
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-4 py-6">
        <FilterBar basePath="/work" activeCategory={category} activeStatus={onlyAvailable ? "available" : "all"} />
        <p className="text-xs text-graphite">
          Questions about a piece?{" "}
          <a href={`mailto:${site.email}`} className="link-quiet text-ink">
            Email the studio
          </a>
        </p>
      </div>

      {ordered.length === 0 ? (
        <div className="border border-line bg-[#fffdf9] p-10 text-center">
          <p className="font-display text-2xl">Nothing here yet.</p>
          <p className="mt-2 text-sm text-ink-soft">
            Try another medium, or ask about a commission.
          </p>
        </div>
      ) : (
        <div className="columns-1 gap-8 sm:columns-2 lg:columns-3">
          {ordered.map((artwork, index) => (
            <div key={artwork.slug} className="mb-12 break-inside-avoid">
              <ArtworkCard
                artwork={artwork}
                priority={index < 3}
                sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
