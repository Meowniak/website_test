import { COMMUNITY_ENTRY } from '../data/siteContent';

export function LeadershipSection() {
  const entry = COMMUNITY_ENTRY;

  return (
    <section
      id="community"
      aria-label="Community"
      className="page-enter mx-auto max-w-[880px] px-6 pt-8 pb-12 sm:px-10 sm:pt-12 sm:pb-16"
    >
      <div className="org-logo-item flex items-start gap-4 lg:-ml-[92px] lg:gap-5">
        <span className="mt-1 flex h-7 w-[56px] shrink-0 items-center justify-start lg:w-[72px] lg:justify-end">
          <img
            src={entry.logo.src}
            alt={entry.logo.alt}
            loading="lazy"
            decoding="async"
            className={`org-logo-mono max-w-full w-auto object-contain object-left lg:object-right ${entry.logo.sizeClass}`}
          />
        </span>

        <div className="min-w-0 flex-1 space-y-3.5">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <h2 className="text-[18.5px] font-medium leading-[1.35] text-[var(--text-primary)] sm:text-[20px]">
                {entry.organization}
                <span className="font-normal text-[var(--text-muted)]">
                  {' '}
                  · {entry.role}
                </span>
              </h2>

              <span className="text-[14.5px] text-[var(--text-muted)] tabular-nums shrink-0 sm:text-[15px]">
                {entry.timeframe}
              </span>
            </div>

            <p className="mt-2.5 max-w-[64ch] text-[16.5px] leading-[1.68] text-[var(--text-secondary)] sm:text-[17.5px]">
              {entry.summary}
            </p>
          </div>

          <p className="max-w-[64ch] text-[16.5px] leading-[1.68] text-[var(--text-muted)] sm:text-[17.5px]">
            {entry.note}
          </p>
        </div>
      </div>
    </section>
  );
}
