import type Stripe from "stripe";
import { getArtwork, markArtworksSold, recordOrder } from "@/lib/content";
import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Stripe webhook. The only place that marks work as sold — never the browser.
 *
 * Local testing:
 *   stripe listen --forward-to localhost:3000/api/stripe/webhook
 */
export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim();

  if (!stripe || !secret) {
    return new Response("Stripe webhook is not configured.", { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return new Response("Missing stripe-signature header.", { status: 400 });
  }

  const payload = await request.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, secret);
  } catch (error) {
    console.error("[stripe] invalid webhook signature", error);
    return new Response("Invalid signature.", { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded": {
        await handlePaidSession(event.data.object as Stripe.Checkout.Session);
        break;
      }
      default:
        // Everything else is acknowledged and ignored.
        break;
    }
  } catch (error) {
    console.error(`[stripe] handler failed for ${event.type}`, error);
    // Non-2xx makes Stripe retry with backoff.
    return new Response("Handler error.", { status: 500 });
  }

  return Response.json({ received: true });
}

async function handlePaidSession(session: Stripe.Checkout.Session) {
  const slugs = (session.metadata?.slugs ?? "")
    .split(",")
    .map((slug) => slug.trim())
    .filter(Boolean);

  const items = [];
  const soldSlugs: string[] = [];

  for (const slug of slugs) {
    const artwork = await getArtwork(slug);
    if (!artwork) continue;
    items.push({
      slug: artwork.slug,
      title: artwork.title,
      amountCents: artwork.priceCents ?? 0,
    });
    // Multiples and editions stay on sale; one-of-one pieces are marked sold.
    if (artwork.unique) soldSlugs.push(artwork.slug);
  }

  const isPaid = session.payment_status === "paid";
  if (isPaid) {
    await markArtworksSold(soldSlugs);
  }

  await recordOrder({
    id: session.id,
    email: session.customer_details?.email ?? null,
    name: session.customer_details?.name ?? null,
    amountTotal: session.amount_total ?? 0,
    currency: session.currency ?? "usd",
    items,
    status: isPaid ? "paid" : session.payment_status,
    createdAt: new Date(),
  });
}
