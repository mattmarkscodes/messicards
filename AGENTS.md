# AGENTS.md — Messi Cards

This is the Next.js 16 application for **messicards.com** only. Keep changes focused on the Messi collection.

## Architecture

- `config/site.ts`: the single site configuration, imported directly by pages and components. No config loader, site IDs, or site-selection environment variables.
- `data/`: card data by narrative era, exported through `data/index.ts`.
- `public/cards/`: card images, referenced as `/cards/filename.jpg`.
- `public/og-image.svg`: social preview image.
- `app/page.tsx`: builds one ordered collection for the grid and continuous card details.
- `app/layout.tsx`: SEO metadata, fonts, and CSS theme variables.
- `components/ui/`: collection grid, card details, and lightbox.
- `components/layout/NavigationPills.tsx`: optional navigation preserved but currently hidden.
- `lib/types.ts`: collection and config interfaces.
- `lib/card-sort.ts`: collection sorting.
- `docs/`: deployment instructions and collection writing notes. Live card data is authoritative.

## Development

```bash
npm run dev
```

No environment variables are required. `npm start` serves a production build.

## Changes

- Update site metadata, theme, and era order in `config/site.ts`.
- Add or update cards in the appropriate `data/` file and confirm referenced assets exist in `public/cards/`.
- Preserve existing filters, sorting, lightbox behavior, and the era order when refactoring UI.
- Preserve redirects from legacy `/messi/` asset URLs in `next.config.ts`.
- Only add config or theme fields when rendered components need them.

## Verification

```bash
npm run lint
npm run build
```

Production builds may need network access for `next/font` Google Fonts fetching unless fonts are cached.

## Deployment

Netlify builds from the repository root with `npm run build` and publish directory `.next`, using `@netlify/plugin-nextjs` in `netlify.toml`. Production serves messicards.com. See `docs/deployment.md`.
