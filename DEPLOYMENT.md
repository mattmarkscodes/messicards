# Deployment Guide

This guide explains how to deploy the three soccer card websites to Netlify.

## Overview

This project powers three separate websites from a single codebase:
- **messicards.com** - Lionel Messi trading cards
- **beckhamcards.com** - David Beckham trading cards
- **ronaldocards.com** - Cristiano Ronaldo trading cards

Each site shares the same design system and components but displays different content based on the `NEXT_PUBLIC_SITE_ID` environment variable.

## Prerequisites

1. GitHub account with this repository
2. Netlify account
3. Domain names (messicards.com, beckhamcards.com, ronaldocards.com)

## Deployment Steps

### 1. Create Three Netlify Sites

For each website, you'll need to create a separate Netlify site:

#### Site 1: Messi Cards
1. Log in to Netlify
2. Click "Add new site" → "Import an existing project"
3. Connect to your GitHub repository
4. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
5. Add environment variable:
   - **Key:** `NEXT_PUBLIC_SITE_ID`
   - **Value:** `messi`
6. Deploy the site
7. Configure custom domain: `messicards.com`

#### Site 2: Beckham Cards
1. Repeat the same process
2. Set environment variable:
   - **Key:** `NEXT_PUBLIC_SITE_ID`
   - **Value:** `beckham`
3. Configure custom domain: `beckhamcards.com`

#### Site 3: Ronaldo Cards
1. Repeat the same process
2. Set environment variable:
   - **Key:** `NEXT_PUBLIC_SITE_ID`
   - **Value:** `ronaldo`
3. Configure custom domain: `ronaldocards.com`

### 2. Configure Automatic Deployments

Each Netlify site will automatically deploy when you push to the main branch. All three sites will rebuild with their respective configurations.

### 3. Domain Configuration

For each site in Netlify:
1. Go to "Domain settings"
2. Add your custom domain
3. Configure DNS settings as instructed by Netlify
4. Enable HTTPS (automatic with Netlify)

## Environment Variables

Each Netlify site requires the following environment variable:

| Variable | Description | Values |
|----------|-------------|--------|
| `NEXT_PUBLIC_SITE_ID` | Determines which site configuration to use | `messi`, `beckham`, or `ronaldo` |

## Local Development

To test different sites locally:

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local` and set the site ID:
   ```
   NEXT_PUBLIC_SITE_ID=messi
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. To test a different site, change the `NEXT_PUBLIC_SITE_ID` value and restart the dev server.

## Build Verification

Before deploying, verify each site builds correctly:

```bash
# Test Messi site
NEXT_PUBLIC_SITE_ID=messi npm run build

# Test Beckham site
NEXT_PUBLIC_SITE_ID=beckham npm run build

# Test Ronaldo site
NEXT_PUBLIC_SITE_ID=ronaldo npm run build
```

## Troubleshooting

### Site shows wrong content
- Verify the `NEXT_PUBLIC_SITE_ID` environment variable is set correctly in Netlify
- Clear the build cache and redeploy

### Build fails
- Check that all dependencies are installed
- Verify the build command is `npm run build`
- Check the build logs in Netlify for specific errors

### Styling issues
- Ensure Tailwind CSS is properly configured
- Check that `postcss.config.mjs` is present
- Verify CSS variables are being applied

## Continuous Deployment

When you push changes to the main branch:
1. All three Netlify sites will automatically trigger a build
2. Each site will build with its respective `NEXT_PUBLIC_SITE_ID`
3. Changes will be live once the build completes

## Adding a Fourth Site

To add another site in the future:

1. Create a new site configuration in `config/sites/`
2. Update the `SiteConfig` type in `lib/types.ts`
3. Update the `getSiteConfig()` function in `lib/site-config.ts`
4. Create a new Netlify site with the appropriate `NEXT_PUBLIC_SITE_ID`

## Support

For issues or questions:
- Check the main README.md for project documentation
- Review Netlify build logs for deployment issues
- Verify environment variables are set correctly
