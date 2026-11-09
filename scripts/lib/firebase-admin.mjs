/**
 * Minimal Firebase Admin bootstrap for the scripts in this folder.
 *
 * The Next.js app configures the Admin SDK through src/lib/firebase-admin.ts;
 * scripts cannot import TypeScript, so the same parsing rules live here in ESM.
 */
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { applicationDefault, cert, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const root = dirname(dirname(dirname(fileURLToPath(import.meta.url))));

/** Reads .env.local / .env into process.env without overwriting real env vars. */
export async function loadEnv() {
  for (const file of [".env.local", ".env"]) {
    const path = join(root, file);
    if (!existsSync(path)) continue;
    const raw = await readFile(path, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const match = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
      if (!match) continue;
      const [, key, rawValue] = match;
      if (process.env[key] !== undefined) continue;
      let value = rawValue.trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      process.env[key] = value.replace(/\\n/g, "\n");
    }
  }
}

function parseServiceAccount(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const candidates = [trimmed];
  if (!trimmed.startsWith("{")) {
    candidates.push(Buffer.from(trimmed, "base64").toString("utf8"));
  }
  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate);
      if (parsed.projectId && parsed.clientEmail && parsed.privateKey) {
        return {
          projectId: parsed.projectId,
          clientEmail: parsed.clientEmail,
          privateKey: parsed.privateKey.replace(/\\n/g, "\n"),
        };
      }
    } catch {
      /* try the next candidate */
    }
  }
  return null;
}

/** Returns a Firestore handle, or null when no credentials are configured. */
export async function initFirestore() {
  await loadEnv();

  const rawKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  const serviceAccount = rawKey ? parseServiceAccount(rawKey) : null;

  let app;
  if (serviceAccount) {
    app = initializeApp({
      credential: cert(serviceAccount),
      projectId: serviceAccount.projectId,
    });
  } else if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    app = initializeApp({ credential: applicationDefault() });
  } else {
    return null;
  }

  return getFirestore(app);
}
