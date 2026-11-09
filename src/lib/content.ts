import artworksJson from "@/content/artworks.json";
import collectionsJson from "@/content/collections.json";
import { sortArtworks } from "@/lib/catalog";
import { getDb, isFirebaseConfigured } from "@/lib/firebase-admin";
import {
  artworkListSchema,
  artworkSchema,
  collectionListSchema,
  collectionSchema,
  type Artwork,
  type Collection,
} from "@/lib/types";
import type { InquiryType } from "@/lib/validation";

/**
 * Data access layer.
 *
 * Source of truth is Firestore when credentials are configured, otherwise the
 * JSON catalog in src/content. Everything below returns plain objects, so pages
 * do not care which one they are reading.
 */

export const ARTWORKS = "artworks";
export const COLLECTIONS = "collections";
export const ORDERS = "orders";
export const INQUIRIES = "inquiries";

function loadLocal(): { artworks: Artwork[]; collections: Collection[] } {
  const artworksResult = artworkListSchema.safeParse(artworksJson);
  if (!artworksResult.success) {
    throw new Error(
      `src/content/artworks.json is invalid: ${artworksResult.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join("; ")}`,
    );
  }
  const collectionsResult = collectionListSchema.safeParse(collectionsJson);
  if (!collectionsResult.success) {
    throw new Error(
      `src/content/collections.json is invalid: ${collectionsResult.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join("; ")}`,
    );
  }
  return {
    artworks: sortArtworks(artworksResult.data as Artwork[]),
    collections: (collectionsResult.data as Collection[]).sort(
      (a, b) => a.order - b.order,
    ),
  };
}

let localCache: { artworks: Artwork[]; collections: Collection[] } | null = null;

export function localCatalog() {
  if (!localCache) localCache = loadLocal();
  return localCache;
}

export function catalogSource(): "firestore" | "local" {
  return isFirebaseConfigured() ? "firestore" : "local";
}

export async function getArtworks(): Promise<Artwork[]> {
  const db = getDb();
  if (!db) return localCatalog().artworks;

  try {
    const snapshot = await db.collection(ARTWORKS).get();
    if (snapshot.empty) return localCatalog().artworks;

    const parsed: Artwork[] = [];
    for (const doc of snapshot.docs) {
      const result = artworkSchema.safeParse({ ...doc.data(), slug: doc.id });
      if (result.success) {
        parsed.push(result.data as Artwork);
      } else {
        console.error(
          `[content] skipping invalid artwork "${doc.id}"`,
          result.error.issues,
        );
      }
    }
    if (parsed.length === 0) return localCatalog().artworks;
    return sortArtworks(parsed);
  } catch (error) {
    console.error("[content] Firestore read failed, using local catalog", error);
    return localCatalog().artworks;
  }
}

export async function getArtwork(slug: string): Promise<Artwork | null> {
  const db = getDb();
  if (db) {
    try {
      const doc = await db.collection(ARTWORKS).doc(slug).get();
      if (doc.exists) {
        const result = artworkSchema.safeParse({ ...doc.data(), slug });
        if (result.success) return result.data as Artwork;
      }
    } catch (error) {
      console.error("[content] Firestore artwork read failed", error);
    }
  }
  return localCatalog().artworks.find((artwork) => artwork.slug === slug) ?? null;
}

export async function getCollections(): Promise<Collection[]> {
  const db = getDb();
  if (!db) return localCatalog().collections;

  try {
    const snapshot = await db.collection(COLLECTIONS).get();
    if (snapshot.empty) return localCatalog().collections;
    const parsed: Collection[] = [];
    for (const doc of snapshot.docs) {
      const result = collectionSchema.safeParse({ ...doc.data(), slug: doc.id });
      if (result.success) parsed.push(result.data as Collection);
    }
    if (parsed.length === 0) return localCatalog().collections;
    return parsed.sort((a, b) => a.order - b.order);
  } catch (error) {
    console.error("[content] Firestore collection read failed", error);
    return localCatalog().collections;
  }
}

export async function getCollection(slug: string): Promise<Collection | null> {
  const collections = await getCollections();
  return collections.find((collection) => collection.slug === slug) ?? null;
}


/* -------------------------------------------------------------------------- */
/* Writes: checkout, webhook, inquiries                                       */
/* -------------------------------------------------------------------------- */

export interface OrderLine {
  slug: string;
  title: string;
  amountCents: number;
}

export interface OrderRecord {
  id: string;
  email: string | null;
  name: string | null;
  amountTotal: number;
  currency: string;
  items: OrderLine[];
  status: string;
  createdAt: unknown;
}

export async function recordOrder(order: OrderRecord): Promise<void> {
  const db = getDb();
  if (!db) {
    console.info("[content] Firestore not configured — order not persisted", order);
    return;
  }
  await db.collection(ORDERS).doc(order.id).set(order, { merge: true });
}

export async function markArtworksSold(slugs: string[]): Promise<void> {
  const db = getDb();
  if (!db || slugs.length === 0) return;
  const batch = db.batch();
  for (const slug of slugs) {
    batch.set(
      db.collection(ARTWORKS).doc(slug),
      { status: "sold", soldAt: new Date() },
      { merge: true },
    );
  }
  await batch.commit();
}

export async function listOrders(limit = 50): Promise<OrderRecord[]> {
  const db = getDb();
  if (!db) return [];
  const snapshot = await db
    .collection(ORDERS)
    .orderBy("createdAt", "desc")
    .limit(limit)
    .get();
  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      email: (data.email as string) ?? null,
      name: (data.name as string) ?? null,
      amountTotal: (data.amountTotal as number) ?? 0,
      currency: (data.currency as string) ?? "usd",
      items: (data.items as OrderLine[]) ?? [],
      status: (data.status as string) ?? "unknown",
      createdAt: data.createdAt ?? null,
    };
  });
}

export interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  type: InquiryType | string;
  message: string;
  artworkSlug?: string | null;
  createdAt: unknown;
}

export async function createInquiry(
  input: Omit<InquiryRecord, "id" | "createdAt">,
): Promise<boolean> {
  const db = getDb();
  const payload = { ...input, createdAt: new Date(), handled: false };
  if (!db) {
    console.info("[content] Firestore not configured — inquiry logged", payload);
    return false;
  }
  await db.collection(INQUIRIES).add(payload);
  return true;
}

export async function listInquiries(limit = 50): Promise<InquiryRecord[]> {
  const db = getDb();
  if (!db) return [];
  const snapshot = await db
    .collection(INQUIRIES)
    .orderBy("createdAt", "desc")
    .limit(limit)
    .get();
  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      name: (data.name as string) ?? "",
      email: (data.email as string) ?? "",
      type: (data.type as string) ?? "other",
      message: (data.message as string) ?? "",
      artworkSlug: (data.artworkSlug as string) ?? null,
      createdAt: data.createdAt ?? null,
    };
  });
}
