import { useState } from 'react';
import { EXPERIENCE_ENTRIES } from '../data/siteContent';
import { renderTextWithCanopyx } from './CanopyxWordmark';

export function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-[920px] px-6 py-10 sm:px-10 sm:py-12"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-3">
          <h2
            id="work-heading"
            className="text-[15px] font-medium text-[var(--text-muted)]"
          >
            Work
          </h2>
        </div>

        <div className="md:col-span-9">
          <ol className="divide-y divide-[var(--border-hairline)]">
            {EXPERIENCE_ENTRIES.map((entry) => {
              const isOpen = expandedId === entry.id;
              return (
                <li key={entry.id} className="org-logo-item py-4 first:pt-0 last:pb-0">
                  <div className="flex items-start gap-4 md:-ml-[88px] md:gap-5">
                    <span className="mt-0.5 flex h-6 w-[56px] shrink-0 items-center justify-start md:w-[68px] md:justify-end">
                      <img
                        src={entry.logo.src}
                        alt={entry.logo.alt}
                        loading="lazy"
                        decoding="async"
                        className={`org-logo-mono max-w-full w-auto object-contain object-left md:object-right ${entry.logo.sizeClass}`}
                      />
                    </span>

                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => toggle(entry.id)}
                        aria-expanded={isOpen}
                        aria-controls={`work-detail-${entry.id}`}
                        className="group flex w-full flex-col gap-1.5 text-left"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                          <span className="text-[17px] font-medium leading-[1.35] text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--accent)]">
                            {renderTextWithCanopyx(entry.organization)}
                            <span className="font-normal text-[var(--text-muted)]">
                              {' '}
                              · {entry.role}
                            </span>
                          </span>

                          <span className="text-[14px] text-[var(--text-muted)] tabular-nums shrink-0">
                            {entry.period}
                          </span>
                        </div>

                        <div className="flex items-baseline justify-between gap-4">
                          <p className="max-w-[64ch] text-[15.5px] leading-[1.62] text-[var(--text-secondary)]">
                            {renderTextWithCanopyx(entry.teaser)}
                          </p>
                          <span
                            aria-hidden="true"
                            className="text-[14px] text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-primary)] shrink-0"
                          >
                            {isOpen ? '−' : '+'}
                          </span>
                        </div>
                      </button>

                      {isOpen && (
                        <div
                          id={`work-detail-${entry.id}`}
                          className="mt-3 space-y-2 border-t border-[var(--border-hairline)] pt-3 text-[15px] leading-[1.65] text-[var(--text-secondary)]"
                        >
                          {entry.details.map((line, idx) => (
                            <p key={idx} className="max-w-[64ch]">
                              {renderTextWithCanopyx(line)}
                            </p>
                          ))}
                          {entry.link && (
                            <p className="pt-1">
                              <a
                                href={entry.link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="quiet-link text-[14.5px]"
                              >
                                {entry.link.label}
                              </a>
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
