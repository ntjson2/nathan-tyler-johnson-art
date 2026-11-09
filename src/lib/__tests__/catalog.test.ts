import { describe, expect, it } from "vitest";
import {
  availableOnly,
  byCategory,
  categoriesPresent,
  collectFromCollection,
  filterArtworks,
  findCollection,
  isPurchasable,
  sortArtworks,
  statusLabel,
} from "@/lib/catalog";
import type { Artwork, Collection } from "@/lib/types";

function artwork(overrides: Partial<Artwork> = {}): Artwork {
  return {
    slug: "placeholder-work",
    title: "Placeholder Work",
    year: 2024,
    category: "pencil",
    medium: "Graphite on paper",
    description: "Test fixture.",
    images: [{ url: "/images/placeholder/x.svg", alt: "Test image" }],
    aspect: "4 / 5",
    priceCents: 120000,
    currency: "usd",
    status: "available",
    unique: true,
    featured: false,
    order: 100,
    tags: [],
    ...overrides,
  };
}

const collection: Collection = {
  slug: "light-on-wood",
  title: "Light on Wood",
  lede: "Shelving.",
  body: "Body copy.",
  categories: ["wood-glass"],
  order: 10,
};

describe("sortArtworks", () => {
  it("orders by order, then newest year, then title", () => {
    const sorted = sortArtworks([
      artwork({ slug: "c", title: "C", order: 20, year: 2024 }),
      artwork({ slug: "a", title: "A", order: 10, year: 2020 }),
      artwork({ slug: "b", title: "B", order: 10, year: 2024 }),
    ]);
    expect(sorted.map((item) => item.slug)).toEqual(["b", "a", "c"]);
  });

  it("does not mutate the input array", () => {
    const input = [artwork({ slug: "a", order: 2 }), artwork({ slug: "b", order: 1 })];
    sortArtworks(input);
    expect(input.map((item) => item.slug)).toEqual(["a", "b"]);
  });
});

describe("filterArtworks", () => {
  const items = [
    artwork({ slug: "drawing", category: "pencil", status: "available" }),
    artwork({ slug: "vessel", category: "ceramic", status: "sold" }),
    artwork({
      slug: "ledge",
      category: "wood-glass",
      status: "available",
      collection: "light-on-wood",
      featured: true,
    }),
  ];

  it("filters by category and accepts 'all'", () => {
    expect(byCategory(items, "ceramic").map((item) => item.slug)).toEqual([
      "vessel",
    ]);
    expect(byCategory(items, "all")).toHaveLength(3);
  });

  it("filters by collection", () => {
    expect(
      filterArtworks(items, { collection: "light-on-wood" }).map(
        (item) => item.slug,
      ),
    ).toEqual(["ledge"]);
  });

  it("keeps sold work in the archive unless includeSold is false", () => {
    expect(filterArtworks(items)).toHaveLength(3);
    expect(
      filterArtworks(items, { includeSold: false }).map((item) => item.slug),
    ).toEqual(["drawing", "ledge"]);
  });

  it("filters featured work and explicit status lists", () => {
    expect(filterArtworks(items, { featuredOnly: true })).toHaveLength(1);
    expect(
      filterArtworks(items, { status: ["sold", "reserved"] }).map(
        (item) => item.slug,
      ),
    ).toEqual(["vessel"]);
  });
});

describe("purchasability", () => {
  it("requires available status and a positive price", () => {
    expect(isPurchasable(artwork())).toBe(true);
    expect(isPurchasable(artwork({ priceCents: 0 }))).toBe(false);
    expect(isPurchasable(artwork({ priceCents: null }))).toBe(false);
    expect(isPurchasable(artwork({ status: "reserved" }))).toBe(false);
  });

  it("availableOnly drops unpriced and non-available work", () => {
    const items = [
      artwork({ slug: "priced" }),
      artwork({ slug: "inquiry", priceCents: null }),
      artwork({ slug: "sold", status: "sold" }),
    ];
    expect(availableOnly(items).map((item) => item.slug)).toEqual(["priced"]);
  });
});

describe("collection helpers", () => {
  it("findCollection matches by slug", () => {
    expect(findCollection([collection], "light-on-wood")?.title).toBe(
      "Light on Wood",
    );
    expect(findCollection([collection], "nope")).toBeUndefined();
  });

  it("collectFromCollection picks explicit members and matching categories", () => {
    const items = [
      artwork({ slug: "member", category: "pencil", collection: "light-on-wood" }),
      artwork({ slug: "by-category", category: "wood-glass" }),
      artwork({ slug: "unrelated", category: "video" }),
    ];
    expect(
      collectFromCollection(items, collection).map((item) => item.slug),
    ).toEqual(["member", "by-category"]);
  });

  it("categoriesPresent reports each category once", () => {
    const items = [
      artwork({ category: "pencil" }),
      artwork({ slug: "other", category: "pencil" }),
      artwork({ slug: "third", category: "video" }),
    ];
    expect(categoriesPresent(items).sort()).toEqual(["pencil", "video"]);
  });
});

describe("statusLabel", () => {
  it("maps every status to a human label", () => {
    expect(statusLabel("available")).toBe("Available");
    expect(statusLabel("sold")).toBe("Sold");
    expect(statusLabel("reserved")).toBe("Reserved");
    expect(statusLabel("nfs")).toBe("Not for sale");
  });
});
