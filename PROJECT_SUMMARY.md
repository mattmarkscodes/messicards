# Project Summary

## Current State

AMS Collectibles is a Next.js 16 / React 19 / Tailwind CSS v4 multi-site card collection app. One codebase powers separate card collection sites through `NEXT_PUBLIC_SITE_ID`.

## Active Sites

- `messi` -> messicards.com: mature, functional Netlify deployment.
- `verde` -> verdecards.com: mature, functional Netlify deployment focused on Austin FC / Owen Wolff cards.
- `delealli` -> delecards.com: new site, currently in infancy.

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

## Next Priorities

1. Keep Messi and Verde stable while shared code changes are made.
2. Add real Dele Alli data and assets when available.
