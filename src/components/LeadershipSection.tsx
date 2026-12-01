import { COMMUNITY_ENTRY } from '../data/siteContent';

export function LeadershipSection() {
  const entry = COMMUNITY_ENTRY;

  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="mx-auto max-w-[920px] px-6 sm:px-10"
    >
      <div className="grid grid-cols-1 gap-5 border-t border-[var(--border-hairline)] py-10 md:grid-cols-12 md:gap-10 sm:py-12">
        <div className="md:col-span-3">
          <h2
            id="community-heading"
            className="text-[15px] font-medium text-[var(--text-muted)]"
          >
            Community
          </h2>
        </div>

        <div className="md:col-span-9">
          <div className="org-logo-item flex items-start gap-4 md:-ml-[88px] md:gap-5">
            <span className="mt-0.5 flex h-7 w-[56px] shrink-0 items-center justify-start md:w-[68px] md:justify-end">
              <img
                src={entry.logo.src}
                alt={entry.logo.alt}
                loading="lazy"
                decoding="async"
                className={`org-logo-mono max-w-full w-auto object-contain object-left md:object-right ${entry.logo.sizeClass}`}
              />
            </span>

            <div className="min-w-0 flex-1 space-y-3">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <h3 className="text-[17px] font-medium leading-[1.35] text-[var(--text-primary)]">
                    {entry.organization}
                    <span className="font-normal text-[var(--text-muted)]">
                      {' '}
                      · {entry.role}
                    </span>
                  </h3>

                  <span className="text-[14px] text-[var(--text-muted)] tabular-nums shrink-0">
                    {entry.timeframe}
                  </span>
                </div>

                <p className="mt-2 max-w-[64ch] text-[15.5px] leading-[1.64] text-[var(--text-secondary)]">
                  {entry.summary}
                </p>
              </div>

              <p className="max-w-[64ch] text-[15px] leading-[1.64] text-[var(--text-muted)]">
                {entry.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
