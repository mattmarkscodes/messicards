# Project Summary

## Current State

AMS Collectibles is a Next.js 16 / React 19 / Tailwind CSS v4 card collection app for messicards.com.

## Active Site

- `messi` -> messicards.com: mature, functional Netlify deployment.

## Key Files

- `lib/site-config.ts`: central Messi site config loader.
- `lib/types.ts`: shared TypeScript interfaces.
- `config/sites/messi.ts`: Messi site configuration.
- `data/messi/`: Messi card data.
- `public/messi/`: Messi card images.
- `components/ui/CardGridView.tsx`: responsive card grid.
- `components/ui/CardItem.tsx`: detailed card display.
- `components/ui/Lightbox.tsx`: image lightbox.

## Runtime Model

```text
Next.js app
  -> getSiteConfig()
  -> Messi config, data, theme variables, metadata
  -> rendered messicards.com site
```

## Development Commands

```bash
npm run dev
npm run build
npm run lint
```

`NEXT_PUBLIC_SITE_ID=messi` is accepted but optional.

## Verification Status

Production build succeeds for the app when network access is available for Google font fetching.

## Next Priorities

1. Keep Messi card data and images accurate.
2. Keep Netlify configured for messicards.com only.
