# Design & Anti-Slop Research Notes (Revision 2)

## 1. Anti-Slop Research Synthesis (Reddit, Hacker News, Frontend Skills & Blogs)

Research conducted across Reddit (`r/webdesign`, `r/UI_Design`, `r/SaaS`), Hacker News ("AI slop" UI threads and "Share Your Personal Website" discussions), and anti-slop frontend design guides (Claude `frontend-design` patterns, `TasteSkill`, `Impeccable`, and `Slopstrap` critiques) surfaced the exact signals that make a personal site look AI-generated:

1. **Interlocking SaaS CTA Buttons & Electric Blue Accents:** A solid cobalt/indigo button (`Explore Projects`) next to an outlined secondary button (`Get in Touch`) immediately reads as a generic startup template.
2. **Multi-Font Noise & Unwarranted Monospace:** Mixing 3 fonts and applying monospace to section numbers (`01 · Background`), eyebrows, and ordinary metadata purely to project a "developer vibe."
3. **Over-Explanation & Meta-Commentary:** Writing legends explaining what labels mean (`Hands-on: Configured, operated...`), narrating your own restraint (`"Organized by engineering discipline rather than arbitrary percentages"`, `"Rather than populating placeholder blog posts..."`), and dumping full resume essays upfront instead of leaving room for curiosity.
4. **Template Shells & Empty Placeholder Boxes:** "Practice Profile" sidebar cards duplicating hero text, chunky bordered `[🌙 Dark mode]` pill buttons sitting in random utility bars, and symmetrical 3-column empty camera-icon cards awaiting photos.
5. **Formulaic Punctuation & Prose:** Heavy overuse of em dashes (`—`), short synthetic marketing fragments, and copy interchangeable with any other engineer's portfolio.


---

## 2. Concrete Redesign Decisions

1. **One Single Typeface (`Source Serif 4`):** Eliminates multi-font clash and "developer template" monospace clutter. Weight, italic contrast, and generous spacing create hierarchy naturally.
2. **Warm Archival Paper & Ink Palette:** Replaces SaaS cobalt blue and sterile cool grays with warm unbleached paper (`#F7F6F2`), deep charcoal ink (`#1A1918`), muted graphite (`#5C5A55`), and a single restrained forest-ink accent (`#2E4D42`) — paired with warm obsidian dark mode (`#141413` / `#EAE7DF`).
3. **Minimal Borderless Eclipse Theme Toggle:** Replaces the clunky bordered `[🌙 Dark mode]` button with a quiet, borderless geometric half-moon/eclipse SVG glyph tucked cleanly at the right edge of the minimal header.
