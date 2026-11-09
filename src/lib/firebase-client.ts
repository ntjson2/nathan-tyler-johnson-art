"use client";

import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

/**
 * Firebase *client* SDK — only loaded by the studio sign-in component.
 *
 * Nothing about the catalog is read from the browser: this exists purely to
 * obtain an ID token that /api/auth/session swaps for an httpOnly cookie.
 */
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export function isClientAuthConfigured(): boolean {
  return Boolean(config.apiKey && config.projectId);
}

export function getClientAuth(): Auth {
  if (!isClientAuthConfigured()) {
    throw new Error(
      "Firebase client config is missing (NEXT_PUBLIC_FIREBASE_API_KEY / NEXT_PUBLIC_FIREBASE_PROJECT_ID).",
    );
  }
  const app: FirebaseApp = getApps()[0] ?? initializeApp(config);
  return getAuth(app);
}
