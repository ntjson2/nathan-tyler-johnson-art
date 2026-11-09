import {
  applicationDefault,
  cert,
  getApps,
  initializeApp,
  type App,
} from "firebase-admin/app";
import { getAuth, type Auth } from "firebase-admin/auth";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

/**
 * Firebase Admin (server only).
 *
 * Everything is optional: when no credentials are present the site falls back
 * to the JSON catalog in src/content and the API routes degrade gracefully
 * (checkout still works, inquiries are logged instead of stored). That means
 * `npm run dev` works on a fresh clone with no Google Cloud project.
 */

type ServiceAccount = {
  projectId?: string;
  clientEmail?: string;
  privateKey?: string;
};

function parseServiceAccount(raw: string): ServiceAccount | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const candidates = [trimmed];
  // Base64-encoded JSON is friendlier for env vars that hate newlines.
  if (!trimmed.startsWith("{")) {
    try {
      candidates.push(Buffer.from(trimmed, "base64").toString("utf8"));
    } catch {
      /* not base64 */
    }
  }

  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate) as ServiceAccount;
      if (parsed.projectId && parsed.clientEmail && parsed.privateKey) {
        return {
          ...parsed,
          // Escaped newlines survive copy/paste into dashboards.
          privateKey: parsed.privateKey.replace(/\\n/g, "\n"),
        };
      }
    } catch {
      /* try the next candidate */
    }
  }
  return null;
}

function createApp(): App | null {
  const existing = getApps();
  if (existing.length > 0) return existing[0]!;

  const rawKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  const serviceAccount = rawKey ? parseServiceAccount(rawKey) : null;

  try {
    if (serviceAccount) {
      return initializeApp({
        credential: cert({
          projectId: serviceAccount.projectId!,
          clientEmail: serviceAccount.clientEmail!,
          privateKey: serviceAccount.privateKey!,
        }),
      });
    }
    if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
      return initializeApp({ credential: applicationDefault() });
    }
  } catch (error) {
    console.error("[firebase] failed to initialise admin app", error);
    return null;
  }
  return null;
}

export function getFirebaseApp(): App | null {
  return createApp();
}

export function getDb(): Firestore | null {
  const app = getFirebaseApp();
  if (!app) return null;
  try {
    return getFirestore(app);
  } catch (error) {
    console.error("[firebase] failed to get Firestore", error);
    return null;
  }
}

export function getAdminAuth(): Auth | null {
  const app = getFirebaseApp();
  if (!app) return null;
  try {
    return getAuth(app);
  } catch (error) {
    console.error("[firebase] failed to get Auth", error);
    return null;
  }
}

export function isFirebaseConfigured(): boolean {
  return Boolean(
    process.env.FIREBASE_SERVICE_ACCOUNT_KEY ||
      process.env.GOOGLE_APPLICATION_CREDENTIALS,
  );
}

export function firebaseClientConfig() {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!apiKey || !projectId) return null;
  return {
    apiKey,
    authDomain:
      process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? `${projectId}.firebaseapp.com`,
    projectId,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? "",
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? "",
  };
}
