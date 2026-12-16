# Copy placement audit

Audited 2026-12-16 against commit `4b55851`. This checks every route file (`page.tsx`, `layout.tsx`, `content.tsx`, `illustrations.tsx`) and every component under `src/components/` against the five copy-placement rules below. It lists violations and borderline cases so that the rules can be adjusted before they're enforced and written into `AGENTS.md`.

## The rules as audited

1. Copy that isn't a page title may not be located in `page.tsx`. (Exception: page titles in `/work`.)
2. Copy that intrinsically belongs to a component must be baked into that component's own logic (e.g., `SecretsCounter`'s "Secrets found").
3. Copy that intrinsically belongs to an illustration must be located in that illustration's `illustrations.tsx` (e.g., "Amount due").
4. In `illustrations.tsx`, copy stays inline in JSX unless moving it to a constant makes the code materially simpler (e.g., enables a `.map()`).
5. Copy that intrinsically belongs to a page must be located in that page's companion `content.tsx`.

### How I read them

- **"Copy"** means any human-readable text, including `aria-label`s, `alt` text, and words passed as props that end up in accessible names (`itemName`, `singleItemName`). These are listed separately (category **AT**) in case you want to exempt them.
- **"Page title"** means the `metadata.title` and the page's `<h1>`. Eyebrows above the `<h1>` ("Resume", "Case Study") are listed as **Title-adjacent**, since it's unclear whether they count.
- **The `/work` exception** means that case-study titles live in `content.tsx` (because `TEASER` reuses them) instead of `page.tsx`. `/work/page.tsx`'s own "Work" `<h1>` follows the default rule.
- **Rules 1 and 5 overlap.** Every rule 1 violation is page copy that isn't in `content.tsx`, so it also violates rule 5. They're listed once, under rule 1. The rule 5 section covers only page copy found _outside_ `page.tsx`.

## Summary

| Rule                   | Violations | Borderline | Where                                                    |
| ---------------------- | ---------- | ---------- | -------------------------------------------------------- |
| 1 (and 5)              | 45         | 4          | Every `page.tsx` except `/extras`                        |
| 2                      | 0          | 2          | Both case studies' `content.tsx`, `/work/content.tsx`    |
| 3                      | 0          | 1          | `rendezvous-and-meet-cute/content.tsx`                   |
| 4                      | 0          | 0          |                                                          |
| 5 (outside `page.tsx`) | 0          | 2          | `MusicAccordionItem/content.ts`, `SiteFooter/content.ts` |

`/extras/page.tsx` and both `illustrations.tsx` files are fully compliant. Every component's copy that I found is component-intrinsic UI chrome ("Learn more", "Case Study", "Team", "Present", "Play video", "Difficulty:", …), so it complies with rule 2.

Categories used below:

- **Prose:** body paragraphs.
- **Flourish:** text handed to a flourish component as its `text` prop.
- **CTA:** button and link labels.
- **AT:** text exposed only to assistive tech (`aria-label`, `alt`, item names used in accessible labels).
- **Title-adjacent:** eyebrows above an `<h1>`.

## Rule 1: copy in `page.tsx`

### `src/app/page.tsx` (home): 13 violations

The hero is the hardest case. Its sentence is split across six components, each receiving one phrase as a prop, with literal punctuation `<span>`s between them. This page also has no `<h1>`, so there's no page title to exempt.

| Line | Copy                                                 | Category            |
| ---- | ---------------------------------------------------- | ------------------- |
| 46   | `alt='Illustrated portrait of Daniel "Ludo" DeAnda'` | AT                  |
| 65   | `WaveText text="Hello, my name is"`                  | Flourish            |
| 73   | `DiagramAnimation text='Daniel "Ludo" DeAnda.'`      | Flourish            |
| 85   | `I&apos;m a&nbsp;`                                   | Prose               |
| 91   | `CharCodeText text="Software Engineer"`              | Flourish            |
| 93   | `,`                                                  | Prose (punctuation) |
| 105  | `IcebergExplainerText text="Systems Thinker"`        | Flourish            |
| 118  | `, and`                                              | Prose               |
| 131  | `ConnectingDotsText text="Sense-Maker"`              | Flourish            |
| 135  | `.`                                                  | Prose (punctuation) |
| 146  | "Show me something wonderful"                        | CTA                 |
| 172  | `aria-label="Case studies"`                          | AT                  |
| 180  | "See more of my work"                                | CTA                 |

