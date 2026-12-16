# Route content and illustrations

This file covers where a route's content lives and how it is written. Personal content is still off-limits unless the user asks (see `AGENTS.md`).

## Where content lives

### Definitions

- **Copy** is any human-readable text that the site renders or exposes, including `aria-label`s and `alt` text. AT strings count even where moving them costs more than it saves, because consistency outweighs that cost.
  - **Item names aren't copy.** `itemName`, `singleItemName`, and `pluralItemName` values are natural-language "data types" that a component injects into its own template copy ("Previous screenshot", "Show 3 more roles"). They may sit in markup like any other prop.
- **The page title** is `metadata.title` plus the header's title block: the eyebrow ("Resume", "Case Study"), the lead-in (`/about`'s "Hello, my name is"), the `<h1>`, and the subtitle (`/resume`'s tagline, the case studies' `SUBTITLE`s).
- **Site-wide content** is copy and links that would otherwise be authored in more than one route or chrome component, such as the contact methods and the "Case studies" list label. Links to the site owner's accounts count as site-wide content as a set, so the ones that only the footer uses (GitHub, CodePen, Reddit) stay with the shared ones (email, LinkedIn, Discord) for separation of concerns. Other content that only one chrome component uses (`NAV_ITEMS`, the footer's copyright holder) isn't site-wide content. It belongs to that component (rule 2).

### Rules

1. **`page.tsx` holds no copy except its page title.** Titles default to `page.tsx` and move to `content.tsx` only when something else reuses them. For example, a case study's `TITLE` and `SUBTITLE` live in `content.tsx` because its `TEASER` and `metadata.description` reuse them, while `/resume`'s tagline is used once and so belongs in `page.tsx`.
2. **Copy that intrinsically belongs to a component is baked into that component.** It stays inline in the component's JSX unless moving it to a `content.ts` beside the component makes the code materially simpler (e.g., enables a `.map()`).
3. **Copy that intrinsically belongs to an illustration lives in that illustration's `illustrations.tsx`.** Captions that a page puts around an illustration are page copy (rule 5).
4. **In `illustrations.tsx`, copy stays inline in JSX** unless moving it to a constant makes the code materially simpler (e.g., enables a `.map()`). This is the same test as rule 2.
5. **Copy that intrinsically belongs to a page lives in that page's `content.tsx`.** This includes unique long-form prose, which moves wholesale into a `PROSE` object keyed like the page's `SECTION_HEADINGS` (plus `header` for the title block) and then by each paragraph's role (`PROSE.impact.conclusion`). Short strings such as CTA labels, AT labels, and `alt` text are grouped in a `LABELS` object per page, and site-wide ones in `SITE_LABELS`. Keeping prose out of `page.tsx` is a main reason that `content.tsx` exists.
6. **Site-wide content lives in `src/app/content.tsx`, above the home page's own content.** Routes import it from `@/app/content`. Chrome components get it as props from `layout.tsx`, which imports it from `./content`. Components never import from `src/app/`.
7. **URLs leave markup only when that makes the markup more reusable.** Tuning values written at a call site (`aspectRatio`, `itemDuration`, `fadeInDelay`) count as markup and stay there. Rules 1–6 still govern copy and lists.

### Exception: the home hero's right side

The rules don't apply to the right side of the hero in `src/app/page.tsx`. The whole sentence, "Hello, my name is Daniel "Ludo" DeAnda. I'm a Software Engineer, Systems Thinker, and Sense-Maker.", is semantically the home page's title. Making the hero an illustration or a component would satisfy the rules, but it would add engineering complexity for no gain. Under this exception:

- The flourish `text` props, the prose and punctuation `<span>`s, and `fadeInDelay` stay where they are.
- Content in `content.tsx` may name phrases that live in the hero (`DOT_POSITIONS` is tuned against "Sense-Maker", and several `TIPS` quote the roles).
- The left side isn't exempt. The avatar's `alt` is copy, so it lives in `content.tsx` (`LABELS.avatarAlt`), but `/avatar.png` stays in markup under rule 7.

### Other content

These rules govern copy and lists. Other authored content follows the same split:

- Non-copy content that is part of one of the route's illustrations, such as plotted data, belongs beside the drawing code in the route's `illustrations.tsx` (`RETENTION_SERIES` lives in `rendezvous-and-meet-cute/illustrations.tsx`).
- Content that belongs to a page reaches components as props (`TIPS` lives in `app/content.tsx`, not in `SpokenTips/`).

## Import direction

Imports between `content.tsx` and `illustrations.tsx` run one way. `content.tsx` may import from `illustrations.tsx`, either an illustration to place in its data (like `CapabilityTable`) or a fact that a caption repeats. `illustrations.tsx` never imports from `content.tsx`.

## Writing content constants

- Annotate content constants with their item type when one exists (`EXPERIENCES: Experience[]`), and list each object's keys in the type's declared order.
- Author data in units that are easy to tune, and convert it in code (`DOT_POSITIONS` divides grid values by 48).
- Group entries in a list under short `//` headings (`// Genuine (video games)`, `// Absurd (real world)`), and state the order above the list (`// General order: highest -> lowest, leftmost -> rightmost`).
- Dates are `YYYY-MM` or `YYYY-MM-DD` strings, rendered in `<time dateTime>`.
- JSX text escapes typographic apostrophes and quotes (’ “ ”) as entities (`&apos;`, `&ldquo;`, `&rdquo;`).
