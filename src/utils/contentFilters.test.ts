import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALAN_KAY_QUOTE,
  CARL_SAGAN_QUOTE,
  COMMUNITY_ENTRY,
  EXPERIENCE_ENTRIES,
  HERO_GREETINGS,
  PERSONAL_INTERESTS,
  PROJECTS,
  SITE_PROFILE,
  TECHNICAL_DOMAINS,
} from '../data/siteContent';
import {
  countCapabilitiesByDepth,
  filterDomainsByDepth,
  filterJournalEntries,
  parseJournalMarkdown,
  resolveActiveProject,
  resolveActiveTab,
} from './contentFilters';

test('hero greetings cover required languages including Korean, Chinese, and South Asian scripts with Newari last and no adjacent same scripts', () => {
  const labels = HERO_GREETINGS.map((g) => g.label);
  for (const required of [
    'English',
    'Nepali',
    'Korean',
    'Bengali',
    'Russian',
    'Maithili',
    'Chinese',
    'Tamil',
    'German',
    'Sinhala',
    'Spanish',
    'Newari',
  ]) {
    assert.ok(labels.includes(required), `Missing greeting language: ${required}`);
  }
  assert.equal(HERO_GREETINGS[HERO_GREETINGS.length - 1].label, 'Newari');

  for (let i = 0; i < HERO_GREETINGS.length; i++) {
    const curr = HERO_GREETINGS[i];
    const next = HERO_GREETINGS[(i + 1) % HERO_GREETINGS.length];
    assert.notEqual(
      curr.script,
      next.script,
      `Adjacent same-script greetings found: ${curr.label} (${curr.script}) -> ${next.label} (${next.script})`,
    );
  }

  assert.ok(SITE_PROFILE.openingParagraph.startsWith('Based in Nepal.'));
  assert.equal(
    SITE_PROFILE.openingParagraph.includes('—'),
    false,
    'Opening paragraph must not contain em dashes',
  );
  assert.equal('github' in SITE_PROFILE.contact, false, 'GitHub must be removed from contact');
  assert.deepEqual(
    PERSONAL_INTERESTS.map((i) => i.label),
    ['Mythology', 'Text Linguistics', 'Philosophy', 'Astronomy', 'Literature', 'Hiking'],
  );

  assert.equal(
    ALAN_KAY_QUOTE.text,
    'The Internet was done so well that most people think of it as a natural resource like the Pacific Ocean, rather than something that was man-made. When was the last time a technology with a scale like that was so error-free?',
  );
  assert.equal(ALAN_KAY_QUOTE.attribution, '— Alan Kay, Dr Dobb’s Journal (2012)');
  assert.equal(
    CARL_SAGAN_QUOTE.text,
    'There is perhaps no better demonstration of the folly of human conceits than this distant image of our tiny world. To me, it underscores our responsibility to deal more kindly with one another, and to preserve and cherish the pale blue dot, the only home we’ve ever known.',
  );
  assert.equal(CARL_SAGAN_QUOTE.attribution, '— Carl Sagan, Pale Blue Dot (1994)');
  assert.equal(
    CARL_SAGAN_QUOTE.href,
    'https://youtu.be/wupToqz1e2g?si=r7E1bGtGZLdlW_6p',
  );
});

test('resolveActiveTab maps URL hashes cleanly to site tabs', () => {
  assert.equal(resolveActiveTab(''), 'home');
  assert.equal(resolveActiveTab('#home'), 'home');
  assert.equal(resolveActiveTab('#work'), 'work');
  assert.equal(resolveActiveTab('#projects'), 'projects');
  assert.equal(resolveActiveTab('#selected'), 'projects');
  assert.equal(resolveActiveTab('#domains'), 'domains');
  assert.equal(resolveActiveTab('#community'), 'community');
  assert.equal(resolveActiveTab('#notes', false), 'home');
  assert.equal(resolveActiveTab('#notes', true), 'notes');
  assert.equal(resolveActiveTab('#unknown'), 'home');
});

test('observability domain includes ELK stack and never lists Loki', () => {
  const obs = TECHNICAL_DOMAINS.find((d) => d.id === 'observability');
  assert.ok(obs, 'Observability domain must exist');
  const joined = obs.items.map((i) => i.name.toLowerCase()).join(' ');
  assert.ok(joined.includes('elasticsearch'));
  assert.ok(joined.includes('logstash'));
  assert.ok(joined.includes('kibana'));
  assert.ok(joined.includes('prometheus'));
  assert.ok(joined.includes('grafana'));
  assert.equal(joined.includes('loki'), false, 'Loki must never be listed in Observability');
});

