import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtworkCard } from "@/components/artwork-card";
import { ArtworkImage } from "@/components/artwork-image";
import { BuyPanel } from "@/components/buy-panel";
import { VideoEmbed } from "@/components/video-embed";
import { statusLabel } from "@/lib/catalog";
import { getArtwork, getArtworks } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";
import { isStripeConfigured } from "@/lib/stripe";
import { CATEGORY_LABELS } from "@/lib/types";

export const revalidate = 300;

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const artworks = await getArtworks();
  return artworks.map((artwork) => ({ slug: artwork.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const artwork = await getArtwork(slug);
  if (!artwork) return { title: "Work not found" };

  return {
    title: artwork.title,
    description: artwork.description.slice(0, 180),
    alternates: { canonical: `/work/${artwork.slug}` },
    openGraph: {
      type: "article",
      title: artwork.title,
      description: artwork.description.slice(0, 180),
      url: `${site.url}/work/${artwork.slug}`,
      images: [{ url: artwork.images[0]!.url, alt: artwork.images[0]!.alt }],
    },
  };
}

export default async function ArtworkPage({ params }: PageProps) {
  const { slug } = await params;
  const [artwork, all] = await Promise.all([getArtwork(slug), getArtworks()]);
  if (!artwork) notFound();

  const related = all
    .filter(
      (candidate) =>
        candidate.slug !== artwork.slug &&
        (candidate.collection === artwork.collection ||
          candidate.category === artwork.category),
    )
    .slice(0, 3);

  const price = formatPrice(artwork.priceCents, artwork.currency);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: artwork.title,
    creator: { "@type": "Person", name: site.name, url: site.url },
    dateCreated: String(artwork.year),
    artMedium: artwork.medium,
    artform: CATEGORY_LABELS[artwork.category],
    description: artwork.description,
    image: `${site.url}${artwork.images[0]!.url}`,
    url: `${site.url}/work/${artwork.slug}`,
    ...(artwork.dimensions ? { size: artwork.dimensions } : {}),
    ...(artwork.priceCents
      ? {
          offers: {
            "@type": "Offer",
            price: (artwork.priceCents / 100).toFixed(2),
            priceCurrency: artwork.currency.toUpperCase(),
            availability:
              artwork.status === "available"
                ? "https://schema.org/InStock"
                : "https://schema.org/SoldOut",
            url: `${site.url}/work/${artwork.slug}`,
          },
        }
      : {}),
  };

  return (
    <div className="container-page pt-8 pb-8 md:pt-12">
      <nav aria-label="Breadcrumb" className="text-xs text-graphite">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/work" className="link-quiet hover:text-ink">
              Work
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={`/work?category=${artwork.category}`}
              className="link-quiet hover:text-ink"
            >
              {CATEGORY_LABELS[artwork.category]}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink">{artwork.title}</li>
        </ol>
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* ------------------------------------------------------- images */}
        <div className="space-y-6">
          {artwork.images.map((image, index) => (
            <ArtworkImage
              key={image.url}
              src={image.url}
              alt={image.alt}
              aspect={artwork.aspect}
              priority={index === 0}
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
          ))}

          {artwork.video ? (
            <div className="pt-2">
              <p className="eyebrow mb-3">Video</p>
              <VideoEmbed
                video={artwork.video}
                title={artwork.title}
                poster={artwork.video.poster ?? artwork.images[0]!.url}
                posterAlt={artwork.images[0]!.alt}
                aspect={artwork.aspect}
              />
            </div>
          ) : null}
        </div>

        {/* -------------------------------------------------------- details */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">
            {CATEGORY_LABELS[artwork.category]} · {artwork.year}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2rem,4.2vw,3rem)]">
            {artwork.title}
          </h1>
          <p className="mt-3 text-sm text-ink-soft">{artwork.medium}</p>

          <p className="prose-gallery mt-6">{artwork.description}</p>

          <dl className="mt-8 space-y-2 border-t border-line pt-6 text-sm">
            {artwork.dimensions ? (
              <div className="flex justify-between gap-6">
                <dt className="text-graphite">Dimensions</dt>
                <dd className="text-right">{artwork.dimensions}</dd>
              </div>
            ) : null}
            {artwork.edition ? (
              <div className="flex justify-between gap-6">
                <dt className="text-graphite">Edition</dt>
                <dd className="text-right">{artwork.edition}</dd>
              </div>
            ) : null}
            <div className="flex justify-between gap-6">
              <dt className="text-graphite">Status</dt>
              <dd className="text-right">{statusLabel(artwork.status)}</dd>
            </div>
            {artwork.nft ? (
              <div className="flex justify-between gap-6">
                <dt className="text-graphite">Chain</dt>
                <dd className="text-right capitalize">{artwork.nft.chain}</dd>
              </div>
            ) : null}
            {artwork.status === "available" ? (
              <div className="flex justify-between gap-6">
                <dt className="text-graphite">Price</dt>
                <dd className="text-right">{price}</dd>
              </div>
            ) : null}
          </dl>

          <div className="mt-8">
            <BuyPanel
              artwork={artwork}
              checkoutEnabled={isStripeConfigured()}
            />
          </div>

          {artwork.tags.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-2">
              {artwork.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-line px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.14em] text-graphite"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-20 border-t border-line pt-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl md:text-3xl">Related work</h2>
            <Link
              href={`/work?category=${artwork.category}`}
              className="link-quiet text-sm text-ink-soft"
            >
              More {CATEGORY_LABELS[artwork.category].toLowerCase()} →
            </Link>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((candidate) => (
              <ArtworkCard key={candidate.slug} artwork={candidate} compact />
            ))}
          </div>
        </section>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}

