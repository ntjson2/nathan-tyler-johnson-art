#!/usr/bin/env node
/**
 * Copies the JSON catalog into Firestore so the studio can edit it live.
 *
 *   npm run seed              # write artworks + collections
 *   npm run seed -- --dry     # print what would be written, touch nothing
 *
 * Documents are keyed by slug (content.ts reads `doc.id` as the slug), so
 * re-running is safe: it upserts. Orders and inquiries are never touched.
 *
 * Credentials come from .env.local (read below) or the shell:
 *   FIREBASE_SERVICE_ACCOUNT_KEY=<json or base64>   (preferred)
 *   GOOGLE_APPLICATION_CREDENTIALS=/path/key.json
 */
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { initFirestore } from "./lib/firebase-admin.mjs";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dryRun = process.argv.includes("--dry");

async function main() {
  const artworks = await readJson(join(root, "src", "content", "artworks.json"));
  const collections = await readJson(
    join(root, "src", "content", "collections.json"),
  );

  const db = await initFirestore();
  if (!db) {
    console.error(
      "[seed] No Firebase credentials found.\n" +
        "       Set FIREBASE_SERVICE_ACCOUNT_KEY in .env.local (see .env.example).\n" +
        "       Nothing was written.",
    );
    process.exitCode = 1;
    return;
  }

  const plan = [
    { collection: "artworks", docs: artworks },
    { collection: "collections", docs: collections },
  ];

  for (const { collection, docs } of plan) {
    console.log(`[seed] ${collection}: ${docs.length} document(s)`);
    if (dryRun) {
      for (const doc of docs) console.log(`       - ${doc.slug}`);
      continue;
    }
    let batch = db.batch();
    let pending = 0;
    for (const doc of docs) {
      if (!doc.slug) {
        console.warn(`[seed] skipping a ${collection} entry with no slug`);
        continue;
      }
      const { slug, ...data } = doc;
      batch.set(
        db.collection(collection).doc(slug),
        { ...data, seededAt: new Date() },
        { merge: true },
      );
      pending += 1;
      // Firestore allows 500 writes per batch; stay well under it.
      if (pending === 400) {
        await batch.commit();
        batch = db.batch();
        pending = 0;
      }
    }
    if (pending > 0) await batch.commit();
    console.log(`[seed] ${collection}: committed`);
  }

  console.log(
    dryRun
      ? "[seed] dry run complete — nothing written"
      : "[seed] done. Visit /studio or redeploy; pages revalidate every 5 minutes.",
  );
}

async function readJson(path) {
  const raw = await readFile(path, "utf8");
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) throw new Error(`${path} must contain an array`);
  return parsed;
}

main().catch((error) => {
  console.error("[seed] failed", error);
  process.exitCode = 1;
});
