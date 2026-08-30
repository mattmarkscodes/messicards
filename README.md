# AMS Collectibles

A Next.js 16 application for [messicards.com](https://messicards.com), a Lionel Messi trading card collection site.

## Active Site

- **messicards.com** - Lionel Messi trading cards, deployed on Netlify.

## Architecture

The app now supports a single site configuration:

```text
messicards.com -> lib/site-config.ts -> config/sites/messi.ts -> app/components
```

`NEXT_PUBLIC_SITE_ID` is optional for local compatibility. If it is set, the only valid value is `messi`; when unset, the app defaults to `messi`.

## Project Structure

```text
amscollectibles/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Metadata, fonts, and theme variables
│   ├── page.tsx            # Messi collection page orchestration
│   └── globals.css         # Tailwind v4 and global CSS variables
├── components/
│   ├── layout/             # Header/Footer shells
│   └── ui/                 # Card, grid, lightbox, and utility UI
├── config/
│   ├── shared.ts
│   └── sites/messi.ts      # Messi site config
├── data/messi/             # Messi card data
├── lib/                    # Types, site loader, utility functions
└── public/messi/           # Messi card images and static assets
```

## Local Development

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

You can also run with the explicit site ID:

```bash
NEXT_PUBLIC_SITE_ID=messi npm run dev
```

## Verification

Build before deployment:

```bash
npm run build
```

Run lint separately:

```bash
npm run lint
```

Production builds require network access for `next/font` Google font fetching unless the fonts are already cached.

## Updating Content

- Site metadata lives in `config/sites/messi.ts`.
- Card data lives in `data/messi/`.
- Static images live in `public/messi/`.
- The central site loader is `lib/site-config.ts`.
- Shared types live in `lib/types.ts`.
