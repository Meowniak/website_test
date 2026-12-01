import type {
  JournalCategory,
  JournalEntry,
  ProjectEntry,
  SiteTab,
  TechDepth,
  TechnicalDomain,
} from '../data/siteContent';

export function resolveActiveTab(rawHash: string, hasNotes = false): SiteTab {
  const normalized = rawHash.replace(/^#\/?/, '').trim().toLowerCase();
  if (normalized === 'work') return 'work';
  if (normalized === 'projects' || normalized === 'selected') return 'projects';
  if (normalized === 'domains') return 'domains';
  if (normalized === 'community') return 'community';
  if (normalized === 'notes' && hasNotes) return 'notes';
  return 'home';
}

export function countCapabilitiesByDepth(domains: readonly TechnicalDomain[]): {
  all: number;
  'hands-on': number;
  researched: number;
  conceptual: number;
} {
  const counts = { all: 0, 'hands-on': 0, researched: 0, conceptual: 0 };
  for (const domain of domains) {
    for (const item of domain.items) {
      counts.all += 1;
      counts[item.depth] += 1;
    }
  }
  return counts;
}

export function filterDomainsByDepth(
  domains: readonly TechnicalDomain[],
  depth: 'all' | TechDepth,
): TechnicalDomain[] {
  if (depth === 'all') {
    return domains.map((d) => ({ ...d, items: [...d.items] }));
  }
  return domains
    .map((d) => ({
      ...d,
      items: d.items.filter((item) => item.depth === depth),
    }))
    .filter((d) => d.items.length > 0);
}

export function resolveActiveProject(
  projects: readonly ProjectEntry[],
  id: string,
): ProjectEntry {
  return projects.find((project) => project.id === id) ?? projects[0];
}

/**
 * Parse a Markdown file with simple YAML frontmatter into a typed JournalEntry.
 * Returns null if the entry is marked `draft: true` or lacks required fields.
 */
export function parseJournalMarkdown(slug: string, rawMarkdown: string): JournalEntry | null {
  const normalized = rawMarkdown.replace(/\r\n/g, '\n').trim();
  const frontmatterMatch = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!frontmatterMatch) {
    return null;
  }

  const [, rawMeta, body] = frontmatterMatch;
  const meta: Record<string, string> = {};

  for (const line of rawMeta.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const value = line
      .slice(colonIdx + 1)
      .trim()
      .replace(/^["']|["']$/g, '');
    if (key) {
      meta[key] = value;
    }
  }

  if (meta.draft === 'true') {
    return null;
  }

  if (!meta.title || !meta.date || !meta.category) {
    return null;
  }

  return {
    slug,
    title: meta.title,
    date: meta.date,
    category: meta.category as JournalCategory,
    summary: meta.summary ?? '',
    body: body.trim(),
  };
}

/**
 * Filter journal entries by category ('All' returns every published entry sorted newest-first).
 */
export function filterJournalEntries(
  entries: readonly JournalEntry[],
  category: 'All' | JournalCategory,
): JournalEntry[] {
  const filtered =
    category === 'All'
      ? [...entries]
      : entries.filter((entry) => entry.category === category);

  return filtered.sort((a, b) => b.date.localeCompare(a.date));
}

export const BANNED_COPY_PATTERNS: readonly RegExp[] = [
  /—/,
  /\btangled\b/i,
  /\bresilient\b/i,
  /\brobust\b/i,
  /\bseamless\b/i,
  /\bcomplex challenges\b/i,
  /\bpragmatic\b/i,
  /\bmission-critical\b/i,
  /\bzero-tolerance\b/i,
  /\bhigh-throughput\b/i,
  /\bwar stories\b/i,
  /\bhype\b/i,
  /\bpassionate\b/i,
  /\bmatters most\b/i,
  /\bby design\b/i,
];

/**
 * Returns every banned phrase or em-dash match found in the supplied text.
 */
export function findCopyViolations(text: string): string[] {
  const hits: string[] = [];
  for (const pattern of BANNED_COPY_PATTERNS) {
    const match = text.match(pattern);
    if (match) {
      hits.push(match[0]);
    }
  }
  return hits;
}
