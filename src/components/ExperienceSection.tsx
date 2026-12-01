import { EXPERIENCE_ENTRIES } from '../data/siteContent';
import { renderTextWithCanopyx } from './CanopyxWordmark';

export function ExperienceSection() {
  return (
    <section
      id="work"
      aria-label="Work experience"
      className="page-enter mx-auto max-w-[880px] px-6 pt-8 pb-12 sm:px-10 sm:pt-12 sm:pb-16"
    >
      <ol className="divide-y divide-[var(--border-hairline)]">
        {EXPERIENCE_ENTRIES.map((entry) => (
          <li key={entry.id} className="org-logo-item py-6 first:pt-0 last:pb-0">
            <div className="flex items-start gap-4 lg:-ml-[92px] lg:gap-5">
              <span className="mt-1 flex h-6 w-[56px] shrink-0 items-center justify-start lg:w-[72px] lg:justify-end">
                <img
                  src={entry.logo.src}
                  alt={entry.logo.alt}
                  loading="lazy"
                  decoding="async"
                  className={`org-logo-mono max-w-full w-auto object-contain object-left lg:object-right ${entry.logo.sizeClass}`}
                />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <h2 className="text-[18.5px] font-medium leading-[1.35] text-[var(--text-primary)] sm:text-[20px]">
                    {renderTextWithCanopyx(entry.organization)}
                    <span className="font-normal text-[var(--text-muted)]">
                      {' '}
                      · {entry.role}
                    </span>
                  </h2>

                  <span className="text-[14.5px] text-[var(--text-muted)] tabular-nums shrink-0 sm:text-[15px]">
                    {entry.period}
                  </span>
                </div>

                <p className="mt-2 max-w-[64ch] text-[16.5px] leading-[1.66] text-[var(--text-secondary)] sm:text-[17.5px]">
                  {renderTextWithCanopyx(entry.teaser)}
                </p>

                <div className="mt-2.5 space-y-2 text-[15.5px] leading-[1.66] text-[var(--text-muted)] sm:text-[16.5px]">
                  {entry.details.map((line, idx) => (
                    <p key={idx} className="max-w-[64ch]">
                      {renderTextWithCanopyx(line)}
                    </p>
                  ))}
                  {entry.link && (
                    <p className="pt-0.5">
                      <a
                        href={entry.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="quiet-link text-[15.5px]"
                      >
                        {entry.link.label}
                      </a>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