Couplings make this worse: `DOT_POSITIONS` in `content.tsx` is "Tuned to appear visually pleasing against "Sense-Maker"", and three `TIPS` quote "Software Engineer", "Systems Thinker", and "Sense-Maker" by name. In both cases the text they depend on lives in `page.tsx`.

### `src/app/about/page.tsx`: 10 violations, 1 borderline

| Line    | Copy                                                                                                      | Category                                                                        |
| ------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 35      | `WaveText text="Hello, my name is"` (same phrase as on home)                                              | Flourish                                                                        |
| 40–41   | `<h1>` "Daniel “Ludo” DeAnda"                                                                             | Title (compliant if the `<h1>` counts, even though `metadata.title` is "About") |
| 46–50   | "I'm a UX engineer (that's software engineering + …"                                                      | Prose                                                                           |
| 53–65   | "Right now, I'm the Director of Student Experience at CodeDay…", with the in-page link "I'd love to chat" | Prose, CTA                                                                      |
| 88–99   | "If you're like most people, you're probably curious about my nickname…"                                  | Prose                                                                           |
| 105     | `itemName="screenshot"` (becomes "Previous screenshot", etc.)                                             | AT                                                                              |
| 108–118 | "For many others in my life, though, computers were more like a minefield…"                               | Prose                                                                           |
| 127–133 | "Being both an engineer and an educator has taught me…"                                                   | Prose                                                                           |
| 136–139 | "For the past twelve years, my personal mission…"                                                         | Prose                                                                           |
| 152–159 | "When I'm not working or playing games…"                                                                  | Prose                                                                           |
| 175–176 | "I've been honored to have some very nice things said about me…"                                          | Prose                                                                           |

### `src/app/resume/page.tsx`: 3 violations, 1 borderline

| Line    | Copy                                                                                 | Category       |
| ------- | ------------------------------------------------------------------------------------ | -------------- |
| 46–48   | Eyebrow "Resume"                                                                     | Title-adjacent |
| 63      | "Download PDF"                                                                       | CTA            |
| 70–71   | `singleItemName="role"`, `pluralItemName="roles"` (become "Show N more roles", etc.) | AT/CTA         |
| 107–108 | `singleItemName="skill"`, `pluralItemName="skills"`                                  | AT/CTA         |

The tagline is already in `content.tsx` as `TAGLINE`, and it repeats the home hero's roles ("Software Engineer, Systems Thinker, Sense-Maker").

### `src/app/work/page.tsx`: 3 violations

| Line | Copy                                          | Category |
| ---- | --------------------------------------------- | -------- |
| 30   | `aria-label="Case studies"` (same as on home) | AT       |
| 38   | `aria-label="Demo videos"`                    | AT       |
| 60   | "Get in touch"                                | CTA      |

The note beside the CTA is already in `content.tsx` as `UPCOMING_CASE_STUDIES_NOTE`, but the CTA's label and `mailto:` URL aren't.

### `src/app/work/rendezvous-and-meet-cute/page.tsx`: 7 violations, 1 borderline

| Line    | Copy                                                                    | Category       |
| ------- | ----------------------------------------------------------------------- | -------------- |
| 59–61   | Eyebrow "Case Study" (identical in both case studies)                   | Title-adjacent |
| 94–100  | "Bumble's Customer Acquisition Team wanted to convert more free users…" | Prose          |
| 106–115 | "Location-aware notifications could definitely make meeting up feel…"   | Prose          |
| 150     | `itemName="diagram"`                                                    | AT             |
| 169     | `AdditionalActivities heading="Other Design Activities"`                | Heading        |
| 202–208 | "Bumble Rendezvous and Bumble Meet-Cute allow Premium and Premium+…"    | Prose          |
| 223–225 | "Rendezvous and Meet-Cute were praised for both the depth of thinking…" | Prose          |
| 235–244 | "Rendezvous and Meet-Cute recreate the thrill of chance encounters…"    | Prose          |

