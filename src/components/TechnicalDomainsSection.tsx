import { TECHNICAL_DOMAINS } from '../data/siteContent';

export function TechnicalDomainsSection() {
  return (
    <section
      id="domains"
      aria-labelledby="domains-heading"
      className="mx-auto max-w-[920px] px-6 sm:px-10"
    >
      <div className="grid grid-cols-1 gap-5 border-t border-[var(--border-hairline)] py-10 md:grid-cols-12 md:gap-10 sm:py-12">
        <div className="md:col-span-3">
          <h2
            id="domains-heading"
            className="text-[15px] font-medium text-[var(--text-muted)]"
          >
            Domains
          </h2>
        </div>

        <div className="md:col-span-9">
          <div className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
            {TECHNICAL_DOMAINS.map((domain) => (
              <div key={domain.id}>
                <h3 className="text-[16px] font-medium text-[var(--text-primary)]">
                  {domain.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-[1.62] text-[var(--text-secondary)]">
                  {domain.items.map((item, idx) => (
                    <span key={item.name}>
                      <span
                        className={
                          item.depth === 'researched'
                            ? 'italic text-[var(--text-muted)]'
                            : item.depth === 'conceptual'
                              ? 'text-[var(--text-muted)]'
                              : undefined
                        }
                      >
                        {item.name}
                        {item.depth === 'conceptual' && (
                          <span className="text-[13.5px] italic"> (conceptual)</span>
                        )}
                      </span>
                      {idx < domain.items.length - 1 ? ' · ' : ''}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[13.5px] leading-[1.55] text-[var(--text-muted)]">
            Regular text reflects hands-on work;{' '}
            <span className="italic">italics</span> mark areas explored through lab research and
            experimentation; items noted as <span className="italic">(conceptual)</span> are
            studied architecturally.
          </p>
        </div>
      </div>
    </section>
  );
}
