import { cookies } from "next/headers";
import { getAdminAuth } from "@/lib/firebase-admin";

/**
 * Studio (admin) sessions.
 *
 * The browser signs in with the Firebase JS SDK and posts the ID token to
 * /api/auth/session, which swaps it for an httpOnly session cookie so server
 * components can read it. Nothing in Firestore is readable from the client.
 */

export const SESSION_COOKIE = "studio_session";
export const SESSION_MAX_AGE_MS = 1000 * 60 * 60 * 24 * 5; // 5 days

export interface AdminSession {
  uid: string;
  email: string;
}

export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string | undefined | null): boolean {
  if (!email) return false;
  const allowlist = adminEmails();
  if (allowlist.length === 0) return false;
  return allowlist.includes(email.toLowerCase());
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const auth = getAdminAuth();
  if (!auth) return null;

  const store = await cookies();
  const cookie = store.get(SESSION_COOKIE)?.value;
  if (!cookie) return null;

  try {
    const decoded = await auth.verifySessionCookie(cookie, true);
    if (!isAdminEmail(decoded.email)) return null;
    return { uid: decoded.uid, email: decoded.email ?? "" };
  } catch {
    return null;
  }
}

export async function requireAdminSession(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) throw new Error("Not authorised");
  return session;
}
