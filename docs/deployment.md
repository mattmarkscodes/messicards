# Deployment

[messicards.com](https://messicards.com) runs as one Next.js project on Netlify.

## Netlify settings

- Existing project: `messicardscom`.
- Connected repository: `mattmarkscodes/messicards`.
- Production branch: `main`.
- Base and package directory: repository root (leave empty).
- Build command: `npm run build`.
- Publish directory: `.next`.
- Next.js adapter: `@netlify/plugin-nextjs`, declared in `netlify.toml`.
- Keep the existing messicards.com / www.messicards.com domain configuration and HTTPS.
- No site-selection environment variable is used. Remove `NEXT_PUBLIC_SITE_ID` from Netlify when migrating.

## Local Git remote

The GitHub repository was renamed from `mattmarkscodes/ams-collectibles` to `mattmarkscodes/messicards`, preserving its history. The existing Netlify project is connected to the renamed repository. Update each local checkout's remote:

```bash
git remote set-url origin https://github.com/mattmarkscodes/messicards.git
git remote -v
```

The local directory name does not affect Git pushes. Keep `main` tracking `origin/main`. Commits pushed to `main` trigger the existing Netlify project's production build.

## Retired Verde deployment

The separate Netlify project `verdecards` is disabled and its automatic builds are stopped (November 28, 2026). It is retained for recovery and can be re-enabled if needed. Do not modify unrelated Netlify projects.

## Before deployment

```bash
npm run lint
npm test
npm run build
```

Builds use native system fonts and webpack, with no remote font fetch. Check the terminal home page, filters, sorting, card inspector, Megacracks run, and lightbox. Existing `/cards/[slug]` and `/megacracks` links must redirect into the terminal, with no gallery design rendered. Legacy `/messi/filename.jpg` links redirect to `/cards/filename.jpg`; `/messi/og-image.svg` redirects to `/og-image.svg`.

## Local workflow

```bash
npm install
npm run dev
```

No `.env.local` file is needed. `npm start` serves the production build after `npm run build`.