test('technical domains preserve expected skills and omit removed items', () => {
  const counts = countCapabilitiesByDepth(TECHNICAL_DOMAINS);
  assert.equal(counts.all, counts['hands-on'] + counts.researched + counts.conceptual);

  const handsOnDomains = filterDomainsByDepth(TECHNICAL_DOMAINS, 'hands-on');
  const handsOnCount = handsOnDomains.reduce((sum, d) => sum + d.items.length, 0);
  assert.equal(handsOnCount, counts['hands-on']);

  const allSkills = TECHNICAL_DOMAINS.flatMap((d) => d.items.map((i) => i.name));
  assert.ok(allSkills.some((s) => s.includes('Proxmox')));
  assert.ok(allSkills.some((s) => s.includes('pfSense')));
  assert.ok(allSkills.some((s) => s.includes('GitLab CI/CD')));

  const lower = allSkills.join(' ').toLowerCase();
  assert.equal(lower.includes('terraform'), false);
  assert.equal(lower.includes('idrac'), false);
  assert.equal(lower.includes('cimc'), false);
});

test('projects include the three fuller entries and omit the removed smaller-items list', () => {
  const ids = PROJECTS.map((p) => p.id);
  assert.deepEqual(ids, [
    'personal-openstack-lab',
    'next-2019',
    'booking-management-tool',
  ]);

  const allProjectText = PROJECTS.map((p) => `${p.title} ${p.summary} ${p.detail ?? ''}`)
    .join(' ')
    .toLowerCase();
  assert.equal(allProjectText.includes('xrandr'), false);
  assert.equal(allProjectText.includes('raspberry pi'), false);
  assert.equal(allProjectText.includes('baserow'), false);
  assert.equal(allProjectText.includes('3,000'), false);
  assert.equal(
    PROJECTS.some((p) => Boolean(p.context)),
    false,
    'Projects should not display organization or Personal experiment keyword tags',
  );

  const resolved = resolveActiveProject(PROJECTS, 'next-2019');
  assert.equal(resolved.id, 'next-2019');

  const fallback = resolveActiveProject(PROJECTS, 'non-existent-id');
  assert.equal(fallback.id, PROJECTS[0].id);
});

test('work entries carry integrated local logos and community highlights NOSK with logo', () => {
  assert.equal(EXPERIENCE_ENTRIES.length, 5);
  const orgs = EXPERIENCE_ENTRIES.map((e) => e.organization);
  assert.ok(orgs.includes('Canonical'));
  assert.ok(orgs.includes('Canopyˣ'));
  assert.ok(orgs.includes('NepalCloud'));
  assert.ok(orgs.includes('Gurzu Inc.'));
  assert.ok(orgs.includes('Star Hospital Ltd.'));

  for (const entry of EXPERIENCE_ENTRIES) {
    assert.ok(
      entry.logo.src.startsWith('/logos/'),
      `Experience entry ${entry.id} must reference a local /logos/ asset`,
    );
  }

  assert.equal(COMMUNITY_ENTRY.id, 'nosk');
  assert.equal(COMMUNITY_ENTRY.logo.src, '/logos/nosk.png');

  assert.equal(SITE_PROFILE.contact.email, 'atulkayastha1@gmail.com');
  assert.equal(SITE_PROFILE.contact.whatsapp.href, 'https://wa.me/9779824105411');
  assert.equal(SITE_PROFILE.contact.linkedin.href, 'https://www.linkedin.com/in/atulkayastha');
});

test('parseJournalMarkdown extracts frontmatter and ignores drafts', () => {
  const published = parseJournalMarkdown(
    'epoxy-vip-notes',
    `---
title: "Virtual IP Routing Notes in OpenStack Epoxy"
date: "2026-11-20"
category: "OpenStack"
summary: "Notes on keeping VIP failover clean across controller nodes."
---

Body paragraph here.`,
  );

  assert.ok(published);
  assert.equal(published.slug, 'epoxy-vip-notes');
  assert.equal(published.category, 'OpenStack');
  assert.equal(published.body, 'Body paragraph here.');

  const draft = parseJournalMarkdown(
    'wip-note',
    `---
title: "Draft Note"
date: "2026-11-26"
category: "Linux"
draft: true
---
Unfinished draft.`,
  );
  assert.equal(draft, null);
});

test('filterJournalEntries filters by category and sorts newest first', () => {
  const sample = [
    {
      slug: 'older',
      title: 'Older Linux Note',
      date: '2026-01-10',
      category: 'Linux' as const,
      summary: 'Old',
      body: 'Old',
    },
    {
      slug: 'newer',
      title: 'Newer Linux Note',
      date: '2026-09-12',
      category: 'Linux' as const,
      summary: 'New',
      body: 'New',
    },
    {
      slug: 'net',
      title: 'VLAN Note',
      date: '2026-05-01',
      category: 'Networking' as const,
      summary: 'Net',
      body: 'Net',
    },
  ];

  const all = filterJournalEntries(sample, 'All');
  assert.deepEqual(
    all.map((e) => e.slug),
    ['newer', 'net', 'older'],
  );

  const linuxOnly = filterJournalEntries(sample, 'Linux');
  assert.deepEqual(
    linuxOnly.map((e) => e.slug),
    ['newer', 'older'],
  );
});
