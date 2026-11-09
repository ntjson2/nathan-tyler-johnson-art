import Link from "next/link";
import { ArtworkCard } from "@/components/artwork-card";
import { ArtworkImage } from "@/components/artwork-image";
import { VideoEmbed } from "@/components/video-embed";
import { sortArtworks } from "@/lib/catalog";
import { getArtworks, getCollections } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";
import { CATEGORY_BLURBS, CATEGORY_LABELS } from "@/lib/types";

export const revalidate = 300;

const DISCIPLINES = [
  { category: "pencil", href: "/work?category=pencil" },
  { category: "ceramic", href: "/work?category=ceramic" },
  { category: "wood-glass", href: "/work?category=wood-glass" },
  { category: "nft", href: "/on-chain" },
  { category: "video", href: "/work?category=video" },
] as const;

export default async function HomePage() {
  const [artworks, collections] = await Promise.all([
    getArtworks(),
    getCollections(),
  ]);

  const sorted = sortArtworks(artworks);
  const featured = sorted.filter((artwork) => artwork.featured);
  const hero = featured[0] ?? sorted[0];
  const selected = (featured.length > 1 ? featured.slice(1) : sorted)
    .filter((artwork) => artwork.slug !== hero?.slug)
    .slice(0, 3);
  const videoWork = sorted.find((artwork) => artwork.category === "video");
  const nftWork = sorted.find((artwork) => artwork.category === "nft");
  const shelfWork = sorted.find(
    (artwork) =>
      artwork.category === "wood-glass" && artwork.status === "available",
  );
  const availableCount = sorted.filter(
    (artwork) => artwork.status === "available",
  ).length;

  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="border-b border-line">
        <div className="container-page grid items-end gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="rise">
            <p className="eyebrow">{site.location} · Studio practice</p>
            <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.02]">
              Drawing, clay, and mahogany shelving that holds light.
            </h1>
            <p className="prose-gallery mt-6">
              I work across graphite, stoneware, and furniture — and lately
              across video and on-chain editions too. The through-line is the
              same in every material: build the object until the light does the
              rest.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/work" className="btn btn-primary">
                View the work
              </Link>
              <Link href="/commissions" className="btn btn-ghost">
                Commission a shelf
              </Link>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6">
              <div>
                <dt className="eyebrow">Works</dt>
                <dd className="mt-2 font-display text-2xl">
                  {String(sorted.length).padStart(2, "0")}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Available</dt>
                <dd className="mt-2 font-display text-2xl">
                  {String(availableCount).padStart(2, "0")}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Media</dt>
                <dd className="mt-2 font-display text-2xl">
                  {String(DISCIPLINES.length).padStart(2, "0")}
                </dd>
              </div>
            </dl>
          </div>

          {hero ? (
            <div className="rise rise-2">
              <Link href={`/work/${hero.slug}`} className="art-card block">
                <ArtworkImage
                  src={hero.images[0]!.url}
                  alt={hero.images[0]!.alt}
                  aspect={hero.aspect}
                  priority
                  sizes="(min-width: 1024px) 44vw, 100vw"
                />
              </Link>
              <div className="mt-4 flex items-start justify-between gap-4 border-t border-line pt-4">
                <div>
                  <p className="font-display text-lg leading-tight">
                    {hero.title}
                  </p>
                  <p className="mt-1 text-xs text-graphite">
                    {hero.medium}, {hero.year}
                  </p>
                </div>
                <p className="text-right text-xs uppercase tracking-[0.14em] text-graphite">
                  {hero.status === "available"
                    ? formatPrice(hero.priceCents, hero.currency)
                    : "In collection"}
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* ------------------------------------------------------ selected work */}
      <section className="container-page py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="eyebrow">Selected</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">
              Recent work
            </h2>
          </div>
          <Link href="/work" className="link-quiet text-sm text-ink-soft">
            All works →
          </Link>
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {selected.map((artwork) => (
            <ArtworkCard key={artwork.slug} artwork={artwork} />
          ))}
        </div>
      </section>

      {/* --------------------------------------------------------- disciplines */}
      <section className="border-y border-line bg-paper-deep/50">
        <div className="container-page py-16 md:py-20">
          <p className="eyebrow">Materials</p>
          <h2 className="mt-3 max-w-[24ch] font-display text-3xl md:text-4xl">
            Five processes, one studio
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {DISCIPLINES.map((discipline) => (
              <Link
                key={discipline.category}
                href={discipline.href}
                className="group block border-t border-line pt-5"
              >
                <h3 className="font-display text-xl group-hover:text-mahogany">
                  {CATEGORY_LABELS[discipline.category]}
                </h3>
                <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-ink-soft">
                  {CATEGORY_BLURBS[discipline.category]}
                </p>
                <span className="mt-3 inline-block text-[0.7rem] uppercase tracking-[0.16em] text-graphite group-hover:text-mahogany">
                  See {CATEGORY_LABELS[discipline.category].toLowerCase()} →
                </span>
              </Link>
            ))}
            <Link
              href="/collections"
              className="group block border-t border-line pt-5"
            >
              <h3 className="font-display text-xl group-hover:text-mahogany">
                Collections
              </h3>
              <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-ink-soft">
                Bodies of work grouped by material and intent —{" "}
                {collections.length} collections, from graphite studies to
                laminated glass.
              </p>
              <span className="mt-3 inline-block text-[0.7rem] uppercase tracking-[0.16em] text-graphite group-hover:text-mahogany">
                Browse collections →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ on-chain */}
      {nftWork ? (
        <section className="container-page py-16 md:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Link href="/on-chain" className="art-card order-2 block lg:order-1">
              <ArtworkImage
                src={nftWork.images[0]!.url}
                alt={nftWork.images[0]!.alt}
                aspect={nftWork.aspect}
                sizes="(min-width: 1024px) 30vw, 60vw"
              />
            </Link>
            <div className="order-1 lg:order-2">
              <p className="eyebrow">On-chain</p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl">
                Digital work with provable provenance
              </h2>
              <p className="prose-gallery mt-5">
                The first piece I minted sold in 2022 and the series has grown
                since. Tokens are how a digital work travels without a crate —
                and how a physical piece keeps a record of ownership that
                outlives a paper certificate. Crypto is welcome; card checkout
                works too.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/on-chain" className="btn btn-primary">
                  See the on-chain work
                </Link>
                {nftWork.nft?.openseaUrl ? (
                  <a
                    href={nftWork.nft.openseaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-quiet"
                  >
                    OpenSea ↗
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* -------------------------------------------------------- commissions */}
      {shelfWork ? (
        <section className="border-y border-line bg-ink text-paper">
          <div className="container-page grid items-center gap-10 py-16 md:py-20 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="eyebrow text-paper/60">Commissions</p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl">
                Mahogany, cut for one wall
              </h2>
              <p className="mt-5 max-w-[52ch] text-sm leading-relaxed text-paper/75">
                Every Ledge starts with a photograph, a measurement, and an
                honest conversation about light. Solid mahogany, hand-cut
                colored glass laminated into the shelf edge, finished with oil
                and wax. Lead time is six to ten weeks.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/commissions"
                  className="btn bg-paper text-ink hover:bg-paper-deep"
                >
                  Commission details
                </Link>
                <Link
                  href={`/work/${shelfWork.slug}`}
                  className="btn border border-paper/40 text-paper hover:bg-paper hover:text-ink"
                >
                  See {shelfWork.title}
                </Link>
              </div>
            </div>
            <Link href={`/work/${shelfWork.slug}`} className="art-card block">
              <ArtworkImage
                src={shelfWork.images[0]!.url}
                alt={shelfWork.images[0]!.alt}
                aspect={shelfWork.aspect}
                sizes="(min-width: 1024px) 45vw, 100vw"
              />
            </Link>
          </div>
        </section>
      ) : null}

      {/* -------------------------------------------------------------- video */}
      {videoWork?.video ? (
        <section className="container-page py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
            <div>
              <p className="eyebrow">Time-based</p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl">
                {videoWork.title}
              </h2>
            </div>
            <Link
              href={`/work/${videoWork.slug}`}
              className="link-quiet text-sm text-ink-soft"
            >
              About this piece →
            </Link>
          </div>
          <div className="mt-8">
            <VideoEmbed
              video={videoWork.video}
              title={videoWork.title}
              poster={videoWork.video.poster ?? videoWork.images[0]!.url}
              posterAlt={videoWork.images[0]!.alt}
              aspect={videoWork.aspect}
            />
            <p className="mt-4 max-w-[70ch] text-sm leading-relaxed text-ink-soft">
              {videoWork.description}
            </p>
          </div>
        </section>
      ) : null}

      {/* ---------------------------------------------------------------- cta */}
      <section className="container-page pb-8">
        <div className="border border-line bg-[#fffdf9] px-6 py-12 text-center md:px-16 md:py-16">
          <p className="eyebrow">Studio</p>
          <h2 className="mx-auto mt-4 max-w-[26ch] font-display text-3xl md:text-[2.75rem] md:leading-[1.05]">
            Have a wall, a room, or a collection that needs something made for
            it?
          </h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-sm leading-relaxed text-ink-soft">
            Send the dimensions and a photo of the light. Commissions for
            shelving, furniture, drawings, and ceramic sets are open now.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn btn-primary">
              Start a conversation
            </Link>
            <a href={`mailto:${site.email}`} className="btn btn-quiet">
              Email the studio
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
