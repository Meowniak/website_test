# Updating Content & Deploying `atulkayastha.com.np` to GitHub Pages

## 1. Updating Personal Content

All structured content is separated from presentation code inside `src/data/siteContent.ts`:

- **Introduction, Beyond the Terminal, quotation, & contact links:** Edit `SITE_PROFILE` and `ALAN_KAY_QUOTE` in `src/data/siteContent.ts`.
- **Work & Community:** Edit `EXPERIENCE_ENTRIES` and `COMMUNITY_ENTRY` (local logo assets live under `public/logos/`).
- **Technical domains:** Edit `TECHNICAL_DOMAINS` (`depth` supports `'hands-on'`, `'researched'`, or `'conceptual'`).
- **Selected work:** Edit `PROJECTS` (`weight` supports `'fuller'` or `'brief'`).
- **Notes (hidden until populated):** Drop `.md` files into `src/content/journal/` following `src/content/journal/README.md`. Both the Notes section and its navigation link appear automatically once a published `.md` file exists.

---

## 2. Multi-Site GitHub Pages Setup (Same Account)

Your GitHub account (`Meowniak`) cleanly supports multiple custom domains across separate repositories:

- `Meowniak/meowniak.github.io` → `mandap.com.np` (already deployed — leave untouched)
- `Meowniak/canopyx` → `canopyx.mandap.com.np` (already deployed — leave untouched)
- Dedicated personal portfolio repository → `atulkayastha.com.np` (`public/CNAME` is pre-configured)

Because `public/CNAME` contains `atulkayastha.com.np`, Vite copies it into `dist/CNAME` on every build so GitHub Pages preserves your custom domain automatically. Since a custom domain serves at root (`/`), `vite.config.ts` keeps default root base path (`/`).

---

## 3. Clean Deployment Workflow

A static GitHub Actions workflow is configured at `.github/workflows/deploy.yml`:

1. Push this codebase to your `atulkayastha.com.np` repository on the `main` branch (or clean/replace the broken branch history if resetting that repo).
2. In GitHub: **Repository Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Under **Custom domain**, enter `atulkayastha.com.np` and enable **Enforce HTTPS** once DNS verification passes.
4. Ensure your `.com.np` DNS records for `atulkayastha.com.np` point to GitHub Pages A records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and/or `www` CNAME to `meowniak.github.io`.
5. Every push to `main` builds `dist/` and deploys automatically with zero backend dependencies.
