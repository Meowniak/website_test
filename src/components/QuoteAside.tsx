import { ALAN_KAY_QUOTE } from '../data/siteContent';

export function QuoteAside() {
  return (
    <aside
      aria-label="Quotation"
      className="himalayan-band border-y border-[var(--border-hairline)]"
    >
      <div className="relative z-10 mx-auto max-w-[880px] px-6 py-7 sm:px-10 sm:py-8">
        <figure>
          <blockquote className="max-w-[60ch] text-[clamp(1.02rem,1.28vw,1.16rem)] italic leading-[1.64] tracking-[-0.005em] text-[var(--text-primary)]">
            “{ALAN_KAY_QUOTE.text}”
          </blockquote>
          <figcaption className="mt-2.5 text-[13.5px] text-[var(--accent)] sm:text-[14.5px]">
            {ALAN_KAY_QUOTE.attribution}
          </figcaption>
        </figure>
      </div>
    </aside>
  );
}
