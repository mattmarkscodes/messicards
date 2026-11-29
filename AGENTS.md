# AGENTS.md — Messi Cards

This is the Next.js 16 application for **messicards.com** only. Keep changes focused on the Messi collection.

## Architecture

- `config/site.ts`: the single site configuration, imported directly by pages and components. No config loader, site IDs, or site-selection environment variables.
- `data/collection.ts`: authoritative structured public inventory; no financial or upgrade fields.
- `data/megacracks-checklist.ts`: verified main-set target checklist, separate from inventory.
- `data/value-order.ts`: public relative value sorting, no dollar amounts.
- `data/owner-ledger.enc.json`: encrypted private ledger; plaintext in Git-ignored `.private/`.
- `public/cards/`: card images, referenced as `/cards/filename.jpg`.
- `public/og-image.svg`: social preview image.
- `app/page.tsx`: terminal collection interface, including featured grails, inspection, and the Megacracks run.
- `app/cards/[slug]/page.tsx` and `app/megacracks/page.tsx`: redirect-only compatibility routes into the terminal. Do not restore the retired gallery design.
- `app/10/` and `app/api/owner/`: server-verified private owner access.
- `app/layout.tsx`: SEO metadata and native typography.
- `app/globals.css`: dark base styles, accessibility helpers, and shared lightbox layout.
- `app/terminal.css` and `components/terminal/`: the sole collection visual system and UI.
- `components/collection/`: private owner access, Identity callbacks, and shared icons.
- `components/ui/Lightbox.tsx`: accessible modal image viewer.
- `lib/types.ts`: collection and config interfaces.
- `lib/card-sort.ts`: collection sorting.
- `docs/`: deployment instructions and collection writing notes. Live card data is authoritative.

## Development

```bash
npm run dev
```

The public collection requires no environment variables. Owner access uses the private variables in `.env.example`; see `docs/owner-access.md`. `npm start` serves a production build.

## Changes

- Update site metadata, theme, and era order in `config/site.ts`.
- Add or update public cards in `data/collection.ts` and confirm referenced assets exist.
- Keep permanent IDs stable. Keep private costs, sources, and upgrade plans in the encrypted ledger.
- Never commit `.private/`, `.env.local`, or encryption keys.
- Never infer missing checklist ownership from absence in the public collection.
- Preserve existing filters, sorting, lightbox behavior, and the era order when refactoring UI.
- Preserve redirects from legacy `/messi/` asset URLs in `next.config.ts`.
- Only add config or theme fields when rendered components need them.

## Verification

```bash
npm run lint
npm test
npm run build
```

Production builds use native fonts and webpack; no Google Fonts network access is needed.

## Deployment

Netlify builds from the repository root with `npm run build` and publish directory `.next`, using `@netlify/plugin-nextjs` in `netlify.toml`. Production serves messicards.com. See `docs/deployment.md`.
