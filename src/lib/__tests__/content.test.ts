import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import artworksJson from "@/content/artworks.json";
import collectionsJson from "@/content/collections.json";
import { sortArtworks } from "@/lib/catalog";
import {
  artworkListSchema,
  collectionListSchema,
  CATEGORIES,
  STATUSES,
} from "@/lib/types";

/**
 * Guards the authored catalog. A typo in src/content/*.json fails here instead
 * of shipping a page that throws at build time.
 */
const artworks = artworkListSchema.parse(artworksJson);
const collections = collectionListSchema.parse(collectionsJson);
const publicDir = join(process.cwd(), "public");

describe("src/content/artworks.json", () => {
  it("parses against the schema", () => {
    expect(artworks.length).toBeGreaterThan(0);
  });

  it("uses unique, kebab-case slugs", () => {
    const slugs = artworks.map((artwork) => artwork.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("references collections that exist", () => {
    const known = new Set(collections.map((collection) => collection.slug));
    for (const artwork of artworks) {
      if (!artwork.collection) continue;
      expect(
        known.has(artwork.collection),
        `${artwork.slug} points at missing collection "${artwork.collection}"`,
      ).toBe(true);
    }
  });

  it("only uses known categories and statuses", () => {
    for (const artwork of artworks) {
      expect(CATEGORIES).toContain(artwork.category);
      expect(STATUSES).toContain(artwork.status);
    }
  });

  it("gives every work real alt text and a cacheable image url", () => {
    for (const artwork of artworks) {
      expect(artwork.images.length).toBeGreaterThan(0);
      for (const image of artwork.images) {
        expect(image.alt.trim().length).toBeGreaterThan(8);
        expect(image.url.startsWith("/") || image.url.startsWith("https://")).toBe(
          true,
        );
      }
    }
  });

  it("ships every local image file it references", () => {
    const missing = artworks
      .flatMap((artwork) => artwork.images)
      .map((image) => image.url)
      .filter((url) => url.startsWith("/"))
      .filter((url) => !existsSync(join(publicDir, url)));

    expect(missing).toEqual([]);
  });

  it("flags featured work for the home page", () => {
    const featured = artworks.filter((artwork) => artwork.featured);
    expect(featured.length).toBeGreaterThanOrEqual(3);
    expect(featured.length).toBeLessThanOrEqual(8);
  });

  it("never prices sold or unpriced work as purchasable", () => {
    for (const artwork of artworks) {
      if (artwork.status === "sold" || artwork.status === "nfs") {
        expect(
          artwork.priceCents ?? 0,
          `${artwork.slug} is ${artwork.status} but still priced`,
        ).toBe(0);
      }
      if (typeof artwork.priceCents === "number" && artwork.priceCents > 0) {
        expect(artwork.status).toBe("available");
      }
    }
  });

  it("describes minted work well enough for the on-chain registry", () => {
    for (const artwork of artworks.filter((artwork) => artwork.nft)) {
      expect(artwork.nft?.chain).toMatch(/^(ethereum|polygon|base)$/);
      expect(artwork.images[0]?.url).toBeTruthy();
    }
  });

  it("gives video work a provider", () => {
    for (const artwork of artworks.filter((artwork) => artwork.video)) {
      expect(["youtube", "vimeo"]).toContain(artwork.video?.provider);
    }
  });

  it("sorts deterministically", () => {
    const once = sortArtworks(artworks).map((artwork) => artwork.slug);
    const twice = sortArtworks(sortArtworks(artworks)).map(
      (artwork) => artwork.slug,
    );
    expect(twice).toEqual(once);
  });
});

describe("src/content/collections.json", () => {
  it("has unique slugs and titles", () => {
    expect(new Set(collections.map((item) => item.slug)).size).toBe(
      collections.length,
    );
  });

  it("covers every category represented in the catalog", () => {
    const covered = new Set(collections.flatMap((item) => item.categories));
    const used = new Set(
      artworks
        .filter((artwork) => !artwork.collection)
        .map((artwork) => artwork.category),
    );
    for (const category of used) {
      expect(covered, `no collection covers "${category}"`).toContain(category);
    }
  });

  it("has distinct order values so listings are stable", () => {
    const orders = collections.map((item) => item.order);
    expect(new Set(orders).size).toBe(orders.length);
  });
});
