import type { JournalEntry } from '../data/siteContent';
import { filterJournalEntries, parseJournalMarkdown } from './contentFilters';

const rawJournalModules = import.meta.glob('../content/journal/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function loadPublishedEntries(): JournalEntry[] {
  const parsed: JournalEntry[] = [];

  for (const [filePath, rawContent] of Object.entries(rawJournalModules)) {
    const fileName = filePath.split('/').pop() ?? '';
    if (fileName.toLowerCase() === 'readme.md') continue;
    const slug = fileName.replace(/\.md$/i, '');
    const entry = parseJournalMarkdown(slug, rawContent);
    if (entry) {
      parsed.push(entry);
    }
  }

  return filterJournalEntries(parsed, 'All');
}

export const PUBLISHED_JOURNAL_ENTRIES: JournalEntry[] = loadPublishedEntries();
export const HAS_PUBLISHED_NOTES = PUBLISHED_JOURNAL_ENTRIES.length > 0;
