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
      aria-labelledby="notes-heading"
      className="mx-auto max-w-[920px] px-6 py-16 sm:px-10 sm:py-20"
    >
      <div className="grid grid-cols-1 gap-8 border-t border-[var(--border-hairline)] pt-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-3">
          <h2
            id="notes-heading"
            className="text-[15px] font-medium text-[var(--text-muted)]"
          >
            Notes
          </h2>
        </div>

        <div className="md:col-span-9">
          <ul className="divide-y divide-[var(--border-hairline)]">
            {PUBLISHED_JOURNAL_ENTRIES.map((entry) => {
              const isOpen = openSlug === entry.slug;
              return (
                <li key={entry.slug} className="py-4 first:pt-0">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenSlug((prev) => (prev === entry.slug ? null : entry.slug))
                    }
                    aria-expanded={isOpen}
                    className="group flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-left"
                  >
                    <span className="text-[17px] font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                      {entry.title}
                    </span>
                    <span className="text-[14px] text-[var(--text-muted)] tabular-nums shrink-0">
                      {entry.category} · {entry.date}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="mt-3 max-w-[60ch] space-y-3 text-[15.5px] leading-[1.72] text-[var(--text-secondary)]">
                      {entry.summary && <p className="italic">{entry.summary}</p>}
                      <p className="whitespace-pre-line">{entry.body}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
