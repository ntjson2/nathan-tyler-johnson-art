import Link from "next/link";
import { ArtworkImage } from "@/components/artwork-image";
import { formatPrice } from "@/lib/format";
import type { Artwork } from "@/lib/types";

interface ArtworkCardProps {
  artwork: Artwork;
  priority?: boolean;
  sizes?: string;
  /** Hide the medium line on dense grids. */
  compact?: boolean;
}

export function ArtworkCard({
  artwork,
  priority = false,
  sizes,
  compact = false,
}: ArtworkCardProps) {
  const sold = artwork.status === "sold";
  const price = formatPrice(artwork.priceCents, artwork.currency);

  return (
    <Link href={`/work/${artwork.slug}`} className="art-card group block">
      <ArtworkImage
        src={artwork.images[0]!.url}
        alt={artwork.images[0]!.alt}
        aspect={artwork.aspect}
        priority={priority}
        sizes={sizes}
      />
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-[1.35rem] leading-tight group-hover:text-mahogany">
            {artwork.title}
          </h3>
          {!compact && (
            <p className="mt-1 text-xs leading-relaxed text-graphite">
              {artwork.medium}
            </p>
          )}
        </div>
        <p className="shrink-0 pt-1 text-right text-xs uppercase tracking-[0.14em] text-graphite">
          {sold ? "Sold" : price}
        </p>
      </div>
    </Link>
  );
}
