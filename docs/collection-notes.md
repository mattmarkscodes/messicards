# Collection maintenance

## Public inventory

`data/collection.ts` is authoritative for the website. It contains 35 verified
records migrated from the previous chapter files. Every record has a permanent
`id`, a shareable `slug`, structured card facts, front/back images, an optional
long description, and a short `purpose`.

Keep card identity, grading, scarcity, and collecting purpose separate. Population
is context, not an overall score. For a PSA 10, population at 10 matters. For lower
grades, total graded population and the number of 10s add context when recorded.
Narrative purchases can matter regardless of high population.

- Raw cards use `condition: "raw"`, `gradeLabel: "Raw"`, and no grade or grading
  company. They are first-class collection records.
- Population counts have optional `atGrade`, `tens`, `total`, and `asOf` fields.
  Missing counts remain unknown. Existing counts have no known snapshot dates.
- `population.kind: "autograph"` distinguishes autograph grading populations.
- `serial` describes print-run numbering, independently of grading population.
- `grail` is an explicit collector choice. Only the 71 BIS and Pitch Kings 1/1
  currently qualify. The signed Obsidian fills the autograph role.
- `purpose` can be one sentence. Keep the longer description optional.
- Chapter order is controlled in `config/site.ts`; `narrativeOrder` controls
  ordering within a chapter. The chapter is a grouping, not the inventory's file
  structure.
- Keep purchase details and upgrade plans out of all public record fields.

The public `data/value-order.ts` contains IDs ordered for value sorting. Dollar
amounts belong exclusively in the private ledger. See `owner-access.md`.

## Megacracks

`data/megacracks-checklist.ts` is the separate target checklist. It is intentionally
empty until the collector's spreadsheet is reconciled. In this state, the website
shows the nine documented main-set holdings and makes no completion or missing-card
claims. The two Barça Campeón commemorative cards remain in the overall collection
and MGK filter, outside the main-set run.

Import the exact target list with one entry for each base card or main-set insert.
Use `owned-graded`, `owned-raw`, or `missing` only when verified. Set `cardId` for
owned cards to connect them to the corresponding inventory record. The website
then computes base-run and full-checklist completion separately.

Check the collector's existing checklist before adding season ranges, card numbers,
variants, inserts, or missing statuses. Commemorative sets and parallels are outside
this current goal.

## Images and verification

Assets live in `public/cards/` and are referenced as `/cards/filename.jpg`. Preserve
the complete card and slab in the image. The gallery uses `object-fit: contain`.
Do not invent a grade or substitute another copy's image for a raw holding.

```bash
npm run lint
npm test
npm run build
```

The rebuild uses native system typography, so builds do not fetch remote fonts.
The production build uses webpack because Turbopack's PostCSS worker could not
start within the restricted execution environment. `npm run dev` retains Next.js's
default development bundler.
