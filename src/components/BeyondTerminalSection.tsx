import { SITE_PROFILE } from '../data/siteContent';

export function BeyondTerminalSection() {
  return (
    <section
      id="beyond"
      aria-labelledby="beyond-heading"
      className="border-y border-[var(--border-hairline)] bg-[var(--bg-beyond)]"
    >
      <div className="mx-auto max-w-[920px] px-6 py-10 sm:px-10 sm:py-12">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-3">
            <h2
              id="beyond-heading"
              className="text-[15px] font-medium text-[var(--accent)]"
            >
              Beyond the Terminal
            </h2>
          </div>

          <div className="md:col-span-9">
            <p className="text-[clamp(1.35rem,2.2vw,1.7rem)] font-medium leading-[1.28] tracking-[-0.015em] text-[var(--text-primary)]">
              {SITE_PROFILE.beyondHeadline}
            </p>

            <div className="mt-3.5 space-y-3 text-[16px] leading-[1.68] text-[var(--text-secondary)]">
              {SITE_PROFILE.beyondParagraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-[64ch]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
