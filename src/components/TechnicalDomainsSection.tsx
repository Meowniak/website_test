import { TECHNICAL_DOMAINS } from '../data/siteContent';

export function TechnicalDomainsSection() {
  return (
    <section
      id="domains"
      aria-label="Technical domains"
      className="page-enter mx-auto max-w-[880px] px-6 pt-8 pb-12 sm:px-10 sm:pt-12 sm:pb-16"
    >
      <div className="grid grid-cols-1 gap-x-12 gap-y-7 sm:grid-cols-2">
        {TECHNICAL_DOMAINS.map((domain) => (
          <div key={domain.id}>
            <h2 className="text-[18px] font-medium text-[var(--text-primary)] sm:text-[19px]">
              {domain.title}
            </h2>
            <p className="mt-2 text-[16.5px] leading-[1.68] text-[var(--text-secondary)] sm:text-[17.5px]">
              {domain.items.map((item, idx) => (
                <span key={item.name}>
                  {item.name}
                  {idx < domain.items.length - 1 ? ' · ' : ''}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
