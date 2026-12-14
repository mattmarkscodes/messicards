# Collection maintenance

## Public inventory

`data/collection.ts` is authoritative for the website. It contains 36 earlier
records and 16 new photo-based draft records added in December 2026, for 52
total. Every record has a permanent
`id`, a shareable `slug`, structured card facts, front/back images, an optional
long description, and a short `purpose`.

Keep card identity, grading, scarcity, and collecting purpose separate. Population
is context, not an overall score. For a PSA 10, population at 10 matters. For lower
grades, total graded population and total gems across graders add context when recorded.
Narrative purchases can matter regardless of high population.

- Raw cards use `condition: "raw"`, `gradeLabel: "Raw"`, and no grade or grading
  company. They are first-class collection records.
- Population counts have optional `atGrade`, `gems`, `total`, and `asOf` fields.
  `atGrade` refers to the stated grading company and owned grade. `gems` and
  `total` aggregate multiple graders. Never infer total gems from a PSA 10 count.
  Missing counts remain unknown. Existing counts have no known snapshot dates.
- `population.kind: "autograph"` distinguishes autograph grading populations.
- `serial` describes print-run numbering, independently of grading population.
- `grail` is an explicit collector choice. Only the 71 BIS and Pitch Kings 1/1
  currently qualify. The signed Obsidian fills the autograph role.
- `purpose` can be one sentence. Keep the longer description optional.
- Chapter order is controlled in `config/site.ts`; `narrativeOrder` controls
  ordering within a chapter. The chapter is a grouping, not the inventory's file
  structure.
- `docs/narrative-order-review.md` is the collector-reviewed ordering worksheet.
  Its December 2026 order places International Pursuit before Dominance and
  moves eight records between chapters. The six revised card names were applied
  to public titles and, where applicable, matching set and short titles.
- Keep purchase details and upgrade plans out of all public record fields.

The public `data/value-order.ts` contains IDs ordered for value sorting. The
16 photo-based records have been merged into that relative order using the
collector's December 2026 estimates. Dollar amounts belong exclusively in
the private ledger. See `owner-access.md`.

The 16 new photo-based records have draft public descriptions based on their
backs, including translated Spanish copy. The original front/back pairs are in
`cards-to-be-added/`; optimized full-slab images are in `public/cards/`. The
private worksheet `.private/new-cards-intake.md` supplied all 16 dated
population snapshots and owner estimates, now applied to the public records
and encrypted owner ledger respectively. Its corrections identify the Poderes
and Mega Podium inserts as 2011–12; their permanent card IDs stay unchanged.
Unfilled purchase dates and the Red Pitch Kings purchase cost remain unknown.

## Card Ladder import

The November 29, 2026 export contains 62 entries. All 35 existing site records
were matched: 34 by certificate against their scans and the black 1/1 by its
unique set, variation, card number, and PSA 7 grade. All card numbers and grading
populations are now recorded. The Futera #125 grade was corrected to PSA 9,
confirmed by both its existing scan and the export.

The export's `Population` is the count at its listed condition. It supplies only
`population.atGrade`. Total gems and total population across grading companies
must be supplied separately by the collector. Earlier PSA-only derived gem counts
were removed after the collector clarified this scope. The first two cards now
have explicitly supplied aggregate counts and a November 30, 2026 report date.
The Obsidian count remains an autograph population. The export does not include
population report dates, so `population.asOf` stays unrecorded. Never substitute
a purchase date or import date for a report date.

`Investment` and `Date Purchased` fill private cost and purchase date fields.
Existing collector value estimates, notes, and upgrade plans are preserved;
the previously unrecorded black 1/1 estimate is filled from `Current Value`.
Seller/source and valuation dates are not supplied and remain unknown. Import
provenance is recorded privately, rather than identifying Card Ladder as a seller.

The original CSV, certificate matching, before-import backups, and reconciliation
are in Git-ignored `.private/imports/cardladder-2026-11-29/`. The reconciliation
retains the 27 additional export entries for follow-up, including extra copies,
grades, and variants. They are not automatically published or treated as a
complete Megacracks target checklist. Only the encrypted owner ledger is tracked.

## Collector notes and certificate links

The collector's completed local notes have been applied to all 35 existing graded
records. Population snapshots and private valuation dates use November 30, 2026.
Private costs, dates, valuations, and supplied purchase sources are encrypted;
relative value sorting was refreshed from those valuations. The inventory remains
35 records, with 34 PSA cert links and the BGS certificate shown as text. The
collector explicitly supplied the black 1/1 certificate in these completed notes.

One unresolved entry is Titulómetro #174: its notes list 49 PSA 10s but only four
total gems (and total population 80). Its gem and total-population fields are held
pending confirmation; never copy or infer replacements. Purchase sources remain
unknown for Icons First Goal, 2006 Mundicromo, and 2011–12 Megacracks #53.
The completed notes themselves are preserved unchanged in `.private/`.

The working update file is `.private/collection-updates.txt`. Its `Known`,
`Population`, and `Private` lines reflect current project data. The blank
population fields and `Useful gaps` identify remaining research. Preserve
everything written under `My updates` when refreshing this file; those notes
are pending edits and must not silently replace inventory or private records.

`Cert number` and `Cert URL` map to the optional public `certNumber` and `certUrl`
fields. They are draft inputs until the collector asks to apply the notes.
Verified scan/export certs are prefilled in the notes. The black 1/1 is left
blank because its existing scan conceals the cert. Leave its cert unpublished
until the collector supplies it in their reviewed notes.

The inspector displays a cert number when present. PSA certs link to the matching
official HTTPS `psacard.com/cert/...` record in a new tab; a missing URL can be
derived from the number. Mismatched cert URLs and other domains do not become
links. Non-PSA certs display as text; never send a BGS number to a PSA lookup.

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
