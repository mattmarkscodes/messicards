# Project Summary

## Current State

AMS Collectibles is a Next.js 16 / React 19 / Tailwind CSS v4 multi-site card collection app. One codebase powers separate card collection sites through `NEXT_PUBLIC_SITE_ID`.

## Active Sites

- `messi` -> messicards.com: mature, functional Netlify deployment.
- `verde` -> verdecards.com: mature, functional Netlify deployment focused on Austin FC / Owen Wolff cards.
- `delealli` -> delecards.com: new site, currently in infancy.

## Retired Legacy Sites

The repository still includes `beckham` and `ronaldo` config/data scaffolding from an earlier phase. These are not active products or deployment targets.

## Key Files

- `lib/site-config.ts`: central environment-based site loader.
- `lib/types.ts`: shared TypeScript interfaces.
- `config/sites/messi.ts`: Messi site configuration.
- `config/sites/verde.ts`: Verde site configuration.
- `config/sites/delealli.ts`: Dele Alli site configuration.
- `data/messi/`: Messi card data.
- `data/verde/`: Verde card data.
- `data/delealli/`: placeholder directory for future Dele Alli data.
- `public/messi/`: Messi card images.
- `public/verde/`: Verde card images.
- `public/delealli/`: placeholder directory for future Dele Alli assets.
- `components/ui/CardGridView.tsx`: responsive card grid and Verde lightbox entry point.
- `components/ui/CardItem.tsx`: detailed card display.
- `components/ui/Lightbox.tsx`: image lightbox.

## Runtime Model

```text
Netlify or local env
  -> NEXT_PUBLIC_SITE_ID
  -> getSiteConfig()
  -> site config, data, theme variables, metadata
  -> rendered Next.js app
```

## Development Commands

```bash
npm run dev
npm run build
npm run lint
```

Useful one-off site runs:

```bash
NEXT_PUBLIC_SITE_ID=messi npm run dev
NEXT_PUBLIC_SITE_ID=verde npm run dev
NEXT_PUBLIC_SITE_ID=delealli npm run dev
```

## Verification Status

Production build succeeds for the app when network access is available for Google font fetching.

Known cleanup still needed:

- Lint is not clean because of dynamic `require()` imports and explicit `any` in `app/page.tsx`.
- `components/ui/Card.tsx` has an empty interface lint issue.
- `components/ui/ParallaxCardScroll.tsx` is legacy/unused and has lint warnings/errors.
- Retired Beckham/Ronaldo placeholders still reference missing image files because those sites are not active.

## Next Priorities

1. Keep Messi and Verde stable while shared code changes are made.
2. Add real Dele Alli data and assets when available.
3. Decide whether to remove or fully quarantine retired Beckham/Ronaldo code paths.
4. Clean lint once the active site model is settled.
