# Messi Cards

A mobile-first collection browser for messicards.com. Built with Next.js 16 and
React, hosted on Netlify.

```bash
npm install
npm run dev
```

The public collection needs no environment variables. Open `http://localhost:3000`.

- `/`: Matrix-inspired collection terminal, commands, touch navigation, card inspection.
- `/cards/[slug]`: individual cards, front/back inspection, population snapshots,
  collecting purpose, optional longer story.
- `/megacracks`: Barcelona main-set run; exact target checklist awaits import.
- `/owner`: authenticated, read-only private costs, values, and upgrade pursuits.

Records are maintained through coding tools. The public inventory is
`data/collection.ts`; financial records are encrypted separately.

See [terminal commands](docs/terminal.md), [collection maintenance](docs/collection-notes.md),
[owner access](docs/owner-access.md), and [deployment](docs/deployment.md).

```bash
npm run lint
npm test
npm run build
```
