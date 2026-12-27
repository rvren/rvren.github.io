# rvren.github.io

Personal site of **Renjith Rajendran Viswalekshmi** — Frontend Engineering Leader.
Built with React + Vite + TypeScript, Tailwind, and framer-motion. Served at the
root user-site URL **https://rvren.github.io**.

Includes a page for every app (`/apps/<name>`), a standalone product page for **Sightglass** (`/sightglass`) and links to the
live **BuildBoard** app.

## Development

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check, build to dist/, and write a page for every route
npm run preview  # preview the production build locally
```

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the app
and publishes `dist/` to GitHub Pages. The build writes a copy of `index.html` for
`/apps` and each app, and `404.html` for the other client-side routes (e.g.
`/sightglass`), so they resolve on direct hits and refreshes.
