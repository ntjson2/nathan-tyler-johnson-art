/** Formatting helpers shared by server and client components. */

/** 140000 -> "$1,400" ; null/undefined -> "Inquire" */
export function formatPrice(
  cents: number | null | undefined,
  currency = "usd",
): string {
  if (cents === null || cents === undefined || cents <= 0) return "Inquire";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
    maximumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}

/** Stripe / Firestore dates arrive as Timestamp | string | Date | number. */
export function formatDate(value: unknown): string {
  const date = toDate(value);
  if (!date) return "—";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function toDate(value: unknown): Date | null {
  if (!value) return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value === "number") {
    const fromNumber = new Date(value);
    return Number.isNaN(fromNumber.getTime()) ? null : fromNumber;
  }
  if (typeof value === "string") {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }
  // Firestore Timestamp
  if (
    typeof value === "object" &&
    value !== null &&
    "toDate" in value &&
    typeof (value as { toDate: unknown }).toDate === "function"
  ) {
    return (value as { toDate: () => Date }).toDate();
  }
  // Firestore Timestamp serialized as {_seconds,_nanoseconds}
  if (typeof value === "object" && value !== null && "_seconds" in value) {
    const seconds = (value as { _seconds: number })._seconds;
    return new Date(seconds * 1000);
  }
  return null;
}

/** "Hollow Ridge" -> "hollow-ridge" (used for client-side slug suggestions). */
export function slugify(input: string): string {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function classNames(
  ...values: Array<string | false | null | undefined>
): string {
  return values.filter(Boolean).join(" ");
}
