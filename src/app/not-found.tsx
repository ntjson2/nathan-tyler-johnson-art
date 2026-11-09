import Link from "next/link";
import { ArtworkImage } from "@/components/artwork-image";
import { getArtworks } from "@/lib/content";

export default async function NotFound() {
  const artworks = await getArtworks();
  const suggestion = artworks.find((artwork) => artwork.featured) ?? artworks[0];

  return (
    <div className="container-page grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_0.8fr] lg:items-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-3 font-display text-[clamp(2.2rem,5vw,3.5rem)]">
          This wall is empty.
        </h1>
        <p className="prose-gallery mt-4">
          The page you asked for is not here — it may have sold, moved, or never
          existed. The work is the best place to start again.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/work" className="btn btn-primary">
            View the work
          </Link>
          <Link href="/" className="btn btn-quiet">
            Back home
          </Link>
        </div>
      </div>

      {suggestion ? (
        <Link href={`/work/${suggestion.slug}`} className="art-card block">
          <ArtworkImage
            src={suggestion.images[0]!.url}
            alt={suggestion.images[0]!.alt}
            aspect="4 / 5"
            sizes="(min-width: 1024px) 34vw, 100vw"
          />
          <p className="mt-3 text-xs text-graphite">
            {suggestion.title} — {suggestion.medium}
          </p>
        </Link>
      ) : null}
    </div>
  );
}
