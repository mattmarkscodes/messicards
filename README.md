# Messi Cards

The Next.js 16 website for [messicards.com](https://messicards.com), a personal Lionel Messi trading card collection. Built with React 19 and Tailwind CSS v4, deployed on Netlify.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000. No environment variables or site selection are needed.

```bash
npm run lint
npm run build
npm start
```

`npm start` serves the production build. Production builds fetch Google Fonts through `next/font` and need network access unless fonts are cached.

## Project structure

```text
app/                   Pages, metadata, fonts, and global styles
components/ui/         Collection grid, card details, and lightbox
components/layout/     Optional navigation pills (currently hidden)
config/site.ts         Site name, theme, SEO metadata, and era order
data/                  Card data organized by narrative era
lib/                   Types, sorting, and utility functions
public/cards/          Card images
public/og-image.svg    Social preview
docs/                  Deployment guide and collection writing notes
```

## Updating the collection

Edit the appropriate era file in `data/` and put its images in `public/cards/`. Image paths in card data start with `/cards/`. The grid and card details share the same ordered collection. The All, Club, Argentina, and MGK filters and narrative, chronological, and value sorting work from this data.

Site identity, metadata, colors, and era order live in `config/site.ts`. Existing `/messi/` asset URLs redirect to their new locations through `next.config.ts`.

See [the deployment guide](docs/deployment.md) for Netlify setup. Collection writing notes in `docs/collection-notes.md` are reference material; `data/` is the source of truth for the live collection.
