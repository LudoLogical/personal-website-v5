# Copy placement revisions

This document supersedes [`copy-placement-audit.md`](copy-placement-audit.md), which is kept unchanged as a record. It states the refined copy-placement rules, records the decisions behind them, and re-scores the audit's findings (commit `4b55851`, 2026-12-16) against the refined rules. As part of the follow-up work below, the "Refined rules" section is copied in full into `agents/route-content.md`, and `AGENTS.md` points to it.

## Refined rules

### Definitions

- **Copy** is any human-readable text that the site renders or exposes, including `aria-label`s and `alt` text. AT strings count even where moving them costs more than it saves, because consistency outweighs that cost.
  - **Item names aren't copy.** `itemName`, `singleItemName`, and `pluralItemName` values are natural-language "data types" that a component injects into its own template copy ("Previous screenshot", "Show 3 more roles"). They may sit in markup like any other prop.
- **The page title** is `metadata.title` plus the header's title block: the eyebrow ("Resume", "Case Study"), the lead-in (`/about`'s "Hello, my name is"), the `<h1>`, and the subtitle (`/resume`'s tagline, the case studies' `SUBTITLE`s).
- **Site-wide content** is copy and links that would otherwise be authored in more than one route or chrome component, such as the contact methods and the "Case studies" list label. Links to the site owner's accounts count as site-wide content as a set, so the ones that only the footer uses (GitHub, CodePen, Reddit) stay with the shared ones (email, LinkedIn, Discord) for separation of concerns. Other content that only one chrome component uses (`NAV_ITEMS`, the footer's copyright holder) isn't site-wide content. It belongs to that component (rule 2).

### Rules

1. **`page.tsx` holds no copy except its page title.** Titles default to `page.tsx` and move to `content.tsx` only when something else reuses them. For example, a case study's `TITLE` and `SUBTITLE` live in `content.tsx` because its `TEASER` and `metadata.description` reuse them, while `/resume`'s tagline is used once and so belongs in `page.tsx`. The "Case Study" eyebrow is hard-coded in each case study's `page.tsx`, because `/work/*` will eventually hold other kinds of write-ups.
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

## Decisions

These are the answers to the audit's open questions and borderline cases.

| Topic                                        | Decision                                                                                                                                                                                                                                                         |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| What counts as a page title (audit Q1)       | `metadata.title`, eyebrow, lead-in, `<h1>`, and subtitle. The home hero's whole right side is home's title.                                                                                                                                                      |
| Must titles live in `page.tsx`? (Q2)         | They may. They default to `page.tsx` and move to `content.tsx` when something reuses them.                                                                                                                                                                       |
| Are AT strings copy? (Q3)                    | Yes, except item names. Moving them buys consistency, which outweighs the cost.                                                                                                                                                                                  |
| How should the home hero move? (Q4)          | It doesn't (see the exception above).                                                                                                                                                                                                                            |
| Component copy: inline or `content.ts`? (Q5) | Inline unless `content.ts` makes the code materially simpler. `route-content.md`'s "must" becomes "may, if".                                                                                                                                                     |
| Should prose move wholesale? (Q6)            | Yes.                                                                                                                                                                                                                                                             |
| Are repeated strings promoted? (Q7)          | "Hello, my name is" is part of `/about`'s title and won't spread, so it stays. "Case Study" is hard-coded per page. Neither `ARTIFACTS_HEADING` nor "Disclaimer" is promoted.                                                                                    |
| Rule 2 borderline cases                      | Neither `ARTIFACTS_HEADING` nor the "Disclaimer" note heading is a violation.                                                                                                                                                                                    |
| Rule 3 borderline case                       | `RETENTION_CAPTION` isn't a violation.                                                                                                                                                                                                                           |
| `MusicAccordionItem`'s `LINK_TILES`          | Not a violation, because external factors rule out hosting a work anywhere else.                                                                                                                                                                                 |
| Thrice-stated contact info                   | A genuine problem. It's solved by rule 6: shared data goes in `app/content.tsx`, and chrome gets it via props from `layout.tsx`. The footer's other account links (GitHub, CodePen, Reddit) move with it, so all six live in one file.                           |
| `COPYRIGHT_HOLDER`                           | Inline in `SiteFooter.tsx`. It's chrome-only, so it isn't site-wide content, and as a single string, refined rule 2 keeps it inline.                                                                                                                             |
| Repeated title suffix                        | Adopt a `title.template` in `layout.tsx` (see follow-up work).                                                                                                                                                                                                   |
| Shape of the shared contact data             | `ACCOUNTS` in `app/content.tsx`, a record keyed by account (`email`, `linkedIn`, `gitHub`, `codePen`, `discord`, `reddit`) whose entries satisfy a file-private `Account` type with an optional `handle`. `/about`'s `CONTACT_METHODS` picks three entries.      |
| `SiteFooter` props                           | `contactLinks`, `codeLinks`, and `communityLinks`, each a list of links. The group titles stay inline in `SiteFooter`, which became a single file once `content.ts` emptied out.                                                                                 |
| Shape of moved prose and labels              | One `PROSE` object per page, keyed by section and then by role, which absorbs `CLIENT_INTRO`. One `LABELS` object per page for CTA, AT, and `alt` strings, plus `SITE_LABELS` for site-wide ones. The `AdditionalActivities` headings are `*_HEADING` constants. |
| Non-copy content in `page.tsx`               | Covered by rule 7. `/avatar.png` stays. `/resume-daniel-ludo-deanda.pdf` stays because no other resume will replace it. The `mailto:` comes from the site-wide contact data. `fadeInDelay`, `itemDuration`, and the `aspectRatio`s stay as markup.               |

