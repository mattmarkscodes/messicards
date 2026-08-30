# AGENTS.md - AI Agent Context Guide

This project is a Next.js 16 application for one active soccer card collection website:

- **messicards.com** - Lionel Messi trading cards

The older multi-site setup has been discontinued. Keep changes focused on the Messi site unless the user explicitly asks to add another site again.

## Architecture

```text
app/layout.tsx
  -> getSiteConfig()
  -> config/sites/messi.ts
  -> data/messi/
  -> public/messi/
  -> rendered messicards.com site
```

`NEXT_PUBLIC_SITE_ID` is optional for local compatibility. If it is set, the only valid value is `messi`; when unset, the app defaults to Messi.

## Project Structure

```text
amscollectibles/
├── app/                         # Next.js App Router
│   ├── layout.tsx               # Metadata, fonts, theme variables
│   ├── page.tsx                 # Messi collection page
│   └── globals.css              # Global styles with CSS variables
├── components/
│   ├── layout/                  # Header/Footer shells
│   └── ui/                      # CardGridView, CardItem, Lightbox
├── config/
│   ├── shared.ts                # Shared theme defaults
│   └── sites/messi.ts           # Messi site config
├── data/messi/                  # Messi card data by narrative section
├── lib/
│   ├── site-config.ts           # Messi config loader
│   ├── types.ts                 # Shared TypeScript interfaces
│   └── utils.ts                 # Utility helpers
└── public/messi/                # Messi images and social preview asset
```

## Critical Files

- `lib/site-config.ts`: returns the Messi site config and validates `NEXT_PUBLIC_SITE_ID` when present.
- `lib/types.ts`: shared interfaces for site config, metadata, sections, and card data.
- `config/sites/messi.ts`: site name, theme, metadata, and narrative section order.
- `app/layout.tsx`: injects theme variables and generates metadata.
- `app/page.tsx`: assembles Messi data into the grid and narrative sections.
- `components/ui/CardGridView.tsx`: responsive collection grid with click-to-scroll behavior.
- `components/ui/CardItem.tsx`: detailed card view and image lightbox entry point.

## Theming

`config/sites/messi.ts` defines the primary Messi theme color and shared defaults:

```typescript
theme: {
  primary: "#1E90FF",
  ...sharedThemeDefaults,
}
```

`app/layout.tsx` injects these as CSS variables:

```tsx
--color-primary: ${siteConfig.theme.primary};
--background: ${siteConfig.theme.background};
--foreground: ${siteConfig.theme.foreground};
```

Only add new theme fields when rendered components actually need them.

## Common Tasks

### Update SEO Metadata

Edit `config/sites/messi.ts`.

### Add or Update Cards

Edit the relevant file in `data/messi/` and make sure any referenced images exist under `public/messi/`.

### Update Shared UI

Use existing components in `components/ui/` as the pattern. Keep layout and behavior compatible with the current Messi data model.

## Verification

Run:

```bash
npm run lint
npm run build
```

Production builds may need network access for `next/font` Google font fetching unless fonts are already cached.

## Deployment

Netlify should build with:

```bash
npm run build
```

Publish directory:

```text
.next
```

No site-selection environment variable is required for production. If `NEXT_PUBLIC_SITE_ID` is still present in local or Netlify settings, keep it set to `messi`.

---

Last Updated: August 30, 2026