### `src/app/work/vibrant-grants/page.tsx`: 9 violations, 1 borderline

| Line    | Copy                                                                     | Category       |
| ------- | ------------------------------------------------------------------------ | -------------- |
| 54–56   | Eyebrow "Case Study"                                                     | Title-adjacent |
| 92–93   | "NSR delivers on its mission of inspiring community-driven development…" | Prose          |
| 103–108 | "NSR and its clients were struggling to secure grant funding…"           | Prose          |
| 121–125 | "This design challenge involved many different stakeholders…"            | Prose          |
| 158     | `itemName="photo"`                                                       | AT             |
| 189     | `AdditionalActivities heading="Additional Research Activities"`          | Heading        |
| 224–226 | "Vibrant Grants empowers non-profit leaders at every step…"              | Prose          |
| 241–242 | "NSR and its clients overwhelmingly endorsed Vibrant Grants…"            | Prose          |
| 252–258 | "NSR staff also praised our design work as setting a new standard…"      | Prose          |
| 268–275 | "Thanks to Vibrant Grants, NSR and its clients will soon be able to…"    | Prose          |

This page is internally inconsistent: its first paragraph is already in `content.tsx` as `CLIENT_INTRO` (line 88), but the other seven paragraphs are inline.

### `src/app/extras/page.tsx` and `src/app/layout.tsx`: compliant

`/extras` has only its `<h1>` ("Extras") and `metadata.title`. `layout.tsx` has only `metadata.title`.

## Rule 2: component copy outside its component

There are no clear violations. Two borderline cases come from strings that are identical in every place they're authored, which suggests that they may be intrinsic to the component that renders them:

- **`ARTIFACTS_HEADING`** (`label: "Behind the Scenes"`) is authored separately in both case studies' `content.tsx` (`rendezvous-and-meet-cute/content.tsx:660`, `vibrant-grants/content.tsx:668`) and passed to both `ArtifactStrip` and `TableOfContents`. If every case study will use this heading, it belongs to `ArtifactStrip`.
- **The `"Disclaimer"` note heading** (with the `Info` icon) is authored separately for Bumble (`rendezvous-and-meet-cute/content.tsx:120`) and Workday (`work/content.tsx:30`). If an organization's note is always a disclaimer, it belongs to `OrgName`/`CaseStudySummary`. If notes can be other things, it's correctly page content.

## Rule 3: illustration copy outside its illustration

There are no clear violations. One borderline case:

- **`RETENTION_CAPTION`** (`rendezvous-and-meet-cute/content.tsx:399`) says the rates "fell by about two-thirds in just six months". Both facts derive from `RETENTION_SERIES` in `illustrations.tsx`. The caption is page copy (captions stay in `content.tsx`), but the import-direction rule says a fact that a caption repeats should be exported from `illustrations.tsx`, as `NUM_GRANT_OPPORTUNITY_PAGES` is for `GRANT_OPPORTUNITY_CAPTION`. At the moment, editing the data would silently falsify the caption.

## Rule 4: `illustrations.tsx` constants

Compliant. Every copy constant (`STAKEHOLDERS`, `RECEIPTS`, `HESITATIONS`, `RETENTION_SERIES`, `CONNECTION_STEPS`, `FIRST_DATE_TIMELINES`, `CAPABILITIES`) feeds a `.map()`, and all other copy, including every `aria-label`, is inline.

## Rule 5: page copy outside `page.tsx` and `content.tsx`

There are no clear violations. Two borderline cases:

