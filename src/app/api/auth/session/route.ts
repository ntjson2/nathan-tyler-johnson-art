import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE_MS,
  isAdminEmail,
} from "@/lib/auth";
import { getAdminAuth } from "@/lib/firebase-admin";
import { firstIssue, sessionSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Exchanges a Firebase ID token for an httpOnly session cookie.
 * The client SDK keeps the user signed in; this cookie is what server
 * components read.
 */
export async function POST(request: Request) {
  const auth = getAdminAuth();
  if (!auth) {
    return NextResponse.json(
      { error: "Firebase admin credentials are not configured." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = sessionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: firstIssue(parsed.error) },
      { status: 400 },
    );
  }

  try {
    const decoded = await auth.verifyIdToken(parsed.data.idToken);

    if (!isAdminEmail(decoded.email)) {
      return NextResponse.json(
        { error: "This account is not on the studio allowlist (ADMIN_EMAILS)." },
        { status: 403 },
      );
    }

    const sessionCookie = await auth.createSessionCookie(parsed.data.idToken, {
      expiresIn: SESSION_MAX_AGE_MS,
    });

    const store = await cookies();
    store.set(SESSION_COOKIE, sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MAX_AGE_MS / 1000,
    });

    return NextResponse.json({ ok: true, email: decoded.email });
  } catch (error) {
    console.error("[auth] session exchange failed", error);
    return NextResponse.json(
      { error: "Could not verify that sign-in. Try again." },
      { status: 401 },
    );
  }
}

export async function DELETE() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  return NextResponse.json({ ok: true });
}
