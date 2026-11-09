"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPrice } from "@/lib/format";
import type { Artwork } from "@/lib/types";

interface BuyPanelProps {
  artwork: Artwork;
  /** False when STRIPE_SECRET_KEY is missing — falls back to an inquiry. */
  checkoutEnabled: boolean;
}

export function BuyPanel({ artwork, checkoutEnabled }: BuyPanelProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const price = formatPrice(artwork.priceCents, artwork.currency);
  const available = artwork.status === "available";

  async function startCheckout() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slugs: [artwork.slug] }),
      });
      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        setError(data.error ?? "Checkout is unavailable right now.");
        setLoading(false);
        return;
      }
      window.location.assign(data.url);
    } catch {
      setError("Network error — please try again or email the studio.");
      setLoading(false);
    }
  }

  return (
    <div className="border border-line bg-[#fffdf9] p-6">
      <div className="flex items-baseline justify-between">
        <p className="eyebrow">Price</p>
        <p className="font-display text-2xl">{available ? price : "—"}</p>
      </div>

      <div className="rule my-5" />

      {available && artwork.priceCents ? (
        checkoutEnabled ? (
          <button
            type="button"
            onClick={startCheckout}
            disabled={loading}
            className="btn btn-primary w-full"
          >
            {loading ? "Opening checkout…" : `Acquire for ${price}`}
          </button>
        ) : (
          <Link
            href={`/contact?type=purchase&artwork=${artwork.slug}`}
            className="btn btn-primary w-full"
          >
            Inquire to purchase
          </Link>
        )
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-ink-soft">
            {artwork.status === "sold"
              ? "This piece is in a private collection. Related work and commissions are available."
              : "This work is held in the studio. Ask about availability or a related commission."}
          </p>
          <Link
            href={`/contact?type=commission&artwork=${artwork.slug}`}
            className="btn btn-quiet w-full"
          >
            Ask about this work
          </Link>
        </div>
      )}

      {artwork.nft?.openseaUrl ? (
        <a
          href={artwork.nft.openseaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-quiet mt-3 w-full"
        >
          View on OpenSea ↗
        </a>
      ) : null}

      {error ? (
        <p role="alert" className="mt-4 text-xs leading-relaxed text-mahogany">
          {error}
        </p>
      ) : null}

      <p className="mt-5 text-[0.7rem] leading-relaxed text-graphite">
        Secure checkout by Stripe. {artwork.unique ? "One of one — " : ""}
        {artwork.shipping ??
          "Shipping and crating quoted at checkout for originals."}
      </p>
    </div>
  );
}
