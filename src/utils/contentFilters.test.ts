import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALAN_KAY_QUOTE,
  COMMUNITY_ENTRY,
  EXPERIENCE_ENTRIES,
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
} from './contentFilters';

test('agreed homepage introduction and Alan Kay quote remain verbatim', () => {
  assert.equal(
    SITE_PROFILE.openingParagraph,
    "I enjoy figuring things out, exploring unfamiliar places, and having conversations that leave me thinking. Sometimes that curiosity takes me into technology; other times, into people, places, and ideas. I'm still figuring plenty of things out, and this is a small corner of the internet for some of what I've worked on, learned, and found interesting.",
  );

  assert.equal(
    ALAN_KAY_QUOTE.text,
    'The Internet was done so well that most people think of it as a natural resource like the Pacific Ocean, rather than something that was man-made. When was the last time a technology with a scale like that was so error-free?',
  );
  assert.equal(ALAN_KAY_QUOTE.attribution, '— Alan Kay, Dr Dobb’s Journal (2012)');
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

test('technical domains keep three distinct depth levels and omit removed items', () => {
  const counts = countCapabilitiesByDepth(TECHNICAL_DOMAINS);
  assert.equal(counts.all, counts['hands-on'] + counts.researched + counts.conceptual);
  assert.ok(counts['hands-on'] > 0);
  assert.ok(counts.researched > 0);
  assert.ok(counts.conceptual > 0);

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

test('selected work includes NEXT 2019, Ubuntu setup, and stays discreet on client internals', () => {
  const ids = PROJECTS.map((p) => p.id);
  assert.ok(ids.includes('personal-openstack-lab'));
  assert.ok(ids.includes('next-2019'));
  assert.ok(ids.includes('booking-management-tool'));
  assert.ok(ids.includes('client-display-troubleshooting'));
  assert.ok(ids.includes('internal-ubuntu-customisation'));
  assert.ok(ids.includes('automation-workflows'));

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
    'Selected Work entries should not display organization or Personal experiment keyword tags',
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
