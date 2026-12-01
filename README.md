# atulkayastha.com.np

Personal website for Atul Kayastha, built with Vite, React, TypeScript, and Tailwind CSS.

## Local development

```bash
npm install --legacy-peer-deps
npm run dev
```

The dev server listens on `http://localhost:3000`.

## Type-check and build

```bash
npm run lint
npm run build
```

Static output is written to `dist/` and deployed to GitHub Pages via `.github/workflows/deploy.yml`.

## Content updates

- Main site content lives in `src/data/siteContent.ts`.
- Published Markdown notes placed in `src/content/journal/` automatically enable the Notes section.
