# rvren.github.io — project notes

Personal site for Renjith Rajendran Viswalekshmi, served at the root user-site URL
**https://rvren.github.io**.

## Stack
- React 18 + Vite + TypeScript, Tailwind (`darkMode: "class"`, HSL CSS-var tokens),
  framer-motion, react-router-dom.
- Fonts: **Sora** (display — name/titles, `font-display`), **Inter** (body/sans),
  **Geist Mono** (meta labels/dates). All self-hosted via `@fontsource*` (no CDN).
- Routes: `/` (Home, résumé-driven), `/apps` (every product in detail, one at a time;
  the address picks it, as in `/apps#kinetiq`) and `/sightglass` (standalone product page for the
  Sightglass desktop app). `/cadence` 301s to `/sightglass` — the page was shared at the
  old URL before the app was renamed, so that path has to keep resolving.
- Downloads come from `github.com/rvren/cadence-releases`. That repo name is **frozen**:
  installed copies already poll it, so renaming it would break auto-update for everyone
  running the app. The product is Sightglass; the release bucket keeps its old name.

## Deployment
- Push to `main` → GitHub Actions (`.github/workflows/deploy.yml`) builds and publishes
  `dist/` to GitHub Pages. Node 22.
- `npm run build` copies `index.html` → `dist/404.html` so client-side routes (e.g.
  `/sightglass`) resolve on direct hits / refreshes (SPA fallback). It also copies it to
  `dist/apps.html`, so `/apps` is served with a 200 instead of the fallback's 404 status.

## Conventions

### `/sightglass` is a fully standalone product page
The page must read as a self-contained product landing that can be shared on its own.
**It must not show the owner's personal name/branding or any link back to the
portfolio** — no "← Renjith", no "Back to work", no footer name link. The header on
`/sightglass` is just the theme toggle; the footer is just the "Sightglass · a local-first
desktop app" tagline. The portfolio's own "RRV" mark stays on the home page (`/`) only.
Keep it this way for any future changes to the page.

### Product claims are sourced, not remembered
Everything the product page quotes lives in `src/data/sightglass.ts`, reconciled against
the app's own source and stamped with the version it was checked at. This matters because
the page previously advertised "30+ hand-tuned themes" for an app that ships **seven**,
and described a Pomodoro timer two rewrites after it had become a ten-screen product. When
the app changes, update that file — do not edit counts inline in the page.

### Home page content is sourced too
- Products (cards on `/`) live in `src/data/projects.ts`, each taken from that product's own
  repo README and brand folder; icons are copies in `public/products/`. plinth's repo is
  private, so its card links to an email, not the repo.
- The detail on `/apps` (problems solved, highlights, facts, screens) lives in
  `src/data/apps.ts`, keyed by the product's name and stamped with the commit it was read
  at. A product without an entry there stays on the home shelf and off `/apps`.
  Its `look` holds the product's colours on that page; check a new set for 4.5:1 contrast.
  `appOrder` in the same file sets the order.
- Screens are real captures of the app filled with sample data, never of anyone's own data,
  and the page says so under each app (`shotNote`). They live in `public/apps/<slug>/` as
  WebP: `name.webp` at 2400 px wide (16:10) and `name-sm.webp` at half that; phone screens
  are 960 and 480 px wide (390:844). plinth is private: show only what its public site shows.
- `public/resume.pdf` is the downloadable résumé; `src/data/resume.ts` is reconciled
  against it. Replace the PDF and update that file together.
- "Building now" on the shelf comes from `src/data/activity.json`, a snapshot of each
  product's commits (several repos are private, so the static site cannot ask GitHub).
  The deploy workflow refreshes it on every push and once a day (cron), using the
  `ACTIVITY_TOKEN` secret (fine-grained, read-only Contents + Metadata on the product
  repos, so grant it each new private product repo); without the secret it falls back to the committed file. `npm run activity`
  refreshes the committed copy locally. A product shows as building only with
  a commit in the 3 weeks before the snapshot, and a snapshot older than 30 days shows
  nothing, so a stale deploy never claims work that is not happening.
