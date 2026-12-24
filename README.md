# obsolete.

Landing page for [obsolete.](https://github.com/obsoletehq): a scroll-driven 20 second launch film. Sixteen horizon plates hard-cut under one locked arc, the slogan lands, and the page settles on the wordmark with a single link to GitHub.

Built with Angular 21, Tailwind CSS 4 and SSR prerendering.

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
- `src/app/app.ts`: scroll damping and plate transitions
- `src/app/app.html`: film stage, slogan, end card
- `public/plates`: horizon plates
- `public/images`: wordmark assets
