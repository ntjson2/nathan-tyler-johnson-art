import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Order confirmed",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<{ session_id?: string | string[] }>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

const NEXT_STEPS = [
  {
    title: "A receipt is on its way",
    body: "Stripe emails the payment receipt to the address you entered at checkout. Keep it — it is the record of sale for the work.",
  },
  {
    title: "Crating is quoted separately",
    body: "Originals ship crated. I will send a shipping quote with two options within two business days of the payment clearing.",
  },
  {
    title: "The work is marked sold",
    body: "One-of-one pieces move to Sold as soon as payment clears. If a piece in an edition sold out, remaining numbers stay available.",
  },
];

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const sessionId = first(params.session_id);


  return (
    <div className="container-page pt-14 pb-16 md:pt-20">
      <div className="mx-auto max-w-[62ch]">
        <p className="eyebrow">Order confirmed</p>
        <h1 className="mt-3 font-display text-[clamp(2.2rem,5vw,3.5rem)]">
          Thank you — the work is yours.
        </h1>
        <p className="prose-gallery mt-5">
          Payment has cleared and the studio has been notified. You will get a
          personal note from me within two business days with shipping details,
          timeline, and anything I need from you about the space it is going
          into.
        </p>

        <ol className="mt-10 space-y-6 border-t border-line pt-8">
          {NEXT_STEPS.map((step, index) => (
            <li key={step.title} className="grid gap-2 sm:grid-cols-[2rem_1fr]">
              <span className="text-[0.7rem] uppercase tracking-[0.16em] text-graphite">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="font-display text-lg">{step.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 border border-line bg-[#fffdf9] p-6">
          <p className="eyebrow">Need to change something?</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Reply to the receipt email or write to{" "}
            <a href={`mailto:${site.email}`} className="link-quiet text-ink">
              {site.email}
            </a>{" "}
            with your order number. Address changes are fine before the crate is
            built; after that, shipping is quoted again.
          </p>
          {sessionId ? (
            <p className="mt-3 break-all text-[0.7rem] text-graphite">
              Reference: {sessionId}
            </p>
          ) : null}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/work" className="btn btn-primary">
            Back to the work
          </Link>
          <Link href="/commissions" className="btn btn-quiet">
            Commission something next
          </Link>
        </div>
      </div>
    </div>
  );
}