- **`MusicAccordionItem/content.ts`'s `LINK_TILES`** hard-codes "Listen on Google Drive", "Follow along on MuseScore", and "mp3 · pdf · mscz". These are claims about where `/extras/content.tsx`'s URLs point and which formats its files have. They're true today, but they'd be wrong for a work hosted elsewhere, so they're arguably page data dressed as component chrome. (`TrackList` avoids the problem: its MegaPower! tracks link to beepbox.co and use neutral labels.)
- **`SiteFooter/content.ts` and `PrimaryNav/content.ts`** hold site-wide copy and links. No `content.tsx` exists to feed `layout.tsx`, so `content.ts` is the only place they can go, and that seems fine. However, the footer's email, LinkedIn, and Discord links duplicate `/about`'s `CONTACT_METHODS`, and `/work/page.tsx` repeats the email address in its `mailto:` link. That makes three copies of the same contact data.

## Questions for refining the rules

1. **What counts as a page title?** The options are `metadata.title` only, or also the `<h1>`, the eyebrow above it, and the subtitle below it. On `/about` and `/resume` the `<h1>` is a name rather than the page's name. Home has no `<h1>` at all.
2. **Do titles have to live in `page.tsx`, or may they?** Rule 1 allows titles in `page.tsx`, but rule 5 says page copy must be in `content.tsx`. As written, the `/work` exception reads as the only case where titles leave `page.tsx`. I recommend stating that titles default to `page.tsx` and move to `content.tsx` whenever something else (e.g., a `TEASER`) reuses them.
3. **Are AT strings copy?** Nine violations are `aria-label`s, an `alt`, or item names. Moving `aria-label="Case studies"` into `content.tsx` costs more than it gains, but the avatar's `alt` arguably should move, since `/about` already keeps its portrait's `alt` in `PICTURES`.
4. **How should the home hero move?** Its phrases are props on six different components, and the punctuation between them is styled separately. The options are one constant per phrase (`HERO_GREETING`, `HERO_ROLES`, …), a single object, or an exception for flourish `text` props.
5. **Does "baked into that component's own logic" mean inline, or in a `content.ts`?** `route-content.md` says a self-contained component's content goes in a `content.ts` beside it. In practice, short chrome is inline (`SecretsCounter`, `CaseStudyCard`'s "Learn more", `CaseStudySummary`'s labels), and only list-shaped content gets a `content.ts`. Rule 4's "only if it enables a `.map()`" heuristic would describe current practice for components too.
6. **Should prose move wholesale?** The case studies and `/about` hold 20 inline paragraphs. Moving them all creates a constant for nearly every paragraph (`CLIENT_INTRO` is the precedent). The alternative is an exception for long-form prose that appears exactly once and has no structure.
7. **Do repeated strings get promoted?** "Hello, my name is" and "Case Study" each appear on two pages, and the case-study `<header>` is otherwise identical in both files. If a shared `CaseStudyHeader` existed, "Case Study" would become component copy under rule 2. The same applies to `ARTIFACTS_HEADING` and "Disclaimer" above.

## Related findings outside the five rules

- **Non-copy authored content in `page.tsx`.** `AGENTS.md` keeps "copy, URLs, lists, tuning data" out of markup, which is broader than these rules. Remaining instances:
  - URLs: `/avatar.png` (home), `/resume-daniel-ludo-deanda.pdf` (resume), `mailto:hello@danieldeanda.com` (work).
  - Tuning values: home's `fadeInDelay={0.15 + 0.25 + 0.18 + 0.07}`, Rendezvous's `itemDuration={10000}`, and the `aspectRatio`s.

  Decide whether the new rules replace that sentence or sit beside it.

- **Documentation drift.**
  - Rule 4 exists only in my memory. Neither `AGENTS.md` nor `agents/route-content.md` states it.
  - `route-content.md` doesn't mention rule 1's title exception.
  - `AGENTS.md`'s "Project layout" names eight component groups, but `src/components/hobbies/` is a ninth.
- **Repeated title suffix.** All five `page.tsx` files spell out `' | Daniel "Ludo" DeAnda'` in `metadata.title`. A `title.template` in `layout.tsx` would leave each page only its own title, which would also simplify rule 1.
