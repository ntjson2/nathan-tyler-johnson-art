import type { Artwork, Category, Collection } from "@/lib/types";

/**
 * Pure catalog helpers. No I/O, no Firebase, no JSON imports — so they are
 * cheap to unit test (see src/lib/__tests__/catalog.test.ts).
 */

export interface ArtworkFilter {
  category?: Category | "all";
  collection?: string | "all";
  status?: Artwork["status"][] | "all";
  featuredOnly?: boolean;
  includeSold?: boolean;
}

export function sortArtworks(artworks: Artwork[]): Artwork[] {
  return [...artworks].sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order;
    if (a.year !== b.year) return b.year - a.year;
    return a.title.localeCompare(b.title);
  });
}

export function filterArtworks(
  artworks: Artwork[],
  filter: ArtworkFilter = {},
): Artwork[] {
  const { category, collection, status, featuredOnly, includeSold } = filter;

  return artworks.filter((artwork) => {
    if (category && category !== "all" && artwork.category !== category) {
      return false;
    }
    if (
      collection &&
      collection !== "all" &&
      artwork.collection !== collection
    ) {
      return false;
    }
    if (status && status !== "all" && !status.includes(artwork.status)) {
      return false;
    }
    if (featuredOnly && !artwork.featured) return false;
    // Sold work stays in the archive by default; pass includeSold:false to hide it.
    if (includeSold === false && artwork.status === "sold") return false;
    return true;
  });
}

export function availableOnly(artworks: Artwork[]): Artwork[] {
  return artworks.filter(
    (artwork) => artwork.status === "available" && !!artwork.priceCents,
  );
}

export function isPurchasable(artwork: Artwork): boolean {
  return (
    artwork.status === "available" &&
    typeof artwork.priceCents === "number" &&
    artwork.priceCents > 0
  );
}

export function byCategory(
  artworks: Artwork[],
  category: Category | "all" = "all",
): Artwork[] {
  return filterArtworks(artworks, { category });
}

export function categoriesPresent(artworks: Artwork[]): Category[] {
  const seen = new Set<Category>();
  for (const artwork of artworks) seen.add(artwork.category);
  return [...seen];
}

export function findCollection(
  collections: Collection[],
  slug: string,
): Collection | undefined {
  return collections.find((collection) => collection.slug === slug);
}

export function collectFromCollection(
  artworks: Artwork[],
  collection: Collection,
): Artwork[] {
  return sortArtworks(
    artworks.filter(
      (artwork) =>
        artwork.collection === collection.slug ||
        collection.categories.includes(artwork.category),
    ),
  );
}

/** Card label: "Available", "Sold", or "Not for sale". */
export function statusLabel(status: Artwork["status"]): string {
  switch (status) {
    case "available":
      return "Available";
    case "sold":
      return "Sold";
    case "reserved":
      return "Reserved";
    default:
      return "Not for sale";
  }
}