## Revised findings

### Rule 1 (and 5): copy in `page.tsx`, 30 violations

There were 45 violations and 4 borderline cases before these decisions. The remaining 30 are listed with where each one moves.

#### `src/app/page.tsx` (home): 4

| Line | Copy                                                 | Category | Moves to                      |
| ---- | ---------------------------------------------------- | -------- | ----------------------------- |
| 46   | `alt='Illustrated portrait of Daniel "Ludo" DeAnda'` | AT       | `app/content.tsx` (home)      |
| 146  | "Show me something wonderful"                        | CTA      | `app/content.tsx` (home)      |
| 172  | `aria-label="Case studies"`                          | AT       | `app/content.tsx` (site-wide) |
| 180  | "See more of my work"                                | CTA      | `app/content.tsx` (home)      |

#### `src/app/about/page.tsx`: 8

All eight are prose and move to `about/content.tsx`. They're at lines 46–50, 53–65 (including the in-page "I'd love to chat" link), 88–99, 108–118, 127–133, 136–139, 152–159, and 175–176.

#### `src/app/resume/page.tsx`: 1

| Line | Copy           | Category | Moves to             |
| ---- | -------------- | -------- | -------------------- |
| 63   | "Download PDF" | CTA      | `resume/content.tsx` |

#### `src/app/work/page.tsx`: 3

| Line | Copy                        | Category | Moves to                      |
| ---- | --------------------------- | -------- | ----------------------------- |
| 30   | `aria-label="Case studies"` | AT       | `app/content.tsx` (site-wide) |
| 38   | `aria-label="Demo videos"`  | AT       | `work/content.tsx`            |
| 60   | "Get in touch"              | CTA      | `work/content.tsx`            |

This CTA's `mailto:` (line 57) is covered under rule 6 below.

#### `src/app/work/rendezvous-and-meet-cute/page.tsx`: 6

| Line    | Copy                                                     | Category |
| ------- | -------------------------------------------------------- | -------- |
| 94–100  | "Bumble's Customer Acquisition Team wanted to convert…"  | Prose    |
| 106–115 | "Location-aware notifications could definitely make…"    | Prose    |
| 169     | `AdditionalActivities heading="Other Design Activities"` | Heading  |
| 202–208 | "Bumble Rendezvous and Bumble Meet-Cute allow…"          | Prose    |
| 223–225 | "Rendezvous and Meet-Cute were praised for…"             | Prose    |
| 235–244 | "Rendezvous and Meet-Cute recreate the thrill…"          | Prose    |

All six move to `rendezvous-and-meet-cute/content.tsx`.

#### `src/app/work/vibrant-grants/page.tsx`: 8

| Line    | Copy                                                            | Category |
| ------- | --------------------------------------------------------------- | -------- |
| 92–93   | "NSR delivers on its mission…"                                  | Prose    |
| 103–108 | "NSR and its clients were struggling…"                          | Prose    |
| 121–125 | "This design challenge involved many different stakeholders…"   | Prose    |
| 189     | `AdditionalActivities heading="Additional Research Activities"` | Heading  |
| 224–226 | "Vibrant Grants empowers non-profit leaders…"                   | Prose    |
| 241–242 | "NSR and its clients overwhelmingly endorsed…"                  | Prose    |
| 252–258 | "NSR staff also praised our design work…"                       | Prose    |
| 268–275 | "Thanks to Vibrant Grants, NSR and its clients…"                | Prose    |

