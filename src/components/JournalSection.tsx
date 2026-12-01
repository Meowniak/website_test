import { useState } from 'react';
import { HAS_PUBLISHED_NOTES, PUBLISHED_JOURNAL_ENTRIES } from '../utils/journalLoader';

export function JournalSection() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  if (!HAS_PUBLISHED_NOTES) {
    return null;
  }

  return (
    <section
      id="notes"
      aria-label="Notes"
      className="page-enter mx-auto max-w-[880px] px-6 pt-8 pb-12 sm:px-10 sm:pt-12 sm:pb-16"
    >
      <ul className="divide-y divide-[var(--border-hairline)]">
        {PUBLISHED_JOURNAL_ENTRIES.map((entry) => {
          const isOpen = openSlug === entry.slug;
          return (
            <li key={entry.slug} className="py-5 first:pt-0 last:pb-0">
              <button
                type="button"
                onClick={() =>
                  setOpenSlug((prev) => (prev === entry.slug ? null : entry.slug))
                }
                aria-expanded={isOpen}
                className="group flex w-full cursor-pointer flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-left"
              >
                <span className="text-[18.5px] font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] sm:text-[19.5px]">
                  {entry.title}
                </span>
                <span className="text-[14.5px] text-[var(--text-muted)] tabular-nums shrink-0 sm:text-[15px]">
                  {entry.category} · {entry.date}
                </span>
              </button>
              {isOpen && (
                <div className="page-enter mt-3 max-w-[64ch] space-y-3 text-[16.5px] leading-[1.68] text-[var(--text-secondary)] sm:text-[17.5px]">
                  {entry.summary && <p className="italic">{entry.summary}</p>}
                  <p className="whitespace-pre-line">{entry.body}</p>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
