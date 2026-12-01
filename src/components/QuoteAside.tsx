import { ALAN_KAY_QUOTE } from '../data/siteContent';

export function QuoteAside() {
  return (
    <aside
      aria-label="Quotation"
      className="border-y border-[var(--border-hairline)] bg-[var(--bg-beyond)]"
    >
      <div className="mx-auto max-w-[920px] px-6 py-9 sm:px-10 sm:py-11">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-3" aria-hidden="true" />

          <figure className="md:col-span-9">
            <blockquote className="max-w-[58ch] text-[clamp(1.125rem,1.65vw,1.32rem)] italic leading-[1.62] tracking-[-0.005em] text-[var(--text-primary)]">
              “{ALAN_KAY_QUOTE.text}”
            </blockquote>
            <figcaption className="mt-3 text-[14px] text-[var(--accent)]">
              {ALAN_KAY_QUOTE.attribution}
            </figcaption>
          </figure>
        </div>
      </div>
    </aside>
  );
}
