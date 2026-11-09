import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-line bg-paper-deep/60">
      <div className="container-page py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="eyebrow">Studio</p>
            <h2 className="mt-4 max-w-[18ch] font-display text-3xl md:text-4xl">
              Commissions open for shelving and furniture.
            </h2>
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-ink-soft">
              Mahogany shelving built to a specific wall, drawings on request,
              and ceramic sets made in small batches. Tell me the room and the
              light.
            </p>
            <Link href="/commissions" className="btn btn-primary mt-6">
              Start a commission
            </Link>
          </div>

          <div>
            <p className="eyebrow">Explore</p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-quiet hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/studio" className="link-quiet hover:text-ink">
                  Studio login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow">Contact</p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="link-quiet hover:text-ink"
                >
                  {site.email}
                </a>
              </li>
              <li>{site.location}</li>
              <li>
                <a
                  href={site.opensea}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-quiet hover:text-ink"
                >
                  OpenSea ↗
                </a>
              </li>
              {site.linkedin ? (
                <li>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-quiet hover:text-ink"
                  >
                    LinkedIn ↗
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-graphite md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}. All artwork and images are the property of the
            artist.
          </p>
          <p className="tracking-[0.14em] uppercase">
            Drawings · Ceramics · Mahogany &amp; Glass · On-chain · Video
          </p>
        </div>
      </div>
    </footer>
  );
}
