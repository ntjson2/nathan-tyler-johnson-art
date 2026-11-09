import type { Metadata } from "next";
import Link from "next/link";
import { SignOutButton } from "@/components/sign-out-button";
import { StudioLogin } from "@/components/studio-login";
import { getAdminSession } from "@/lib/auth";
import { statusLabel } from "@/lib/catalog";
import {
  catalogSource,
  getArtworks,
  listInquiries,
  listOrders,
} from "@/lib/content";
import { formatDate, formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Studio",
  robots: { index: false, follow: false },
};

export default async function StudioPage() {
  const session = await getAdminSession();

  if (!session) {
    return (
      <div className="container-page flex min-h-[70vh] items-center py-16">
        <div className="mx-auto grid w-full max-w-4xl gap-10 md:grid-cols-[1fr_0.9fr] md:items-center">
          <div>
            <p className="eyebrow">Private</p>
            <h1 className="mt-3 font-display text-[clamp(2rem,4.5vw,3rem)]">
              Studio dashboard
            </h1>
            <p className="prose-gallery mt-4">
              Orders, inquiries, and the status of every work in the catalog.
              Sign in with an allowlisted account — the allowlist lives in the{" "}
              <code className="text-ink">ADMIN_EMAILS</code> environment
              variable.
            </p>
            <p className="mt-6 text-xs text-graphite">
              Nothing here is public. The catalog and buyer data are never read
              from the browser.
            </p>
          </div>
          <StudioLogin />
        </div>
      </div>
    );
  }

  const [artworks, orders, inquiries] = await Promise.all([
    getArtworks(),
    listOrders(25),
    listInquiries(25),
  ]);

  const available = artworks.filter((artwork) => artwork.status === "available");
  const sold = artworks.filter((artwork) => artwork.status === "sold");
  const revenue = orders.reduce((total, order) => total + order.amountTotal, 0);
  const source = catalogSource();

  return (
    <div className="container-page pt-10 pb-16 md:pt-14">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="eyebrow">Signed in · {session.email}</p>
          <h1 className="mt-2 font-display text-[clamp(1.9rem,4vw,2.75rem)]">
            Studio dashboard
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/work" className="btn btn-quiet px-4 py-2">
            View site
          </Link>
          <SignOutButton />
        </div>
      </header>

      <p className="mt-4 border border-line bg-[#fffdf9] px-4 py-3 text-xs leading-relaxed text-ink-soft">
        Catalog source: <strong className="text-ink">{source}</strong>.{" "}
        {source === "local"
          ? "Firestore credentials are not configured, so orders and inquiries are logged to the server console instead of being stored. Set FIREBASE_SERVICE_ACCOUNT_KEY to switch over — run `npm run seed` afterwards to copy the JSON catalog into Firestore."
          : "Reads and writes go to Firestore. Marking a work sold here takes effect on the next revalidation (5 minutes) or immediately in the dashboard."}
      </p>

      <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Available", value: String(available.length) },
          { label: "Sold", value: String(sold.length) },
          { label: "Orders", value: String(orders.length) },
          { label: "Recorded revenue", value: formatPrice(revenue) },
        ].map((stat) => (
          <div key={stat.label} className="border border-line p-5">
            <dt className="eyebrow">{stat.label}</dt>
            <dd className="mt-2 font-display text-2xl">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-12">
        <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
          <h2 className="font-display text-2xl">Orders</h2>
          <p className="text-xs text-graphite">Last 25 · newest first</p>
        </div>

        {orders.length === 0 ? (
          <p className="mt-4 text-sm text-ink-soft">
            No orders recorded yet. Completed Stripe checkouts appear here once
            the webhook fires.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line text-[0.65rem] uppercase tracking-[0.16em] text-graphite">
                  <th className="py-3 pr-4 font-medium">Date</th>
                  <th className="py-3 pr-4 font-medium">Buyer</th>
                  <th className="py-3 pr-4 font-medium">Works</th>
                  <th className="py-3 pr-4 font-medium">Total</th>
                  <th className="py-3 pr-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-line/70 align-top">
                    <td className="py-3 pr-4 whitespace-nowrap text-ink-soft">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="py-3 pr-4">
                      <span className="block text-ink">{order.name ?? "—"}</span>
                      <span className="block text-xs text-graphite">
                        {order.email ?? "no email"}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-ink-soft">
                      {order.items.length === 0
                        ? "—"
                        : order.items
                            .map((item) => item.title)
                            .join(", ")}
                    </td>
                    <td className="py-3 pr-4 whitespace-nowrap">
                      {formatPrice(order.amountTotal, order.currency)}
                    </td>
                    <td className="py-3 pr-4 text-ink-soft">{order.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="mt-12">
        <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
          <h2 className="font-display text-2xl">Inquiries</h2>
          <p className="text-xs text-graphite">Last 25 · newest first</p>
        </div>

        {inquiries.length === 0 ? (
          <p className="mt-4 text-sm text-ink-soft">
            No inquiries yet. Messages from /contact and /commissions land here.
          </p>
        ) : (
          <ul className="mt-6 space-y-6">
            {inquiries.map((inquiry) => (
              <li key={inquiry.id} className="border border-line p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display text-lg">{inquiry.name}</p>
                  <p className="text-[0.65rem] uppercase tracking-[0.14em] text-graphite">
                    {inquiry.type} · {formatDate(inquiry.createdAt)}
                  </p>
                </div>
                <a
                  href={`mailto:${inquiry.email}`}
                  className="link-quiet mt-1 inline-block text-sm text-ink-soft"
                >
                  {inquiry.email}
                </a>
                {inquiry.artworkSlug ? (
                  <p className="mt-2 text-xs text-graphite">
                    Re:{" "}
                    <Link
                      href={`/work/${inquiry.artworkSlug}`}
                      className="link-quiet text-ink"
                    >
                      {inquiry.artworkSlug}
                    </Link>
                  </p>
                ) : null}
                <p className="mt-3 max-w-[80ch] whitespace-pre-line text-sm leading-relaxed text-ink-soft">
                  {inquiry.message}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-12">
        <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
          <h2 className="font-display text-2xl">Catalog status</h2>
          <Link href="/work" className="link-quiet text-sm text-ink-soft">
            Open the shop →
          </Link>
        </div>
        <ul className="mt-4 divide-y divide-line/70 text-sm">
          {artworks.map((artwork) => (
            <li
              key={artwork.slug}
              className="flex flex-wrap items-baseline justify-between gap-2 py-3"
            >
              <Link
                href={`/work/${artwork.slug}`}
                className="link-quiet font-display text-base hover:text-mahogany"
              >
                {artwork.title}
              </Link>
              <span className="flex items-center gap-4 text-xs text-graphite">
                <span>{artwork.category}</span>
                <span
                  className={
                    artwork.status === "available" ? "text-glass" : undefined
                  }
                >
                  {statusLabel(artwork.status)}
                </span>
                <span className="w-20 text-right">
                  {formatPrice(artwork.priceCents, artwork.currency)}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
