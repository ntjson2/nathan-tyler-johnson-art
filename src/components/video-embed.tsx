import { ArtworkImage } from "@/components/artwork-image";
import type { VideoDetail } from "@/lib/types";

/**
 * Click-to-load is deliberately avoided: a lazy iframe is one request, and the
 * poster keeps the page visually intact while it loads. If the catalog has no
 * provider id yet (pre-publication), a poster card is shown instead of a
 * broken embed.
 */
export function VideoEmbed({
  video,
  title,
  poster,
  posterAlt,
  aspect = "16 / 9",
}: {
  video: VideoDetail;
  title: string;
  poster: string;
  posterAlt: string;
  aspect?: string;
}) {
  const hasVideo = video.id.trim().length > 0;

  if (!hasVideo) {
    return (
      <div className="relative">
        <ArtworkImage src={poster} alt={posterAlt} aspect={aspect} sizes="100vw" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/45 text-center">
          <p className="font-display text-xl text-paper">{title}</p>
          <p className="px-6 text-xs uppercase tracking-[0.18em] text-paper/80">
            {video.duration ? `${video.duration} · ` : ""}Screening link on request
          </p>
        </div>
      </div>
    );
  }

  const src =
    video.provider === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${video.id}?rel=0&modestbranding=1`
      : `https://player.vimeo.com/video/${video.id}?dnt=1`;

  return (
    <div className="art-frame" style={{ aspectRatio: aspect }}>
      <iframe
        src={src}
        title={`${title} — video`}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    </div>
  );
}
