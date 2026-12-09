# Route content and illustrations

Authored content (copy, URLs, lists, tuning data) stays out of markup. This file covers where a route's content lives and how it is written. Personal content is still off-limits unless the user asks (see `AGENTS.md`).

## Where content lives

- A route's content goes in its `content.tsx`, and the types of that data go in its `types.ts`.
- Content that is part of one of the route's illustrations (labels, quotes, AT text, plotted data) belongs beside the drawing code in the route's `illustrations.tsx` instead (`RETENTION_SERIES` lives in `rendezvous-and-meet-cute/illustrations.tsx`).
- Captions that a page puts around an illustration aren't part of the illustration, so they stay in `content.tsx`.
- A self-contained component's content goes in a `content.ts` beside it (`PrimaryNav/content.ts`). Content that belongs to a page reaches components as props (`TIPS` lives in `app/content.tsx`, not in `SpokenTips/`).

## Import direction

Imports between `content.tsx` and `illustrations.tsx` run one way. `content.tsx` may import from `illustrations.tsx`, either an illustration to place in its data (like `CapabilityTable`) or a fact that a caption repeats. `illustrations.tsx` never imports from `content.tsx`.

## Writing content constants

- Annotate content constants with their item type when one exists (`EXPERIENCES: Experience[]`), and list each object's keys in the type's declared order.
- Author data in units that are easy to tune, and convert it in code (`DOT_POSITIONS` divides grid values by 48).
- Group entries in a list under short `//` headings (`// Engineering`, `// Absurd (real world)`), and state the order above the list (`// General order: highest -> lowest, leftmost -> rightmost`).
- Dates are `YYYY-MM` or `YYYY-MM-DD` strings, rendered in `<time dateTime>`.
- JSX text escapes typographic apostrophes and quotes (’ “ ”) as entities (`&apos;`, `&ldquo;`, `&rdquo;`).
