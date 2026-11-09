/**
 * Catalog types + zod schemas.
 *
 * The catalog is authored as JSON so that both the Next app and the
 * `scripts/seed-firestore.mjs` script read one source of truth. The schemas
 * below are the contract: `npm test` parses the whole catalog, so a typo in
 * `artworks.json` fails in CI instead of shipping a broken page.
 */
import { z } from "zod";

export const CATEGORIES = [
  "pencil",
  "ceramic",
  "wood-glass",
  "furniture",
  "nft",
  "video",
] as const;

export const CATEGORY_LABELS: Record<(typeof CATEGORIES)[number], string> = {
  pencil: "Graphite",
  ceramic: "Ceramic",
  "wood-glass": "Mahogany & Glass",
  furniture: "Furniture",
  nft: "On-Chain",
  video: "Video",
};

export const CATEGORY_BLURBS: Record<(typeof CATEGORIES)[number], string> = {
  pencil:
    "Graphite on paper and bristol. Slow, tonal drawing — light modeled in layers rather than described.",
  ceramic:
    "Wheel-thrown and hand-built stoneware. Glazes chosen for how they catch a room's light, not for the shelf.",
  "wood-glass":
    "Mahogany joined and finished by hand, laminated with colored glass so the shelves read as stacked light.",
  furniture:
    "Custom mahogany commissions — shelving, consoles, and built-ins sized to a specific wall and a specific collection.",
  nft: "Work that also exists as a token. Minted editions, with provenance recorded on-chain.",
  video: "Time-based work: fixed-camera studies, process documentation, and single-channel loops.",
};

export const STATUSES = ["available", "sold", "reserved", "nfs"] as const;

export const STATUS_LABELS: Record<(typeof STATUSES)[number], string> = {
  available: "Available",
  sold: "Sold",
  reserved: "Reserved",
  nfs: "Not for sale",
};

export type Category = (typeof CATEGORIES)[number];
export type Status = (typeof STATUSES)[number];

export interface ArtworkImage {
  url: string;
  alt: string;
}

export interface NftDetail {
  chain: "ethereum" | "polygon" | "base";
  contract?: string;
  tokenId?: string;
  openseaUrl?: string;
  mintedYear?: number;
  edition?: string;
}

export interface VideoDetail {
  provider: "youtube" | "vimeo";
  /** Leave empty until the video is published; the UI shows a poster card. */
  id: string;
  poster?: string;
  duration?: string;
}

export interface Artwork {
  slug: string;
  title: string;
  year: number;
  category: Category;
  collection?: string;
  medium: string;
  dimensions?: string;
  edition?: string;
  description: string;
  images: ArtworkImage[];
  /** CSS aspect-ratio for the primary image frame, e.g. "4 / 5". */
  aspect: string;
  priceCents?: number | null;
  currency: "usd";
  status: Status;
  unique: boolean;
  featured: boolean;
  order: number;
  shipping?: string;
  tags: string[];
  nft?: NftDetail;
  video?: VideoDetail;
}

export interface Collection {
  slug: string;
  title: string;
  lede: string;
  body: string;
  categories: Category[];
  order: number;
}

const artworkImageSchema = z.object({
  url: z.string().min(1),
  alt: z.string().min(1),
});

const nftSchema = z.object({
  chain: z.enum(["ethereum", "polygon", "base"]),
  contract: z.string().optional(),
  tokenId: z.string().optional(),
  openseaUrl: z.string().url().optional(),
  mintedYear: z.number().int().optional(),
  edition: z.string().optional(),
});

const videoSchema = z.object({
  provider: z.enum(["youtube", "vimeo"]),
  id: z.string(),
  poster: z.string().optional(),
  duration: z.string().optional(),
});

export const artworkSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be kebab-case"),
  title: z.string().min(1),
  year: z.number().int().min(1900).max(2100),
  category: z.enum(CATEGORIES),
  collection: z.string().optional(),
  medium: z.string().min(1),
  dimensions: z.string().optional(),
  edition: z.string().optional(),
  description: z.string().min(1),
  images: z.array(artworkImageSchema).min(1),
  /** Display aspect ratio for the image frame, e.g. "4 / 5". */
  aspect: z.string().default("4 / 5"),
  priceCents: z.number().int().nonnegative().nullable().optional(),
  currency: z.literal("usd").default("usd"),
  status: z.enum(STATUSES),
  /** One-of-one pieces are marked sold by the checkout webhook. */
  unique: z.boolean().default(true),
  featured: z.boolean().default(false),
  order: z.number().int().default(100),
  shipping: z.string().optional(),
  tags: z.array(z.string()).default([]),
  nft: nftSchema.optional(),
  video: videoSchema.optional(),
});

export const collectionSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be kebab-case"),
  title: z.string().min(1),
  lede: z.string().min(1),
  body: z.string().min(1),
  categories: z.array(z.enum(CATEGORIES)).default([]),
  order: z.number().int().default(100),
});

export const artworkListSchema = z.array(artworkSchema);
export const collectionListSchema = z.array(collectionSchema);

export type ArtworkInput = z.infer<typeof artworkSchema>;
export type CollectionInput = z.infer<typeof collectionSchema>;