All eight move to `vibrant-grants/content.tsx`, joining `CLIENT_INTRO`.

### Rule 6: site-wide content outside `app/content.tsx`, 3 violations

The site owner's account links are authored outside `app/content.tsx` in three places:

- `SiteFooter/content.ts` (`LINK_GROUPS`): all six links (email, LinkedIn, GitHub, CodePen, Discord, Reddit)
- `about/content.tsx:227` (`CONTACT_METHODS`): email, LinkedIn, and Discord
- `work/page.tsx:57` (`mailto:hello@danieldeanda.com`)

The "Case studies" `aria-label` is also site-wide content, but its two occurrences are already counted under rule 1.

### Rule 2: 1 violation

- **`COPYRIGHT_HOLDER`** (`SiteFooter/content.ts:48`) is a single string that feeds no `.map()`, so it moves inline into `SiteFooter.tsx` as `Daniel&nbsp;&quot;Ludo&quot;&nbsp;DeAnda`. That also removes the file's `NO_BREAK_SPACE` import.

`NAV_ITEMS` and `LINK_TILES` each feed a `.map()`, so they comply. `LINK_GROUPS` does too, but its links move under rule 6.

### Rules 3 and 4: compliant

Rules 3 and 4 have no violations and no borderline cases.

### Moves that don't fix violations

- **`/resume`'s `TAGLINE`** moves from `resume/content.tsx` back into `page.tsx`. It's a subtitle used only once, so it belongs in `page.tsx` by default (rule 1). The case studies' `SUBTITLE`s stay in `content.tsx`, since `TEASER` and `metadata.description` reuse them.

### Ruled not violations

These were flagged in the audit and cleared by the decisions above:

- **Home:** the hero's right side (lines 65–135), by the exception.
- **Title blocks:** `/about`'s `WaveText` and `<h1>`, `/resume`'s "Resume" eyebrow, and both case studies' "Case Study" eyebrows.
- **Item names:** `itemName="screenshot"` (`/about`), `"diagram"` (Rendezvous), `"photo"` (Vibrant Grants), and `/resume`'s `singleItemName`/`pluralItemName` pairs.
- **Rule 2:** `ARTIFACTS_HEADING` and the "Disclaimer" note heading.
- **Rule 3:** `RETENTION_CAPTION`.
- **Rule 5:** `MusicAccordionItem`'s `LINK_TILES`. `PrimaryNav/content.ts` is chrome-only content, so it isn't site-wide content.
- **Rule 7:** `/avatar.png`, `/resume-daniel-ludo-deanda.pdf`, `fadeInDelay`, `itemDuration={10000}`, and every `aspectRatio`.

## Open items

None. The shape of the shared contact data was decided during implementation (see "Decisions").

## Follow-up work

1. **Code:**
   - Make the moves listed in the revised findings.
   - Move all six account links into `app/content.tsx` and wire them through `layout.tsx` into `SiteFooter`.
   - Inline `COPYRIGHT_HOLDER` into `SiteFooter.tsx`.
   - Move `TAGLINE` into `page.tsx`.
2. **Title template:** in `layout.tsx`, change `metadata.title` to `{ default: 'Daniel "Ludo" DeAnda', template: '%s | Daniel "Ludo" DeAnda' }`. Each `page.tsx`'s `metadata.title` then holds only its own title (`"About"`, `TITLE`). This applies to all six pages: `/about`, `/extras`, `/resume`, `/work`, and both case studies.
3. **`agents/route-content.md`:**
   - Replace its opening sentence ("Authored content (copy, URLs, lists, tuning data) stays out of markup") and its "Where content lives" section with the full text of "Refined rules" above: definitions, rules 1–7, and the hero exception. Demote the headings one level.
   - Keep the existing guidance that isn't about copy and that the rules don't restate, as bullets after the rules. That's non-copy illustration content (plotted data) living in `illustrations.tsx`, and page content reaching components as props (`TIPS` in `app/content.tsx`, not in `SpokenTips/`).
   - Leave "Import direction" and "Writing content constants" as they are.
4. **`AGENTS.md`:**
   - Replace "Keep authored content (copy, URLs, lists, tuning data) out of markup" in "Colocation" with a one-line summary of the rules and a pointer to `agents/route-content.md`, which now holds the rules.
   - Add `hobbies/` to "Project layout". It's the ninth component group, and the list currently names eight.
