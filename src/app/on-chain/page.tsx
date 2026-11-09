import type { Metadata } from "next";
import Link from "next/link";
import { ArtworkCard } from "@/components/artwork-card";
import { sortArtworks } from "@/lib/catalog";
import { getArtworks } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "On-Chain",
  description:
    "Minted editions from Nathan Tyler Johnson — provenance recorded on Ethereum and Base, payable with a card or in crypto.",
  alternates: { canonical: "/on-chain" },
};

const STEPS = [
  {
    title: "Choose the edition",
    body: "Each token is a fixed edition with a set supply. Physical analogues, where they exist, are listed separately and ship like any other work.",
  },
  {
    title: "Pay however you like",
    body: "Card checkout through this site, or crypto to the studio wallet — email first if you want to settle in ETH, USDC, or BTC.",
  },
  {
    title: "It transfers",
    body: "The token moves to your wallet and the studio mints a matching certificate for any physical work that came with it.",
  },
];

export default async function OnChainPage() {
  const artworks = sortArtworks(await getArtworks());
  const tokens = artworks.filter((artwork) => artwork.category === "nft");
  const available = tokens.filter(
    (artwork) => artwork.status === "available",
  ).length;

  return (
    <div className="pb-8">
      <header className="border-b border-line bg-ink text-paper">
        <div className="container-page grid gap-10 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="eyebrow text-paper/60">On-chain</p>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4rem)]">
              Work that travels as data.
            </h1>
            <p className="mt-6 max-w-[52ch] text-sm leading-relaxed text-paper/75">
              I minted the first piece in 2022 and it found a collector that
              same year. Tokens solve a specific problem for me: a digital work
              can move without a crate, and a physical work can carry a
              provenance record that outlives a paper certificate. Nothing here
              is a bet on a market — it is a way to keep a receipt.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.opensea}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-paper text-ink hover:bg-paper-deep"
              >
                Studio on OpenSea ↗
              </a>
              <Link
                href="/contact?type=purchase"
                className="btn border border-paper/40 text-paper hover:bg-paper hover:text-ink"
              >
                Ask about a token
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-6 self-end border-t border-paper/20 pt-6">
            <div>
              <dt className="eyebrow text-paper/60">Tokens</dt>
              <dd className="mt-2 font-display text-3xl">
                {String(tokens.length).padStart(2, "0")}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-paper/60">Available now</dt>
              <dd className="mt-2 font-display text-3xl">
                {String(available).padStart(2, "0")}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <section className="container-page py-12 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <h2 className="font-display text-2xl md:text-3xl">Minted work</h2>
          <p className="text-xs text-graphite">
            Prices in USD · settlement in ETH / USDC welcome
          </p>
        </div>

        {tokens.length === 0 ? (
          <p className="mt-8 text-sm text-ink-soft">
            Nothing minted yet — the next edition is in progress.
          </p>
        ) : (
          <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {tokens.map((artwork) => (
              <ArtworkCard key={artwork.slug} artwork={artwork} />
            ))}
          </div>
        )}
      </section>

      <section className="border-y border-line bg-paper-deep/50">
        <div className="container-page py-12 md:py-16">
          <h2 className="font-display text-2xl md:text-3xl">
            How a token sale works here
          </h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="border-t border-line pt-5">
                <p className="eyebrow">Step {index + 1}</p>
                <h3 className="mt-2 font-display text-xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {tokens.some((token) => token.nft) ? (
        <section className="container-page py-12 md:py-16">
          <h2 className="font-display text-2xl md:text-3xl">Registry</h2>
          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-soft">
            Contract and token identifiers as recorded at mint. Verify anything
            here against the chain before sending funds.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line text-[0.65rem] uppercase tracking-[0.16em] text-graphite">
                  <th className="py-3 pr-4 font-medium">Work</th>
                  <th className="py-3 pr-4 font-medium">Chain</th>
                  <th className="py-3 pr-4 font-medium">Edition</th>
                  <th className="py-3 pr-4 font-medium">Price</th>
                </tr>
              </thead>
              <tbody>
                {tokens.map((token) => (
                  <tr key={token.slug} className="border-b border-line/70">
                    <td className="py-3 pr-4">
                      <Link
                        href={`/work/${token.slug}`}
                        className="link-quiet hover:text-mahogany"
                      >
                        {token.title}
                      </Link>
                    </td>
                    <td className="py-3 pr-4 capitalize text-ink-soft">
                      {token.nft?.chain ?? "—"}
                    </td>
                    <td className="py-3 pr-4 text-ink-soft">
                      {token.edition ?? token.nft?.edition ?? "1 of 1"}
                    </td>
                    <td className="py-3 pr-4 text-ink-soft">
                      {formatPrice(token.priceCents, token.currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <section className="container-page pb-4">
        <div className="border border-line bg-[#fffdf9] p-8 md:p-12">
          <h2 className="max-w-[30ch] font-display text-2xl md:text-3xl">
            Prefer a physical piece with a token attached?
          </h2>
          <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-ink-soft">
            A few shelves and drawings ship with a paired certificate — a token
            held in your wallet plus a signed paper record in the crate. Ask and
            I will tell you which works currently come paired.
          </p>
          <Link href="/contact?type=purchase" className="btn btn-primary mt-6">
            Ask about paired work
          </Link>
        </div>
      </section>
    </div>
  );
}
