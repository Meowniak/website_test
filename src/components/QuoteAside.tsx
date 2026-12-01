import { ALAN_KAY_QUOTE } from '../data/siteContent';

interface QuoteItem {
  text: string;
  attribution: string;
  href?: string;
}

interface QuoteAsideProps {
  quote?: QuoteItem;
}

export function QuoteAside({ quote = ALAN_KAY_QUOTE }: QuoteAsideProps) {
  return (
    <aside
      aria-label="Quotation"
      className="himalayan-band border-y border-[var(--border-hairline)]"
    >
      <div className="relative z-10 mx-auto max-w-[880px] px-6 py-7 sm:px-10 sm:py-8">
        <figure>
          <blockquote className="max-w-[60ch] text-[clamp(1.02rem,1.28vw,1.16rem)] italic leading-[1.64] tracking-[-0.005em] text-[var(--text-primary)]">
            “{quote.text}”
          </blockquote>
          <figcaption className="mt-2.5 text-[13.5px] text-[var(--accent)] sm:text-[14.5px]">
            {quote.href ? (
              <a
                href={quote.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[2px] underline decoration-[var(--accent)]/40 underline-offset-[4px] transition-colors hover:text-[var(--text-primary)] hover:decoration-[var(--text-primary)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/40 focus-visible:ring-offset-2"
              >
                {quote.attribution}
              </a>
            ) : (
              quote.attribution
            )}
          </figcaption>
        </figure>
      </div>
    </aside>
  );
}
