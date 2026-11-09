import { NextResponse } from "next/server";
import { isPurchasable } from "@/lib/catalog";
import { getArtwork } from "@/lib/content";
import { site } from "@/lib/site";
import {
  automaticTaxEnabled,
  getStripe,
  shippingCountries,
} from "@/lib/stripe";
import { checkoutSchema, firstIssue } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Creates a Stripe Checkout Session for one or more catalog slugs.
 *
 * Prices come from the server-side catalog, never from the client — the only
 * thing the browser sends is which slugs to buy.
 */
export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      {
        error:
          "Checkout isn't live yet. Send an inquiry and the studio will invoice you directly.",
      },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: firstIssue(parsed.error) },
      { status: 400 },
    );
  }

  const slugs = [...new Set(parsed.data.slugs)];
  const artworks = [];

  for (const slug of slugs) {
    const artwork = await getArtwork(slug);
    if (!artwork) {
      return NextResponse.json(
        { error: `We couldn't find "${slug}" in the catalog.` },
        { status: 404 },
      );
    }
    if (!isPurchasable(artwork)) {
      return NextResponse.json(
        { error: `"${artwork.title}" is no longer available.` },
        { status: 409 },
      );
    }
    artworks.push(artwork);
  }

  // Only physical work needs a shipping address collected.
  const requiresShipping = artworks.some(
    (artwork) => artwork.category !== "nft" && artwork.category !== "video",
  );

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: artworks.map((artwork) => ({
        quantity: 1,
        price_data: {
          currency: artwork.currency,
          unit_amount: artwork.priceCents!,
          product_data: {
            name: artwork.title,
            description: [artwork.medium, artwork.year, artwork.dimensions]
              .filter(Boolean)
              .join(" · "),
            metadata: { slug: artwork.slug },
          },
        },
      })),
      metadata: {
        slugs: artworks.map((artwork) => artwork.slug).join(","),
      },
      payment_intent_data: {
        metadata: {
          slugs: artworks.map((artwork) => artwork.slug).join(","),
        },
      },
      allow_promotion_codes: true,
      billing_address_collection: "auto",
      ...(requiresShipping
        ? {
            shipping_address_collection: {
              allowed_countries: shippingCountries(),
            },
          }
        : {}),
      ...(automaticTaxEnabled() ? { automatic_tax: { enabled: true } } : {}),
      success_url: `${site.url}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site.url}/work/${artworks[0]!.slug}?checkout=canceled`,
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Stripe did not return a checkout URL." },
        { status: 502 },
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[checkout] failed to create session", error);
    return NextResponse.json(
      { error: "Checkout failed to start. Please try again in a moment." },
      { status: 500 },
    );
  }
}
