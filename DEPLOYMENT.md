# Deployment Guide

This project deploys multiple soccer card websites from one Next.js codebase using Netlify environment variables.

## Active Deployment Targets

- **messicards.com**: `NEXT_PUBLIC_SITE_ID=messi`
- **verdecards.com**: `NEXT_PUBLIC_SITE_ID=verde`
- **delecards.com**: `NEXT_PUBLIC_SITE_ID=delealli`

Messi and Verde are functional production deployments. Dele Alli is a new site and may remain sparse while content and assets are added.

## Retired Targets

`beckham` and `ronaldo` scaffolding still exists in the repository, but Beckham and Ronaldo sites are no longer needed and should not be configured as active Netlify deployments.

## Netlify Setup

Create one Netlify site per active domain, all connected to this same repository.

For each site:

1. Set the build command to `npm run build`.
2. Set the publish directory to `.next`.
3. Ensure `@netlify/plugin-nextjs` is enabled through `netlify.toml`.
4. Add `NEXT_PUBLIC_SITE_ID` with the value for that domain.
5. Configure the custom domain and HTTPS in Netlify.

## Environment Variables

| Variable | Description | Active values |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_ID` | Selects which site configuration to render at build time | `messi`, `verde`, `delealli` |

The code currently still recognizes legacy values `beckham` and `ronaldo`, but those are not active deployment targets.

## Local Development

```bash
cp .env.example .env.local
```

Set `.env.local` to the site you want to inspect:

```text
NEXT_PUBLIC_SITE_ID=verde
```

Then run:

```bash
npm run dev
```

You can also run a one-off site locally:

```bash
NEXT_PUBLIC_SITE_ID=messi npm run dev
NEXT_PUBLIC_SITE_ID=verde npm run dev
NEXT_PUBLIC_SITE_ID=delealli npm run dev
```

## Build Verification

Before deploying shared changes, verify the active sites:

```bash
NEXT_PUBLIC_SITE_ID=messi npm run build
NEXT_PUBLIC_SITE_ID=verde npm run build
NEXT_PUBLIC_SITE_ID=delealli npm run build
```

`next/font` fetches Google Fonts during production builds, so local builds need network access unless fonts have already been cached.

## Troubleshooting

### Site shows wrong content

- Check `NEXT_PUBLIC_SITE_ID` in Netlify.
- Check `.env.local` for local development.
- Clear Netlify cache and redeploy if a site keeps rendering stale content.

### Build fails

- Confirm dependencies are installed with `npm install`.
- Confirm the Netlify build command is `npm run build`.
- Check whether Google font fetching failed because of network restrictions.
- Review missing asset paths in site data if card images fail at runtime.

### Metadata images

Each active site config has an `ogImage` field pointing at a file under `public/<site>/`. If you change those paths, add the matching asset before relying on social previews.
