# rvren.github.io — project notes

Personal site for Renjith Rajendran Viswalekshmi, served at the root user-site URL
**https://rvren.github.io**.

## Stack
- React 18 + Vite + TypeScript, Tailwind (`darkMode: "class"`, HSL CSS-var tokens),
  framer-motion, react-router-dom.
- Two looks, kept apart. The portfolio (`/`, `/apps`, `/apps/<slug>`) is white porcelain and
  glass, charcoal and dark glass in the dark theme, set in **Hanken Grotesk**. Its colours and
  materials are in `src/site.css`, all under `.site` (`components/site/Shell.tsx` puts that
  class on). `/sightglass` has its own: **Sora**, **Inter** and **Geist Mono**, with the tokens
  in `src/index.css`. Fonts are self-hosted via `@fontsource*` (no CDN).
- Routes: `/` (the apps as icons, with the résumé below), `/apps` (every app in one glass, or
  as a list), `/apps/<slug>` (everything about one app) and `/sightglass` (standalone product
  page for the Sightglass desktop app). Two old addresses have to keep resolving because they
  were shared: `/cadence` goes to `/sightglass`, and `/apps#kinetiq` to `/apps/kinetiq`.
- Downloads come from `github.com/rvren/cadence-releases`. That repo name is **frozen**:
  installed copies already poll it, so renaming it would break auto-update for everyone
  running the app. The product is Sightglass; the release bucket keeps its old name.

## Deployment
- Push to `main` → GitHub Actions (`.github/workflows/deploy.yml`) builds and publishes
  `dist/` to GitHub Pages. Node 22.
- GitHub Pages does not know the client-side routes, so `scripts/pages.ts` (a Vite plugin)
  writes a copy of `index.html` for `/apps` and for each app at build time, each with its own
  title and description for link previews, and `404.html` for everything else.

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
- The skills are a lens whose ring turns to a group (`components/home/Ring.tsx`). Their logos are
  in `public/logos`, matched by name in `src/data/logos.ts`. Use only a tool's real logo, from an
  openly licensed set (add it to `LICENSES.txt` there); a tool without one stays a word. The apps
  shown for a tool are those with it in their `tags` (`src/data/tools.ts`).
- Long pages have a floating menu (`components/site/Sections.tsx`). Its sections need an `id` and
  `scroll-mt-24`; do not repeat them in the bar at the top.
- What a page says in threes and fours gets a drawing each (`components/site/Tile.tsx`): a small
  thing of the icons' porcelain and of glass in the app's own colour, on the bare page, and the
  words below. The drawings are in `components/art`, made from the parts in `kit.tsx` (`Clay`,
  `Glass`, `Dip`, `Etch`, `Cut`) and in their colours only, so they follow the app and the theme.
  One for each of an app's `useCases`, in the same order; without them the app's mark is shown.
  Start each with `<From x>`, its left edge, so that it lines up with its words. A drawing says
  what its text says, and no number the text does not. Keep the glass for what the text is about.
- Email opens a panel (`components/site/Email.tsx`), as a bare `mailto:` link does nothing for a
  reader without a mail app. Use it for every address.
- Motion on the portfolio: mark what should come up as it is scrolled to with `data-rise`, and a
  number that counts up with `data-count` (`src/lib/motion.ts`). Changes of page, view and theme
  go through `src/lib/go.ts`, which uses view transitions where the browser has them. Rows that
  open are `components/site/Fold.tsx`. All of it is off for a reader who asked for less motion.
- Products live in `src/data/projects.ts`, each taken from that product's own repo README and
  brand folder; icon files are copies in `public/products/`. plinth's repo is private, so its
  page links to an email, not the repo.
- The detail on an app's page (problems solved, highlights, facts, screens) lives in
  `src/data/apps.ts`, keyed by the product's name and stamped with the commit it was read at.
  A product without an entry there still gets a page, with what `projects.ts` says about it.
- **Adding an app:** an entry in `projects.ts` is enough. Then, as they are ready: its place in
  `appOrder` and its detail in `apps.ts`, and its mark in `components/site/marks.tsx` (without
  one, its icon file shows in the glass).
- The home page never grows past two rows of four. Up to eight apps are all there, and while there
  are fewer the place after the last is marked out for the next one (`home/Next.tsx`); past that it
  shows the first seven of `appOrder` and a lens with the rest, which opens `/apps`. To see the
  site with more apps, run the dev server and open `/?apps=24` (stand-ins, never in a build).
- Screens are real captures of the app filled with sample data, never of anyone's own data,
  and the page says so under each app (`shotNote`). They live in `public/apps/<slug>/` as
  WebP: `name.webp` at 2400 px wide (16:10) and `name-sm.webp` at half that; phone screens
  are 960 and 480 px wide (390:844). plinth is private: show only what its public site shows.
- `public/resume.pdf` is the downloadable résumé; `src/data/resume.ts` is reconciled
  against it. Replace the PDF and update that file together.
- The Rafay role is the UI only. Say that the team builds the UI of a product, never that it
  builds the product, there and in the descriptions in `index.html`.
- "Building now" on an app's page comes from `src/data/activity.json`, a snapshot of each
  product's commits (several repos are private, so the static site cannot ask GitHub).
  The deploy workflow refreshes it on every push and once a day (cron), using the
  `ACTIVITY_TOKEN` secret (fine-grained, read-only Contents + Metadata on the product
  repos, so grant it each new private product repo); without the secret it falls back to the committed file. `npm run activity`
  refreshes the committed copy locally. A product shows as building only with
  a commit in the 3 weeks before the snapshot, and a snapshot older than 30 days shows
  nothing, so a stale deploy never claims work that is not happening.
