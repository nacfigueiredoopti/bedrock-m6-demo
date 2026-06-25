# M6+ demo

A React + Vite single-page demo that mimics the M6+ (ex-6play) streaming portal
layout: header with the M6+ wordmark and category nav, a hero feature, a live
"Direct" strip, a ranked Top 10 row, and Netflix-style content rows.

> Demonstration / educational mockup only. Program titles are factual; artwork
> uses generated gradients and openly-licensed placeholder photos (Lorem Picsum).
> Not affiliated with or endorsed by Groupe M6. No M6 copyrighted assets are
> bundled — drop your own licensed images in `public/` and set `img` on items in
> `src/data.js` to use them.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the build
```

## Deploy

Configured for Netlify via `netlify.toml` (build: `npm run build`, publish: `dist`).
