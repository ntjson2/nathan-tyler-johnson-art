import { NextResponse } from "next/server";
import { createInquiry } from "@/lib/content";
import { firstIssue, inquirySchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Very small in-memory rate limiter. Good enough for a single-instance
 * deployment; on Vercel each lambda has its own memory, so treat this as a
 * speed bump rather than a wall (add Cloudflare Turnstile or Upstash if the
 * form ever gets hammered).
 */
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 4;
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  if (rateLimited(clientKey(request))) {
    return NextResponse.json(
      { error: "Too many messages from this connection. Try again shortly." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: firstIssue(parsed.error) },
      { status: 400 },
    );
  }

  const { name, email, type, message, artworkSlug, company } = parsed.data;

  // Honeypot hit: answer 200 so scripts don't learn anything, store nothing.
  if (company && company.length > 0) {
    return NextResponse.json({ ok: true });
  }

  try {
    const stored = await createInquiry({
      name,
      email,
      type,
      message,
      artworkSlug: artworkSlug || null,
    });

    return NextResponse.json({
      ok: true,
      // Tells the client whether it is safe to promise a stored message.
      persisted: stored,
    });
  } catch (error) {
    console.error("[inquiries] failed to store inquiry", error);
    return NextResponse.json(
      {
        error:
          "The studio inbox failed to save that. Please email ntjson@gmail.com instead.",
      },
      { status: 500 },
    );
  }
}
