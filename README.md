# AMS Collectibles

A Next.js 16 application for soccer card collection sites powered by one shared codebase.

## Active Sites

- **[messicards.com](https://messicards.com)** - Lionel Messi trading cards. Fully functional and deployed on Netlify.
- **verdecards.com** - Austin FC / Owen Wolff trading cards. Fully functional and deployed on Netlify.
- **delecards.com** - Dele Alli trading cards. New site, currently in infancy.

## Architecture

The app uses an environment-selected site configuration:

```text
NEXT_PUBLIC_SITE_ID -> lib/site-config.ts -> config/sites/* -> shared app/components
```

Valid site IDs:

- `messi`
- `verde`
- `delealli`

## Project Structure

```text
amscollectibles/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Site-aware metadata, fonts, theme variables
│   ├── page.tsx            # Home/collection page orchestration
│   └── globals.css         # Tailwind v4 and global CSS variables
├── components/
│   ├── layout/             # Header/Footer shells
│   └── ui/                 # Card, grid, lightbox, and utility UI
├── config/
│   ├── shared.ts
│   └── sites/              # Site-specific config
├── data/                   # Site-specific card data
├── lib/                    # Types, site loader, utility functions
└── public/                 # Site-specific card images and static assets
```

## Local Development

Install dependencies:

```bash
npm install
```

Run a site locally:

```bash
NEXT_PUBLIC_SITE_ID=messi npm run dev
NEXT_PUBLIC_SITE_ID=verde npm run dev
NEXT_PUBLIC_SITE_ID=delealli npm run dev
```

The project defaults to `messi` if `NEXT_PUBLIC_SITE_ID` is not set. The current `.env.local` may point at an in-progress site, so check it before assuming what the dev server will render.

## Verification

Build the active sites before deployment:

```bash
NEXT_PUBLIC_SITE_ID=messi npm run build
NEXT_PUBLIC_SITE_ID=verde npm run build
NEXT_PUBLIC_SITE_ID=delealli npm run build
```

Run lint separately:

```bash
npm run lint
```

Production builds require network access for `next/font` Google font fetching unless the fonts are already cached.

## Adding or Updating Site Content

- Site metadata lives in `config/sites/*.ts`.
- Card data lives in `data/<site>/`.
- Static images live in `public/<site>/`.
- The central site loader is `lib/site-config.ts`.
- Shared types live in `lib/types.ts`.

For new active sites, add the site ID to the types and loader, create `config/sites/<id>.ts`, `data/<id>/`, and `public/<id>/`, then deploy a Netlify site with `NEXT_PUBLIC_SITE_ID=<id>`.
