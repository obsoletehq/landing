# obsolete.

Landing page for [obsolete.](https://github.com/obsoletehq): a scroll-driven 20 second launch film. Sixteen horizon plates hard-cut under one locked arc, the slogan lands, and the page settles on the wordmark with a single link to GitHub.

Built with Angular 21, Tailwind CSS 4 and SSR prerendering. Deployed on Vercel at [obsolete.cv](https://obsolete.cv).

<img width="1344" height="336" alt="obsolete-banner2" src="https://github.com/user-attachments/assets/5fe6a752-4c88-496a-b5af-d18394f37d62" />

## Run locally

```bash
npm install
npm run dev
```

The dev server listens on `http://localhost:3000`.

## Build

```bash
npm run build
npm run serve:ssr:app
```

The production build lands in `dist/app`: `dist/app/browser` holds the static files and `dist/app/server/server.mjs` serves them with prerendered HTML.

## Checks

```bash
npm run lint
npm test -- --watch=false
```

## Layout

- `src/app/film-sequence.ts`: plate order, timings, sky colors and slogan copy
- `src/app/app.ts`: scroll damping, plate transitions and progressive plate loading
- `src/app/app.html`: film stage, slogan, end card
- `public/plates`: horizon plates, AVIF with WebP fallback, inline blurred placeholder per plate, mounted two cuts ahead of the playhead and warmed in the background
- `public/fonts`: self-hosted Newsreader and Geist Mono latin subsets
- `public/robots.txt`, `public/llms.txt`, `public/.well-known/ard.json`: crawler and agent discovery files
- `vercel.json`: security headers and long-lived asset caching
