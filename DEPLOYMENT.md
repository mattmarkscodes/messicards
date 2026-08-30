# Deployment Guide

This project deploys [messicards.com](https://messicards.com) from a single Next.js codebase on Netlify.

## Active Deployment Target

- **messicards.com**

## Netlify Setup

1. Set the build command to `npm run build`.
2. Set the publish directory to `.next`.
3. Ensure `@netlify/plugin-nextjs` is enabled through `netlify.toml`.
4. Configure the `messicards.com` custom domain and HTTPS in Netlify.

`NEXT_PUBLIC_SITE_ID` is no longer required. If it remains set for compatibility, set it to `messi`.

## Local Development

```bash
cp .env.example .env.local
npm run dev
```

## Build Verification

Before deploying changes, run:

```bash
npm run build
```

`next/font` fetches Google Fonts during production builds, so local builds need network access unless fonts have already been cached.

## Troubleshooting

### Site shows wrong content

- Confirm `config/sites/messi.ts` has the expected metadata.
- Check `.env.local`; if `NEXT_PUBLIC_SITE_ID` exists, it must be `messi`.
- Clear Netlify cache and redeploy if the site keeps rendering stale content.

### Build fails

- Confirm dependencies are installed with `npm install`.
- Confirm the Netlify build command is `npm run build`.
- Check whether Google font fetching failed because of network restrictions.
- Review missing asset paths in Messi card data if card images fail at runtime.

### Metadata image

The active site config uses `public/messi/og-image.svg` for social previews.
