import Image from "next/image";
import { classNames } from "@/lib/format";

interface ArtworkImageProps {
  src: string;
  alt: string;
  /** CSS aspect-ratio such as "4 / 5". */
  aspect?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imgClassName?: string;
}

/**
 * Framed image with a stable aspect ratio (no layout shift, no need to store
 * pixel dimensions in the catalog).
 */
export function ArtworkImage({
  src,
  alt,
  aspect = "4 / 5",
  priority = false,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className,
  imgClassName,
}: ArtworkImageProps) {
  return (
    <div
      className={classNames("art-frame", className)}
      style={{ aspectRatio: aspect }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={classNames("object-cover", imgClassName)}
      />
    </div>
  );
}
