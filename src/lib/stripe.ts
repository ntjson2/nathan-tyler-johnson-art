import Stripe from "stripe";

/**
 * Stripe is created lazily so the app boots without keys (the buy buttons
 * fall back to "inquire" instead of erroring).
 */
let cached: Stripe | null = null;

export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) return null;
  if (!cached) {
    cached = new Stripe(key, {
      appInfo: { name: "nathan-tyler-johnson-art", version: "1.0.0" },
    });
  }
  return cached;
}

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY?.trim());
}

export function shippingCountries(): Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[] {
  const raw = process.env.STRIPE_SHIPPING_COUNTRIES ?? "US,CA";
  const codes = raw
    .split(",")
    .map((code) => code.trim().toUpperCase())
    .filter(Boolean);
  return (codes.length ? codes : ["US", "CA"]) as Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[];
}

export function automaticTaxEnabled(): boolean {
  return process.env.STRIPE_AUTOMATIC_TAX === "true";
}
