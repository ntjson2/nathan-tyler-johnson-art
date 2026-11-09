import type { Metadata } from "next";
import Link from "next/link";
import { InquiryForm } from "@/components/inquiry-form";
import { getArtwork } from "@/lib/content";
import { site } from "@/lib/site";
import { INQUIRY_TYPES, type InquiryType } from "@/lib/validation";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Questions about a work, a commission, a studio visit, or press — the studio inbox reaches Nathan directly.",
  alternates: { canonical: "/contact" },
};

type SearchParams = Promise<{
  type?: string | string[];
  artwork?: string | string[];
}>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const rawType = first(params.type);
  const defaultType: InquiryType = INQUIRY_TYPES.includes(
    rawType as InquiryType,
  )
    ? (rawType as InquiryType)
    : "commission";
  const slug = first(params.artwork);
  const artwork = slug ? await getArtwork(slug) : null;

  return (
    <div className="pb-8">
      <div className="container-page grid gap-12 pt-12 pb-16 md:pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 font-display text-[clamp(2.2rem,5vw,3.5rem)]">
            Write to the studio.
          </h1>
          <p className="prose-gallery mt-5">
            Every message is read by me, usually within two or three days. If
            you are asking about a specific work, use the form on that piece and
            the details come along with it.
          </p>

          <dl className="mt-10 space-y-6 border-t border-line pt-6 text-sm">
            <div>
              <dt className="eyebrow">Email</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${site.email}`}
                  className="link-quiet text-ink"
                >
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Studio</dt>
              <dd className="mt-1 text-ink-soft">
                {site.location} · visits by appointment
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Elsewhere</dt>
              <dd className="mt-1 flex flex-col gap-1 text-ink-soft">
                <a
                  href={site.opensea}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-quiet hover:text-ink"
                >
                  OpenSea ↗
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-quiet hover:text-ink"
                >
                  LinkedIn ↗
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Buying</dt>
              <dd className="mt-1 text-ink-soft">
                Card checkout is handled by Stripe on this site. Crypto
                settlements are arranged by email. Ask about paired
                physical/token works.
              </dd>
            </div>
          </dl>

          <div className="mt-10 border border-line bg-[#fffdf9] p-5 text-sm leading-relaxed text-ink-soft">
            <p className="eyebrow mb-2">For commissions</p>
            Include the wall width and height, what the wall is made of, and a
            photo showing where the light falls.{" "}
            <Link href="/commissions" className="link-quiet text-ink">
              Full commission process →
            </Link>
          </div>
        </div>

        <div>
          {artwork ? (
            <p className="mb-4 text-sm text-graphite">
              Regarding{" "}
              <Link
                href={`/work/${artwork.slug}`}
                className="link-quiet text-ink"
              >
                {artwork.title}
              </Link>
            </p>
          ) : null}
          <InquiryForm
            defaultType={slug ? "purchase" : defaultType}
            artworkSlug={artwork?.slug}
            artworkTitle={artwork?.title}
          />
        </div>
      </div>
    </div>
  );
}
