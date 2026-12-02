# Collection terminal concept

The Matrix-inspired collection terminal is the only collection interface, at `/`.
The earlier gallery pages, components, and stylesheet have been removed.
`/gallery` redirects to `/`; `/cards/[slug]` redirects to `/?card=[slug]`, which opens
the terminal inspector; `/megacracks` redirects to `/?section=megacracks#collection`.
Unknown card slugs return 404. Private card links retain `owner=1` only to request
server-side session verification; the flag never grants access. Public inventory
and the private owner API are unchanged. Nothing in the terminal language is passed to a shell.

## Commands

| Command | Behavior |
| --- | --- |
| `collection`, `ls`, `dir` | Reset to the full collection |
| `find mgk 2011` | Search public card facts; plain text also works |
| `filter argentina` | Filter by all, club, argentina, mgk, raw, graded, color-match, signed, numbered |
| `sort --pop` | Total population across graders, lowest first; unknown totals last. `sort --population` also works. |
| `open 71bis` | Inspect the true rookie |
| `open 1/1` | Inspect the one-of-one |
| `open 3` | Inspect the third current search result |
| `grails` | Show the two explicitly designated grails |
| `megacracks` | Main-set Barcelona base run |
| `megacracks full` | Main-set base and insert checklist |
| `view --list`, `view --cards`, `view --focus` | Compact file index, visual contact sheet, or images without record details |
| `logout` | Close an owner session and clear private records from the terminal |
| `rain off`, `rain on` | Control the digital rain; respect reduced-motion preferences |
| `clear` | Clear the transcript, preserving filters |
| `minimize` | Hide the command bar behind a bottom-right terminal icon; click it or press `/` to restore |
| `help` | Open the interactive command reference |

Search, filtering, sorting, directory navigation, and inspection also have touch
controls. Typing is optional. The grail scans lead their pinned records, with smaller identifying captions.
Keyboard selection and pointer hover are independent. Result thumbnails load
eagerly from static WebP display copies so filtering, sorting, and layout changes
do not depend on native lazy loading or responsive image candidate selection.
`npm run dev` and `npm run build` generate these copies from the original scans
through `scripts/card-previews.mjs`. Original files are preserved.
The welcome area collapses after a command to make
room for results. The command prompt starts collapsed behind the bottom-right terminal icon.
Click the icon or press `/` to open it: a centered,
compact panel on desktop and a full-width bar on phones. The idle state shows
only the input; command feedback and the expandable log appear after an action.
Examples and keyboard instructions live in the command reference.
The minus button, `minimize` command, or Escape hide the entire bar behind a
44px circular terminal icon fixed to the bottom-right corner of the window on
desktop and phones. The log and any unfinished input are preserved while
minimized; clicking the icon or pressing `/` restores and focuses the input.

The masthead cycles MESSI → GOAT → KING with a short hold, backspacing, and
typing. Reduced-motion preferences and `rain off` keep the title static.

Keyboard: `/` restores and focuses the prompt; Escape minimizes it outside the inspector. Arrow keys and J/K move through the index. Enter
opens a selected record. While typing, Up/Down recall command history and Tab
completes command names. The inspector uses F or Left/Right for card sides, J/K for
adjacent records, and Escape to close. Standard dialog focus trapping is retained.

The exact Megacracks checklist and raw inventory still await the collector's
spreadsheet. The terminal never infers missing ownership from an absent record.

Private amounts and upgrade plans are fetched only after server verification via
`/api/owner/session`. Typing `vault` opens `/10`; the keyword is deliberately
absent from public help, autocomplete, and command history. Public pages have no
sign-in links. The shortcut only navigates to the normal protected sign-in form;
all session verification and private-data checks remain in place.
