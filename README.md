# Messi Cards

A mobile-first collection browser for messicards.com. Built with Next.js 16 and
React, hosted on Netlify.

```bash
npm install
npm run dev
```

The public collection needs no environment variables. Open `http://localhost:3000`.

- `/`: Matrix-inspired collection terminal, commands, touch navigation, card inspection.
- `/?card=[slug]`: opens a card in the terminal inspector, including scans,
  population snapshots, collecting purpose, and optional longer story.
- `/?section=megacracks`: terminal Barcelona main-set run; exact target checklist awaits import.
- `/10`: authenticated, read-only private costs, values, and upgrade pursuits.

The original gallery design and its components have been removed. Existing
`/cards/[slug]` and `/megacracks` links permanently redirect to their terminal views;
`/gallery` redirects to `/`.

Records are maintained through coding tools. The public inventory is
`data/collection.ts`; financial records are encrypted separately.

See [terminal commands](docs/terminal.md), [collection maintenance](docs/collection-notes.md),
[owner access](docs/owner-access.md), and [deployment](docs/deployment.md).

```bash
npm run lint
npm test
npm run build
```
