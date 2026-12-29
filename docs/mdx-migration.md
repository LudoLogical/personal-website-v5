# MDX migration plan

This plan moves the prose and structure of the three case studies into MDX, sets up the same system for blog posts, and ends with a site-wide switch to typographic quotes, dashes, and ellipses. It was written on 2026-12-29 against commit `79a5695`.

There are no open decisions. The design was tested on a full port of Support Squared in a scratch copy of the site (see [What was tested](#what-was-tested)).

## Decisions

| Topic                | Decision                                                                                                                                                                     |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page shell           | `page.tsx` renders a shared `CaseStudyHeader` and then `<Prose />`, which takes no props.                                                                                    |
| Sections             | `##` becomes a `Section` and `###` a `Subsection`. Both feed the `TableOfContents`.                                                                                          |
| Heading ids          | A slug of the label, overridden with `[#id]`. Every current id is kept.                                                                                                      |
| Marked headings      | Insights, activities, additional activities, and artifacts are `###` headings with a `[!marker]`.                                                                            |
| JSX only             | Callouts, quotes, card items, features, and figures. Markdown blockquotes get no special meaning.                                                                            |
| Artifact kinds       | Written out in each link's title, never guessed from the URL.                                                                                                                |
| Component API        | Compositional. Prose and figures are children, and components sort their children by type.                                                                                   |
| Structured data      | Stays in a typed `content.tsx`. Prose goes in a new `prose.mdx`.                                                                                                             |
| Spacing              | One rule for the gaps between blocks. The [13 changes](#spacing) that it causes are approved.                                                                                |
| Typography in MDX    | Typed in ASCII. `remark-smartypants` runs with its defaults, so it curls double quotes and apostrophes and creates em dashes and ellipses.                                   |
| Typography elsewhere | Entities in JSX (`&rsquo;`) and escapes in strings (`\u2019`). Literal typographic characters never appear in files.                                                         |
| Em dashes            | Always with a space on each side: `word -- word` in MDX and `word &mdash; word` in JSX.                                                                                      |
| Text for ATs         | `alt` text and `aria-label`s stay in ASCII. Their typography doesn't matter to the people who hear them, and the source stays readable. Page titles in `metadata` do change. |
| Enforcement          | ESLint and a type check both cover `.mdx`. A new lint rule keeps straight quotes out of visible copy.                                                                        |
| Blog routes          | One folder per post, shaped like a case study.                                                                                                                               |
| Rollout              | Support Squared as a pilot, then the other two studies, then the typography cleanup.                                                                                         |

### Options turned down

| Option                                                   | Drawbacks                                                                                                                                                                                                                    |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header markup in each `page.tsx`                         | Repeats about 20 identical lines in all three studies.                                                                                                                                                                       |
| `CaseStudyHeader` in `prose.mdx`                         | Moves no copy, since `/work` and `metadata` need the title and the rest in `content.tsx`. The plugin would also need a special case for the header, which would get in the way of blog posts with text above the first `##`. |
| A `page.mdx` route instead of `page.tsx`                 | Has no `<main>` without an extra `layout.tsx`, and `metadata` loses its type.                                                                                                                                                |
| Directives (`:::insight[...]`) instead of markers        | `eslint-plugin-mdx` 3.10.2 can't lint them, and Prettier breaks a block whose closing `:::` directly follows a list.                                                                                                         |
| No markers, going by the shape of each block             | Shapes collide. A `###` with a paragraph and a figure could be an insight, an activity, or a subsection.                                                                                                                     |
| Marked blockquotes (`> [!question]`) for callouts/quotes | Callout kinds would be listed in both the component and a plugin, and a quote's attribution would pack four fields into one line.                                                                                            |
| Card items as Markdown lists                             | The two grids would need new conventions for icons, columns, captions, tones, and heading levels.                                                                                                                            |
| Artifact kinds guessed from URLs                         | Four of the 12 URLs say nothing about their contents.                                                                                                                                                                        |

## Target architecture

### Files

```text
mdx/
  mdast.mjs                 helpers that create and read Markdown nodes
  remarkHeadingBlocks.mjs   plugin: marked headings -> components
  remarkSections.mjs        plugin: headings -> sections + table of contents
  typecheck.mjs             tsc that also understands .mdx
src/
  mdx-components.tsx        what every MDX file can use without importing
  app/work/<study>/
    page.tsx                metadata, <main>, header, <Prose />
    prose.mdx               sections, copy, and figure placement (new)
    content.tsx             typed data only (shrinks)
    illustrations.tsx       unchanged
```

`mdx/` sits at the root because the app never imports it. `src/mdx-components.tsx` is a Next.js file convention, and `@next/mdx` doesn't work without it.

Imports run one way: `illustrations.tsx` -> `content.tsx` -> `prose.mdx` -> `page.tsx`. `prose.mdx` may import from both of the first two.

### What goes where

| Content                                                                   | Home                                    |
| ------------------------------------------------------------------------- | --------------------------------------- |
| Headings, paragraphs, insights, activities, artifacts, features, callouts | `prose.mdx`                             |
| Which figure appears where, and its layout props                          | `prose.mdx`                             |
| Captions of custom illustrations, carousels, and card grids               | `prose.mdx`, inline at the point of use |
| Pictures and videos, with their `alt` text and captions                   | `content.tsx`                           |
| `TITLE`, `SUBTITLE`, `TEASER`, team, client, timeline                     | `content.tsx`                           |
| Quotes and card items                                                     | `content.tsx`                           |
| Illustrations and the copy inside them                                    | `illustrations.tsx`                     |

`content.tsx` has to stay for two reasons. MDX can't contain TypeScript, and `next build` rejects named imports from `.mdx` files (TS2614), so `/work` couldn't import a `TEASER` from one.

### Who owns what

| Piece                                      | Location                            | Owns                                                                                                        |
| ------------------------------------------ | ----------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `remarkHeadingBlocks`                      | `mdx/`                              | Parsing markers and validating their blocks; emitting the four components below that have a marker          |
| `remarkSections`                           | `mdx/`                              | Parsing headings and ids; emitting `ArticleBody`, `Section`, `Subsection`, and `Flow`                       |
| `CaseStudyHeader`                          | `src/components/projects/`          | The "Case Study" eyebrow, title, subtitle, and `CaseStudySummary`. The lead figure is its child.            |
| `ArticleBody`                              | `src/components/sections/`          | The two-column grid and the sticky `TableOfContents`                                                        |
| `Flow`                                     | `src/components/sections/`          | The space between sibling blocks                                                                            |
| `Section`, `Subsection`, `TableOfContents` | unchanged                           | Their current markup, ids, and behavior                                                                     |
| `Insight`                                  | `src/components/projects/`          | The headline, the bordered details, and any figures beneath them. Replaces `InsightHero`. Marker: `insight` |
| `Activity`, `Activities`                   | `src/components/projects/Activity/` | One accordion item, and the accordion. Replaces `ActivityAccordionItem`. Marker: `activity`                 |
| `AdditionalActivities`                     | unchanged                           | Marker: `additional-activities`                                                                             |
| `ArtifactStrip`                            | unchanged                           | Marker: `artifacts`                                                                                         |
| `Feature`, `FeatureAside`, `FeaturePair`   | `src/components/projects/Feature/`  | Feature copy, visuals, asides, and pairs. Replaces `FeatureGroupShowcase/`.                                 |
| `Callout`                                  | `src/components/ui/`                | The callout card. Replaces `CalloutBody`.                                                                   |
| `partitionChildren()`                      | `src/utils/children.ts`             | Splitting children by component type, shared by `Insight` and `Feature`                                     |

### `page.tsx`

Every case study's page ends up in this shape. Support Squared's goes from 229 lines to 41.

```tsx
const SupportSquared = () => (
  // Clears the navigation bar, which floats above the top of the page
  <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-36 pb-12">
    <CaseStudyHeader
      title={TITLE}
      subtitle={SUBTITLE}
      summary={{
        team: TEAM,
        client: CLIENT,
        course: COURSE,
        timeline: TIMELINE,
      }}
    >
      <Figure>
        <WorksheetAggregation />
      </Figure>
    </CaseStudyHeader>
    <Prose />
  </main>
);
```

`summary` takes `CaseStudySummary`'s own props, so its `team`-or-`role` union still applies.

## Writing MDX

```mdx
import { Compass } from "lucide-react";
import Callout from "@/components/ui/Callout";
import { INSTRUCTOR_TESTIMONIALS, PICTURES } from "./content";
import { IronTriangle } from "./illustrations";

## The Opportunity [#opportunity]

Blain, the math teacher at CoBHS, knew that some of his students **were hesitant to voice confusion in front of their classmates**.

<Callout heading="Guiding Question" icon={Compass}>
  How might we empower CoBHS math students to request and receive help from
  their teacher discreetly?
</Callout>

## Our Approach [#approach]

### Focus Group [!activity]

Learn **why some students hesitate** to speak up during class

<Figure kind="picture" picture={PICTURES.focusGroup} />

### Additional Research Activities [!additional-activities]

- [Affinity diagramming](https://www.nngroup.com/articles/affinity-diagram/)
- Motion design

## What We Learned [#insights]

### Designing for anonymity created an iron triangle. [!insight]

Hiding who's asking often means limiting what the asker can say.

<Figure width="large">
  <IronTriangle />
</Figure>

## Reception

<Figure kind="testimonials" quotes={INSTRUCTOR_TESTIMONIALS} />

### Behind the Scenes [#artifacts] [!artifacts]

- [Final Report](/work/support-squared/artifacts/final-report.pdf "document")
- [Learning Experience Map](/work/support-squared/artifacts/learning-experience-map.png "image")
```

### Marked headings

| Marker                     | Block contents                                                                                                                                    | Also does                                                            |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `[!insight]`               | Any prose and figures                                                                                                                             |                                                                      |
| `[!activity]`              | Any prose and figures                                                                                                                             | Neighbors share one accordion, whose first item starts open          |
| `[!additional-activities]` | One list. Each item is a link or plain text.                                                                                                      |                                                                      |
| `[!artifacts]`             | One list of links, each with an `ArtifactKind` as its title: `document`, `image`, `slides`, `video`, `design-file`, `prototype`, or `source-code` | Adds the heading to the end of the table of contents. Once per page. |

- A block runs until the next `##` or `###` heading, so a paragraph after an insight belongs to that insight. If a block ever needs an earlier end, write it as JSX (`<Insight headline="...">`). `mdx-components.tsx` provides these components, so no import is needed.
- A marker comes last in its heading, after any `[#id]`.
- A `###` without a marker is an ordinary `Subsection`.

### Other rules for authors

- **Leave a blank line around Markdown inside a component**, or at least put it on its own line. Text on the same line as the tag gets no paragraph.
- **Import what you use**, except the components that `mdx-components.tsx` provides: `Figure` and everything the plugins emit.
- **Links** are written `[text](https://example.com)` and become an inline `ExternalLink`. Their text must be plain, because `ExternalLink` needs a string to keep its icon on the last word's line.
- **No-break spaces** are written `&nbsp;`.
- **Props aren't curled.** In `headline="..."` or `caption={<>...</>}`, write `&rsquo;`, `&ldquo;`, `&rdquo;`, and `&mdash;`.

### Callouts

`Callout` takes an `icon`, an optional `heading`, and children. With a heading it renders today's `"eyebrow"` layout, and without one the `"mark"` layout. It drops `tone` and `headingLevel`, which no callout uses.

Markdown text inside a callout becomes a `Paragraph`, which is muted. Today's `"eyebrow"` body isn't, so `Callout` restores the full text color in that layout (`[&>p]:text-base-content` on the card).

### Features

`Feature` sorts its direct children: a `Figure` is a visual, a `FeatureAside` goes in the second column, and anything else is copy. `FeaturePair` lines two features up row by row.

```mdx
### Ask to Swap Locations

<FeaturePair>

<Feature eyebrow="Rendezvous" headline="Meet Up With Current Matches">

The new Rendezvous button **only appears when a match is nearby, exactly when it's actionable**.

<Figure kind="video" video={VIDEOS.senderPremiumRendezvous} noCaption />

</Feature>

...

</FeaturePair>

### Meet Up From Your Wrist

<Feature headline="Close the Distance">

Maps make it easy to get to the right venue, but can't help with finding the right person in a crowd.

<Figure kind="picture" picture={PICTURES.almostThereCheckWatch} />

<FeatureAside>
  <Figure kind="video" video={VIDEOS.watchReceiverHelpMeFind} />
</FeatureAside>

</Feature>
```

Three behaviors move from JavaScript to CSS, so authors never pass layout flags:

- The row span comes from a `--num-rows` variable that `Feature` sets from its number of figures.
- `Feature` switches to a subgrid through `group-data-paired/feature-pair:` classes instead of a `paired` prop.
- Asides alternate sides through `nth-of-type(even)` instead of a `reversed` prop.

`Feature`'s doc comment should state two limits of sorting by type:

- It works because `Figure` and `Feature` are both server components. It breaks if either gains `"use client"`, or if a `Figure` is wrapped in another component.
- Today's types forbid asides in paired features. Children can't be typed that way, so this becomes a documented rule.

## Spacing

The plugin puts the blocks of each section inside a `Flow`, which sets the space between neighbors. Order matters: only a figure that _follows_ a paragraph gets the 32px gap.

| Upper block   | Lower block | Gap  |
| ------------- | ----------- | ---- |
| Paragraph     | Paragraph   | 24px |
| Paragraph     | Figure      | 32px |
| Subsection    | Subsection  | 48px |
| Anything else |             | 40px |

These are the tested classes. `Figure` needs a `data-figure` attribute on its root, because that root is a `<figure>` or a `<div>` depending on its caption.

```tsx
<div className="flex flex-col [&>*+*]:mt-10 [&>p+[data-figure]]:mt-8 [&>p+p]:mt-6 [&>section+section]:mt-12">
  {children}
</div>
```

Gaps inside an insight, activity, or feature belong to those components and don't change. These 13 gaps do, as approved:

| Study                    | Section     | Between                                    | Today | New  |
| ------------------------ | ----------- | ------------------------------------------ | ----- | ---- |
| Support Squared          | Opportunity | Intro and classroom illustration           | 40px  | 32px |
| Support Squared          | Reception   | Praise and featured testimonial            | 24px  | 32px |
| Support Squared          | Reception   | Featured testimonial and the others        | 24px  | 40px |
| Support Squared          | Future Work | Sheet protectors and conclusion            | 32px  | 40px |
| Vibrant Grants           | Client      | Team photo and services sentence           | 32px  | 40px |
| Vibrant Grants           | Client      | Services sentence and cards                | 16px  | 32px |
| Vibrant Grants           | Strategy    | Intro and stakeholder diagram              | 40px  | 32px |
| Vibrant Grants           | Impact      | Intro and testimonials                     | 24px  | 32px |
| Vibrant Grants           | Impact      | Integration and director's testimonial     | 24px  | 32px |
| Vibrant Grants           | Impact      | Director's testimonial and funding callout | 24px  | 40px |
| Rendezvous and Meet-Cute | Opportunity | Intro and nearby illustration              | 40px  | 32px |
| Rendezvous and Meet-Cute | Reception   | Intro and featured testimonial             | 24px  | 32px |
| Rendezvous and Meet-Cute | Reception   | Featured testimonial and the others        | 24px  | 40px |

The four Support Squared rows were measured in the browser and add 24px to the page. The other nine come from reading the code.

## Heading ids

Fifteen section headings need an explicit id to keep today's links working. The other sections and all eleven subsections already match their slugs. Each "Behind the Scenes" heading also needs `[#artifacts]`.

| Study                    | Overrides                                                             | Slug                   |
| ------------------------ | --------------------------------------------------------------------- | ---------------------- |
| Support Squared          | `client`, `opportunity`, `approach`, `insights`, `solution`           | Reception, Future Work |
| Vibrant Grants           | `client`, `opportunity`, `strategy`, `insights`, `solution`, `impact` | None                   |
| Rendezvous and Meet-Cute | `opportunity`, `approach`, `insights`, `solution`                     | Reception              |

The plugins stop the build, with a line number, on:

- a duplicate id, or a heading that contains anything but plain text
- a `###` with no `##` above it, or a `##` or `###` nested in a component
- a `#` heading, since the page title belongs to the header
- an unknown marker, a marker that isn't last, or a marker on a `##`
- a list block with anything but one list, or with an item that isn't a single link or plain text
- an artifact with no link, no kind, or an unknown kind, or a second `[!artifacts]` heading

## Typography in MDX

`remark-smartypants` runs with no options. It skips code, props, and URLs.

| Typed in MDX         | Rendered                 | Note                                                           |
| -------------------- | ------------------------ | -------------------------------------------------------------- |
| `"word"`             | `&ldquo;word&rdquo;`     | Also works across bold text and links                          |
| `can't`, `students'` | `can&rsquo;t`, and so on |                                                                |
| `word -- word`       | `word &mdash; word`      | Keep the spaces                                                |
| `word...`            | `word&hellip;`           | Longer runs of dots also become one ellipsis                   |
| `'Em`                | `&lsquo;Em` (wrong)      | Type `&rsquo;Em` when an apostrophe starts a word              |
| `3--5`               | `3&mdash;5` (wrong)      | Type `3&ndash;5`, since the plugin has no syntax for en dashes |

## Tooling

### Dependencies

| Package                                                | Kind | Notes                                                                                        |
| ------------------------------------------------------ | ---- | -------------------------------------------------------------------------------------------- |
| `@next/mdx`                                            | prod | Pin to `next`'s version (16.3.7). The latest is 16.5.3, so a bare `pnpm add` would mismatch. |
| `@mdx-js/loader`, `@mdx-js/react`                      | prod | Required by `@next/mdx`                                                                      |
| `remark-gfm`, `remark-smartypants`, `unist-util-visit` | prod | Tables and other GitHub syntax, typography, and a helper for the plugins                     |
| `@types/mdx`                                           | dev  | Types for `.mdx` imports                                                                     |
| `eslint-plugin-mdx`                                    | dev  | Works with the current ESLint 9 flat config                                                  |
| `eslint-plugin-import`                                 | dev  | Already installed through `eslint-config-next`, but the MDX block now imports it directly    |
| `@mdx-js/language-service`                             | dev  | Pin to 0.7.4. Version 0.9.0 no longer exports the function that the type check needs.        |
| `@volar/typescript`                                    | dev  | Runs `tsc` with MDX support                                                                  |

### `next.config.ts`

```ts
import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {};

const getPluginPath = (name: string): string =>
  path.join(import.meta.dirname, "mdx", `${name}.mjs`);

// Turbopack needs plugins as names or absolute paths, not as functions
const withMDX = createMDX({
  options: {
    remarkPlugins: [
      "remark-gfm",
      "remark-smartypants",
      getPluginPath("remarkHeadingBlocks"),
      getPluginPath("remarkSections"),
    ],
  },
});

export default withMDX(nextConfig);
```

Plugin order matters. Smartypants runs first so that the other two read finished text, and `remarkHeadingBlocks` runs before `remarkSections`, which treats any `###` left over as a subsection. `pageExtensions` stays unset, because MDX files are imported rather than used as routes.

### Type checking

`tsc` and `next build` ignore the props used in `.mdx` files. This script checks them, along with the rest of the project:

```js
// mdx/typecheck.mjs
import { createMdxLanguagePlugin } from "@mdx-js/language-service";
import { runTsc } from "@volar/typescript/lib/quickstart/runTsc.js";
import { createRequire } from "node:module";
import remarkGfm from "remark-gfm";

const require = createRequire(import.meta.url);

runTsc(require.resolve("typescript/lib/tsc.js"), [".mdx"], () => [
  createMdxLanguagePlugin([remarkGfm], undefined, true, "react"),
]);
```

It needs three supporting changes:

- `package.json` gets `"typecheck": "next typegen && node mdx/typecheck.mjs --noEmit -p ."`. Without `next typegen`, a fresh clone fails on `LayoutProps`, which Next.js generates. The whole script takes about 3 seconds.
- `tsconfig.json` gets `"**/*.mdx"` in `include`, and `"mdx": { "checkMdx": true }`, which the MDX extension for VS Code reads too.
- `mdx-components.tsx` declares its components globally, so that `Figure` is known in every MDX file:

  ```tsx
  declare global {
    type MDXProvidedComponents = typeof components;
  }
  ```

The type check can't see the components that the plugins emit. The plugins validate markers, artifact kinds, and structure themselves, but only in `next dev` and `next build`.

### ESLint

In phase 1, make these changes to `eslint.config.mjs`:

- Give four of the five blocks that have no `files` the glob that `eslint-config-next` uses, `**/*.{js,jsx,mjs,ts,tsx,mts,cts}`. ESLint would otherwise apply them to `.mdx` files. The fifth, which holds the `local` plugin, should apply to both.
- Move the `import/order` options into a constant that the MDX block shares.
- Add U+00A0, U+2011, and U+2060 to `LITERAL_TYPOGRAPHY`, because the current selectors for them don't see Markdown text.
- Add this block before `prettier`:

```js
{
  ...mdx.flat,
  // Matches `.md` files too by default
  files: ["**/*.mdx"],
  plugins: { ...mdx.flat.plugins, import: importPlugin },
  rules: {
    ...mdx.flat.rules,
    "import/order": IMPORT_ORDER,
    "no-restricted-syntax": ["warn", ...WRAPPING_CLASS_RESTRICTIONS],
    // Doesn't know `Figure`; `pnpm typecheck` catches undefined names
    "no-undef": "off",
  },
},
```

The rule against straight quotes waits for [phase 3](#3b-the-lint-rule), since it would flag the studies that haven't been ported yet. Prettier needs no changes.

## Phases

I pause after each phase so you can review and commit.

### Phase 1: pilot with Support Squared

1. Take baseline screenshots of the three case studies and `/work` at 375, 768, and 1280px with reduced motion, and save each page's visible text.
2. Add the dependencies, `next.config.ts`, the four `mdx/` files, the `typecheck` script, and the ESLint changes above.
3. Add `CaseStudyHeader`, `ArticleBody`, `Flow`, `Insight`, `Activity/`, `Callout`, `partitionChildren()`, and `mdx-components.tsx`. Add `data-figure` to `Figure`.
4. Write `support-squared/prose.mdx`, reduce `page.tsx`, and delete the constants that moved.
5. Verify, then pause for you to judge both the page and the authoring experience.

Support Squared has no feature groups, so `Feature` waits for phase 2. The other two studies keep using the old components in the meantime.

### Phase 2: the other two studies

1. Add `Feature`, `FeatureAside`, and `FeaturePair`.
2. Port Vibrant Grants, then Rendezvous and Meet-Cute.
3. Delete `InsightHero`, `ActivityAccordionItem`, `FeatureGroupShowcase/`, `CalloutBody`, and `Figure`'s `"callout"` kind. Only case studies use them.
4. Update the documentation for MDX (see [Documentation](#documentation)) and tick the MDX item in `TODO.md`.
5. Verify, then pause.

### Phase 3: typography cleanup

1. Make the replacements in [3a](#3a-visible-copy).
2. Add the lint rule in [3b](#3b-the-lint-rule).
3. Remove the literal characters in [3c](#3c-literal-characters-in-files).
4. Update the documentation for typography.
5. Verify, then pause.

Until this phase, a case study shows curly quotes in its prose and straight ones in the copy that stays in `content.tsx`, such as picture captions.

### What moves in each study

| Study                    | `content.tsx` today | Moves to MDX | Constants that move                                                                                                                                                                                               |
| ------------------------ | ------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Support Squared          | 560 lines           | About 315    | `PROSE`, `SECTION_HEADINGS`, `INSIGHTS`, `FEATURED_RESEARCH_METHODS`, `SOLUTION_STEPS`, `GUIDING_QUESTION`, `CLASSROOM_PARTICIPATION_CAPTION`, `ADDITIONAL_RESEARCH_METHODS` and `ARTIFACTS` with their headings  |
| Vibrant Grants           | 779 lines           | About 385    | `PROSE`, `SECTION_HEADINGS`, `INSIGHTS`, `FEATURED_RESEARCH_METHODS`, `FEATURE_GROUPS`, `PARTIAL_FUNDING_CALLOUT`, `GRANT_OPPORTUNITY_CAPTION`, `ADDITIONAL_RESEARCH_METHODS` and `ARTIFACTS` with their headings |
| Rendezvous and Meet-Cute | 746 lines           | About 420    | `PROSE`, `SECTION_HEADINGS`, `INSIGHTS`, `FEATURED_ACTIVITIES`, `FEATURE_GROUPS`, `GUIDING_QUESTION`, the five `*_CAPTION` constants, `ADDITIONAL_ACTIVITIES` and `ARTIFACTS` with their headings                 |

All testimonials and card items stay. Copy moves verbatim, apart from typography. Any other wording change is out of scope.

Details to preserve:

- The `TODO` above `PARTIAL_FUNDING_CALLOUT`, about asking Scott for the funding amount, moves with the callout as an MDX comment.
- `GRANT_OPPORTUNITY_CAPTION` contains a link and a `<time>`, so it becomes a `caption={<>...</>}` prop that imports `NUM_GRANT_OPPORTUNITY_PAGES` and `ExternalLink`.
- `DESIGN_PRINCIPLES_CAPTION` also becomes a prop, so Rendezvous and Meet-Cute's `INSTRUCTOR` must be exported.

The plugin curls the prose that moves, so replace its entities (`&apos;`, `&ldquo;`, `&rdquo;`) with plain `'` and `"`. Only two pieces of moved copy land in props and need entities by hand:

| Study                    | Copy                                     | Today                     | In `prose.mdx`                  |
| ------------------------ | ---------------------------------------- | ------------------------- | ------------------------------- |
| Rendezvous and Meet-Cute | `DESIGN_PRINCIPLES_CAPTION`              | `done.&rdquo; -{" "}`     | `done.&rdquo; &mdash;{" "}`     |
| Rendezvous and Meet-Cute | `headline` of the "Can't Miss" `Feature` | `Requests You Can't Miss` | `Requests You Can&rsquo;t Miss` |

### Verification for each phase

- `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, and `pnpm build` all pass.
- Each page's visible text matches the baseline once curly quotes, em dashes, and ellipses are turned back into ASCII.
- Element positions and computed styles match at all three widths, apart from the approved spacing changes and small shifts within lines, since curly quotes have slightly different widths.
- The table of contents highlights the right section, and every old `#id` still scrolls to its place.
- Carousels, lightboxes, the accordion, and the scrubbing player still work.
- Screenshots are linked wherever anything looks different.

Phase 3 adds two checks:

- The visible text and `document.title` of every route contain no straight quotes, no hyphens used as dashes, and no `...`.
- This command prints only the two lines of `AGENTS.md` that Next.js generates:

  ```bash
  git grep -nP "[\x{2013}-\x{2015}\x{2018}-\x{201F}\x{2026}]"
  ```

## Phase 3 replacements

### 3a. Visible copy

This covers everything visible that doesn't move to MDX: 75 characters in 64 places. Each row shows only the words around the change. The constants are listed as they'll exist after phase 2.

| Character     | Today                       | In JSX              | In strings        | Count |
| ------------- | --------------------------- | ------------------- | ----------------- | ----- |
| Apostrophe    | `&apos;` or `'`             | `&rsquo;`           | `\u2019`          | 50    |
| Double quotes | `&quot;` or `"`             | `&ldquo;` `&rdquo;` | `\u201C` `\u201D` | 22    |
| Em dash       | A spaced hyphen, or literal | `&mdash;`           | `\u2014`          | 2     |
| Ellipsis      | `...`                       | `&hellip;`          | `\u2026`          | 1     |

A string that loses its inner `"` also changes its outer quotes from `'` to `"`, which Prettier does by itself.

**`src/app/layout.tsx`**

| Where                     | Today           | Becomes                   |
| ------------------------- | --------------- | ------------------------- |
| `metadata.title.default`  | `"Ludo" DeAnda` | `\u201CLudo\u201D DeAnda` |
| `metadata.title.template` | `"Ludo" DeAnda` | `\u201CLudo\u201D DeAnda` |

**`src/app/page.tsx`**

| Where                            | Today              | Becomes                      |
| -------------------------------- | ------------------ | ---------------------------- |
| Name in the hero                 | `"Ludo" DeAnda.`   | `&ldquo;Ludo&rdquo; DeAnda.` |
| Hero, before "Software Engineer" | `I&apos;m a&nbsp;` | `I&rsquo;m a&nbsp;`          |

**`src/app/content.tsx`**

| Where      | Today                 | Becomes                         |
| ---------- | --------------------- | ------------------------------- |
| `TIPS[3]`  | `don't need`          | `don\u2019t need`               |
| `TIPS[6]`  | `can't afford`        | `can\u2019t afford`             |
| `TIPS[12]` | `can't hurt`          | `can\u2019t hurt`               |
| `TIPS[19]` | `Can't find`          | `Can\u2019t find`               |
| `TIPS[20]` | `you've entered`      | `you\u2019ve entered`           |
| `TIPS[25]` | `"Software Engineer"` | `\u201CSoftware Engineer\u201D` |
| `TIPS[26]` | `"Systems Thinker"`   | `\u201CSystems Thinker\u201D`   |
| `TIPS[27]` | `"Sense-Maker" (or`   | `\u201CSense-Maker\u201D (or`   |
| `TIPS[29]` | `what's engraved`     | `what\u2019s engraved`          |

**`src/app/about/content.tsx`**

| Where                         | Today                   | Becomes                       |
| ----------------------------- | ----------------------- | ----------------------------- |
| `SECTION_HEADINGS.chat.label` | `Let's chat!`           | `Let\u2019s chat!`            |
| `PROSE.header.bio`            | `I&apos;m a`            | `I&rsquo;m a`                 |
| `PROSE.header.bio`            | `(that&apos;s software` | `(that&rsquo;s software`      |
| `PROSE.header.status`         | `I&apos;m the`          | `I&rsquo;m the`               |
| `PROSE.header.status`         | `I&apos;m currently`    | `I&rsquo;m currently`         |
| `PROSE.header.status`         | `you&apos;re hiring,`   | `you&rsquo;re hiring,`        |
| `PROSE.header.status`         | `I&apos;d love`         | `I&rsquo;d love`              |
| `PROSE.origin.play`           | `you&apos;re like`      | `you&rsquo;re like`           |
| `PROSE.origin.play`           | `you&apos;re probably`  | `you&rsquo;re probably`       |
| `PROSE.origin.play`           | `I&apos;ve loved`       | `I&rsquo;ve loved`            |
| `PROSE.origin.play`           | `parents&apos; ancient` | `parents&rsquo; ancient`      |
| `PROSE.origin.teaching`       | `I&apos;d taught`       | `I&rsquo;d taught`            |
| `PROSE.origin.teaching`       | `That&apos;s a`         | `That&rsquo;s a`              |
| `PROSE.approach.mission`      | `it&apos;s between`     | `it&rsquo;s between`          |
| `PROSE.approach.mission`      | `Here&apos;s how:`      | `Here&rsquo;s how:`           |
| `PROSE.life.intro`            | `I&apos;m not`          | `I&rsquo;m not`               |
| `PROSE.life.intro`            | `you&apos;ll probably`  | `you&rsquo;ll probably`       |
| `PROSE.life.intro`            | `really -`              | `really &mdash;`              |
| `PROSE.life.intro`            | `I&apos;ve spent`       | `I&rsquo;ve spent`            |
| `PROSE.testimonials.intro`    | `I&apos;ve been`        | `I&rsquo;ve been`             |
| `PRINCIPLES[1].title`         | `"pits of success"`     | `\u201Cpits of success\u201D` |
| `PRINCIPLES[1].body`          | `can't help`            | `can\u2019t help`             |
| `PRINCIPLES[2].body`          | `users' autonomy,`      | `users\u2019 autonomy,`       |
| `TESTIMONIALS[0].text`        | `You're a`              | `You\u2019re a`               |
| `TESTIMONIALS[3].text`        | `wouldn't understand`   | `wouldn\u2019t understand`    |

**`src/app/resume/content.tsx`**

| Where                           | Today                | Becomes                   |
| ------------------------------- | -------------------- | ------------------------- |
| `EXPERIENCES[0].description[1]` | `interns' awareness` | `interns\u2019 awareness` |
| `EXPERIENCES[6].description[0]` | `company's new`      | `company\u2019s new`      |

**`src/app/extras/content.tsx`**

| Where                             | Today           | Becomes                   |
| --------------------------------- | --------------- | ------------------------- |
| `COMPOSER`                        | `"Ludo" DeAnda` | `\u201CLudo\u201D DeAnda` |
| `COMPOSITIONS[1].tracks[3].title` | `We're Finally` | `We\u2019re Finally`      |
| `ARRANGEMENTS[0].title`           | `You're the`    | `You\u2019re the`         |
| `ARRANGEMENTS[2].title`           | `'Em All!`      | `\u2019Em All!`           |

**`src/app/work/support-squared/content.tsx`**

| Where                             | Today                                   | Becomes                                  |
| --------------------------------- | --------------------------------------- | ---------------------------------------- |
| `TEAM[0].name`                    | `"Ludo" DeAnda`                         | `\u201CLudo\u201D DeAnda`                |
| `PICTURES.cobhsBuilding.caption`  | `haven&apos;t replaced`                 | `haven&rsquo;t replaced`                 |
| `PICTURES.cobhsBuilding.caption`  | `&ldquo;Gulliver&apos;s Travels&rdquo;` | `&ldquo;Gulliver&rsquo;s Travels&rdquo;` |
| `INSTRUCTOR_TESTIMONIALS[1].text` | `work... [your`                         | `work\u2026 [your`                       |

**`src/app/work/vibrant-grants/content.tsx`**

| Where                                     | Today              | Becomes                   |
| ----------------------------------------- | ------------------ | ------------------------- |
| `TEAM[0].name`                            | `"Ludo" DeAnda`    | `\u201CLudo\u201D DeAnda` |
| `PICTURES.usabilityTesting.caption`       | `NSR's Vibrancy`   | `NSR\u2019s Vibrancy`     |
| `ACCEPTANCE_TESTING_TESTIMONIALS[2].text` | `would've thought` | `would\u2019ve thought`   |
| `EXECUTIVE_DIRECTOR_TESTIMONIAL.text`     | `[NSR's Vibrancy`  | `[NSR\u2019s Vibrancy`    |

**`src/app/work/rendezvous-and-meet-cute/content.tsx`**

| Where                               | Today                              | Becomes                             |
| ----------------------------------- | ---------------------------------- | ----------------------------------- |
| `CLIENT.note.body`                  | `University&apos;s Human-Computer` | `University&rsquo;s Human-Computer` |
| `DESIGN_PRINCIPLES[1].body`         | `others' access`                   | `others\u2019 access`               |
| `PICTURES.componentsLockup.caption` | `Bumble's look`                    | `Bumble\u2019s look`                |
| `INSTRUCTOR_TESTIMONIALS[1].text`   | `Android's system,`                | `Android\u2019s system,`            |
| `INSTRUCTOR_TESTIMONIALS[3].text`   | `you've produced`                  | `you\u2019ve produced`              |

**`src/app/work/rendezvous-and-meet-cute/illustrations.tsx`**

| Where                  | Today           | Becomes              |
| ---------------------- | --------------- | -------------------- |
| `HESITATIONS[1].quote` | `That's a`      | `That\u2019s a`      |
| `HESITATIONS[1].quote` | `I've never`    | `I\u2019ve never`    |
| `HESITATIONS[2].quote` | `I've matched`  | `I\u2019ve matched`  |
| `CAPABILITIES[1].name` | `you're nearby` | `you\u2019re nearby` |

**`src/components/site/SiteFooter.tsx`**

| Where            | Today                                      | Becomes                                      |
| ---------------- | ------------------------------------------ | -------------------------------------------- |
| Copyright holder | `Daniel&nbsp;&quot;Ludo&quot;&nbsp;DeAnda` | `Daniel&nbsp;&ldquo;Ludo&rdquo;&nbsp;DeAnda` |

**`public/work/vibrant-grants/diagrams/community-oriented.svg`**

This diagram's text is visible on the Vibrant Grants page. SVG is XML, which doesn't define `&mdash;` or `&rsquo;`, so it needs numeric entities.

| Where             | Today                                | Becomes                |
| ----------------- | ------------------------------------ | ---------------------- |
| "Mr. Okafor" line | `Okafor`, a literal em dash, `first` | `Okafor &#8212; first` |
| "Her mom's" line  | `Her mom's`                          | `Her mom&#8217;s`      |

**What stays in ASCII**

- `alt` text, `aria-label`s, and the constants that hold them (`LABELS.avatarAlt`, `SWAP_STATUSES_ALT`).
- Code comments and doc comments.
- `public/resume-daniel-ludo-deanda.md` and the PDF beside it, which aren't part of the site's pages.
- Hyphens in compounds and names, such as "Dallas-Fort Worth" and "Meet-Cute".

The home page's name is the only replacement that other visuals are drawn around, since `ARROWS` is positioned relative to it. Curling its quotes changes its width by at most 2px, so the arrows need no tuning.

### 3b. The lint rule

`local/no-straight-typography` flags straight quotes, hyphens used as dashes, and `...` in visible copy. In `.mdx` files it only checks props, since the plugin handles the rest. Add it to the `local` plugin next to `no-literal-typography`, but enable it in a separate block with `files: ["src/**/*.{ts,tsx,mdx}"]`. Otherwise it flags messages in tooling, such as the ones in `eslint.config.mjs`.

On the current code it reports 90 problems and no false positives: 36 in copy that moves to MDX, and 54 that disappear once the 3a replacements are made.

```js
// Matches straight quotes, hyphens used as dashes, and three dots in copy. A
// double quote must open a word, since code strings often contain other ones.
const STRAIGHT_TYPOGRAPHY =
  /(?<=\p{L})'(?=\p{L})|(?<=s)'(?=\s)|(?<=^|\s)'(?=\p{L})|(?<=^|\s)"(?=\p{L})|(?<=[\p{L}.,!?\u2019\u201D]) --?(?=\s\p{L}|\s*$)|\.{3}/u;

// Matches the names of props, members, and constants
// that hold text for ATs, which stays in plain ASCII
const AT_TEXT_NAME = /^(?:alt|aria-.+|.+Alt|.+_ALT)$/;

// Flags plain ASCII in place of typographic characters in visible copy
const noStraightTypography = {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      straight:
        "Write `{{match}}` as its typographic equivalent: an entity in JSX (e.g., `&rsquo;`) or an escape in strings (e.g., `\\u2019`). Only text for ATs (e.g., `alt`) stays in ASCII.",
    },
  },
  create: ({ sourceCode, report, filename }) => {
    const shouldCheck = (node) => {
      const ancestors = sourceCode.getAncestors(node);
      // `remark-smartypants` handles everything in MDX files except for props
      if (
        filename.endsWith(".mdx") &&
        !ancestors.some(({ type }) => type === "JSXAttribute")
      )
        return false;
      return !ancestors.some(({ name, key, id }) => {
        const { name: identifier, value } = name ?? key ?? id ?? {};
        return AT_TEXT_NAME.test(identifier ?? value);
      });
    };
    const check = (node, text) => {
      const match = text.replace(/\s+/g, " ").match(STRAIGHT_TYPOGRAPHY);
      if (match && shouldCheck(node))
        report({
          node,
          messageId: "straight",
          data: { match: match[0].trim() },
        });
    };
    return {
      // Values are already parsed, so `&apos;` and `&quot;` match too
      JSXText: (node) => check(node, node.value),
      Literal: (node) => {
        if (typeof node.value === "string") check(node, node.value);
      },
      TemplateElement: (node) => check(node, node.value.cooked),
    };
  },
};
```

`react/no-unescaped-entities` stays on and also reports raw quotes in JSX. Its message suggests `&apos;`, but `&rsquo;` is the one to pick.

### 3c. Literal characters in files

ESLint doesn't check Markdown or CSS, where 374 literal characters remain. None of them is visible on the site.

| Literal character            | Replacement                       | Count |
| ---------------------------- | --------------------------------- | ----- |
| Em dash (U+2014)             | `-`, keeping the spaces around it | 180   |
| Ellipsis (U+2026)            | `...`                             | 122   |
| En dash (U+2013)             | `-`                               | 68    |
| Curly quotes (U+2018-U+201D) | `'` or `"`                        | 4     |

| File                                                       | Em dash  | Ellipsis | En dash | Curly quotes |
| ---------------------------------------------------------- | -------- | -------- | ------- | ------------ |
| `AGENTS.md`                                                | 0 (of 2) | 36       | 3       |              |
| `agents/css-modules.md`                                    |          | 4        |         |              |
| `agents/doc-comments.md`                                   |          | 13       |         |              |
| `agents/logos.md`                                          |          |          | 4       |              |
| `agents/options.md`                                        |          | 4        |         |              |
| `agents/route-content.md`                                  |          |          | 1       | 3            |
| `docs/case-studies/rendezvous-and-meet-cute.md`            |          |          | 1       |              |
| `docs/case-studies/support-squared.md`                     |          |          | 3       |              |
| `docs/case-studies/vibrant-grants.md`                      |          |          |         | 1            |
| `docs/visuals-architecture/claude-design-diagram-rules.md` |          | 10       | 6       |              |
| `docs/visuals-architecture/v1/diagram-brief.md`            | 37       | 2        | 14      |              |
| `docs/visuals-architecture/v1/enumeration.md`              | 8        | 1        | 2       |              |
| `docs/visuals-architecture/v2/diagram-brief.md`            | 42       | 4        | 1       |              |
| `docs/visuals-architecture/v2/specification.md`            |          | 11       | 3       |              |
| `docs/visuals-architecture/v3/diagram-brief.md`            | 43       | 5        | 4       |              |
| `docs/visuals-architecture/v3/specification.md`            | 1        | 12       | 6       |              |
| `docs/visuals-architecture/v4/diagram-brief.md`            | 49       | 9        | 3       |              |
| `docs/visuals-architecture/v4/specification.md`            |          | 11       | 2       |              |
| `src/app/work/support-squared/illustrations.module.css`    |          |          | 10      |              |
| `src/components/site/AnimatedLogo/AnimatedLogo.module.css` |          |          | 5       |              |

**The two em dashes in `AGENTS.md` have to stay.** They're inside the block that `next dev` writes, and it would restore them on its next run.

Two edits need care:

- The three curly quotes in `agents/route-content.md` are in the rule about entities, which gets rewritten anyway (see [Documentation](#documentation)).
- Longer replacements shift Markdown tables and the aligned comments in both CSS modules. Prettier realigns the tables, but the comments need a check by hand.

## Documentation

| File                        | Phase | Change                                                                                                                                                                                                       |
| --------------------------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `AGENTS.md`, Tooling        | 2     | Mention `pnpm typecheck` and that it covers `.mdx`.                                                                                                                                                          |
| `AGENTS.md`, Project layout | 2     | Add `prose.mdx`, `mdx/`, and `src/mdx-components.tsx`.                                                                                                                                                       |
| `AGENTS.md`, Colocation     | 2     | Say that long-form copy goes in `prose.mdx`, and typed data in `content.tsx`.                                                                                                                                |
| `agents/route-content.md`   | 2     | Rewrite rule 5 for `prose.mdx`, since `PROSE` and `SECTION_HEADINGS` remain only on pages without MDX. Extend the import direction. Say in rule 1 that `CaseStudyHeader` renders a case study's title block. |
| `agents/mdx.md` (new)       | 2     | Authoring rules: markers, heading ids, blank lines, imports, links, props, sorting by type, and the smartypants exceptions.                                                                                  |
| `AGENTS.md`, Text wrapping  | 3     | Add a typography rule: entities in JSX, escapes in strings, ASCII in MDX prose, comments, and text for ATs, spaced em dashes, and no literal characters anywhere. Name both lint rules.                      |
| `agents/route-content.md`   | 3     | Replace the last rule, which asks for `&apos;`, with the same typography rule.                                                                                                                               |

`/about`, `/resume`, and `/extras` keep their current `content.tsx` approach.

## Blog

This is separate work that follows the three phases. A post has the same shape as a case study, with `illustrations.tsx` only if it has any:

```text
src/app/blog/
  page.tsx                  index, maps over POSTS
  content.tsx               POSTS, a hand-ordered list of teasers
  <post>/
    page.tsx                metadata, <main>, header, <Prose />
    prose.mdx
    content.tsx             TITLE, date, TEASER, pictures
    illustrations.tsx       optional
```

A `blog/[slug]` route would load every post's illustrations for every post. In a test with two posts, the text-only one downloaded the other's illustration CSS and client JavaScript. With a folder per post, it didn't.

The case study work already covers figures, custom illustrations, sections, the table of contents, spacing, typography, links, and all of the checks. The blog still needs:

- A header with the title and date.
- Styles for the Markdown elements that case studies don't use: lists, block quotes, code, `####` headings, tables, and rules. Tailwind resets these, so an unmapped list has no bullets. I suggest that the plugin reject any element without a style, so that an unstyled one can't ship by accident.
- `ArticleBody` without a table of contents, for posts that have no headings, and top padding for text above the first heading.
- Internal links. `[text](/work)` currently becomes an `ExternalLink`, so the `a` mapping needs a branch for `/` and `#` that uses the link style from `/about`.
- The Blog entry in `NAV_ITEMS`, which is commented out today.

Questions to settle then include syntax highlighting, an RSS feed, and what the index shows for each post.

## Risks

| Risk                                                            | Mitigation                                                                                                                 |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `next build` alone won't catch a wrong prop in MDX.             | Run `pnpm typecheck` before committing, and add it to CI or a `prebuild` script if you want it enforced.                   |
| The type check depends on a pinned package and Volar internals. | It only affects checking, never the site. If it breaks, the MDX extension for VS Code should still report the same errors. |
| The list of artifact kinds exists twice.                        | An `.mjs` plugin can't import the enum. A kind that's missing from the plugin's list stops the build with a clear message. |
| `Figure` or `Feature` becomes a client component.               | Sorting by type would treat figures as copy, which is obvious on the page. The doc comments warn about it.                 |
| Edits to a plugin seem to do nothing in `pnpm dev`.             | Restart the dev server. Edits to `.mdx` files appear without one.                                                          |
| `@next/mdx` and `next` drift apart.                             | Upgrade them together.                                                                                                     |

## What was tested

These ran in a scratch copy with Next 16.3.7, Turbopack, and Chromium:

| Check                                                            | Result                                                                                                                                               |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Support Squared, ported in full with this plan's syntax          | Same visible text apart from typography at 375, 768, and 1280px. No style differences among 253 elements, and only the four listed gaps move blocks. |
| Smartypants on all 62 JSX passages in the studies' `content.tsx` | All 54 quotes and apostrophes curl in the right direction                                                                                            |
| 18 malformed headings and blocks                                 | All stop compilation with a line number                                                                                                              |
| `pnpm typecheck` without a `.next` folder                        | Passes in about 3 seconds, and catches a wrong picture name in `prose.mdx`                                                                           |
| The complete ESLint config, on `.tsx` and `.mdx` files           | Reports planted errors in MDX, and otherwise only copy that hasn't been ported                                                                       |
| Every 3a replacement in `src/`                                   | Builds, and leaves no straight quotes or `...` in the visible text or titles of `/`, `/about`, `/extras`, and `/resume`                              |
| Mulish                                                           | Has glyphs for all six characters                                                                                                                    |

Two more checks covered parts of the other two studies, using earlier versions of the plugins and components:

- Every insight, activity, additional activity, and artifact, written with markers, rendered the same visible text as today's pages.
- Two Rendezvous and Meet-Cute feature groups, one paired and one with asides, had the same text, positions, and styles as `FeatureGroupShowcase` when written with `Feature`.

Not tested: full ports of the other two studies, the SVG and 3c replacements, interactions such as lightboxes on the ported page, other browsers, and the MDX extension for VS Code.

## Appendix: the plugins

These are the tested files.

### `mdx/mdast.mjs`

```js
/**
 * Converts plain data to the ESTree expression that evaluates to it.
 * @param value a string, number, boolean, array, or plain object
 * @returns the expression, without any `undefined` members of the `value`
 */
const toExpression = (value) => {
  if (Array.isArray(value))
    return { type: "ArrayExpression", elements: value.map(toExpression) };
  if (typeof value !== "object") return { type: "Literal", value };
  return {
    type: "ObjectExpression",
    properties: Object.entries(value)
      .filter(([, member]) => member !== undefined)
      .map(([key, member]) => ({
        type: "Property",
        kind: "init",
        method: false,
        shorthand: false,
        computed: false,
        key: { type: "Identifier", name: key },
        value: toExpression(member),
      })),
  };
};

/**
 * Creates a JSX attribute whose value is plain data.
 * @param name the name of the attribute
 * @param value the data to be passed as its value
 * @returns the attribute
 */
const createAttribute = (name, value) => ({
  type: "mdxJsxAttribute",
  name,
  value: {
    type: "mdxJsxAttributeValueExpression",
    value: "",
    data: {
      estree: {
        type: "Program",
        sourceType: "module",
        body: [
          { type: "ExpressionStatement", expression: toExpression(value) },
        ],
      },
    },
  },
});

/**
 * Creates a JSX element, which MDX resolves through `mdx-components.tsx`.
 * @param name the name of the component to be rendered
 * @param props the props of the element; `undefined` ones are left out
 * @param children the Markdown nodes to be rendered inside the element
 * @returns the element
 */
export const createElement = (name, props, children = []) => ({
  type: "mdxJsxFlowElement",
  name,
  attributes: Object.entries(props)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => createAttribute(key, value)),
  children,
});

/**
 * Reads the text of a node, and fails the build if it has any formatting.
 * @param node the node whose text is to be read
 * @param file the MDX file being compiled
 * @returns the text
 */
export const readText = (node, file) => {
  if (node.children.some(({ type }) => type !== "text"))
    file.fail("This text must be plain", node);
  return node.children.map(({ value }) => value).join("");
};
```

### `mdx/remarkHeadingBlocks.mjs`

```js
import { createElement, readText } from "./mdast.mjs";
import { isSectionHeading, readHeading } from "./remarkSections.mjs";

/**
 * A pattern matching the marker at the end of a heading (e.g., `[!insight]`).
 */
const HEADING_MARKER = /\s*\[!([\w-]+)\]$/;

/**
 * Every value of `ArtifactKind`, repeated here b/c an
 * `.mjs` plugin can't import from `ArtifactStrip.tsx`.
 */
const ARTIFACT_KINDS = [
  "document",
  "image",
  "slides",
  "video",
  "design-file",
  "prototype",
  "source-code",
];

/**
 * Reads the list that makes up a block, each of whose
 * items must be a single link or plain text.
 * @param nodes the nodes beneath the heading of the block
 * @param heading the heading of the block
 * @param file the MDX file being compiled
 * @returns the text, URL, and title (if any) of each item, and its node
 */
const readListItems = (nodes, heading, file) => {
  const [list, ...rest] = nodes;
  if (list?.type !== "list" || rest.length > 0)
    file.fail(
      "This heading must be followed by one list and nothing else",
      heading,
    );
  return list.children.map((item) => {
    const [paragraph, ...others] = item.children;
    const [content, ...siblings] = paragraph?.children ?? [];
    if (
      !["link", "text"].includes(content?.type) ||
      others.length > 0 ||
      siblings.length > 0
    )
      file.fail("Each item must be a single link or plain text", item);
    return content.type === "text"
      ? { item, text: content.value }
      : {
          item,
          text: readText(content, file),
          href: content.url,
          title: content.title,
        };
  });
};

/**
 * The function that builds the element for each marker.
 */
const BLOCKS = {
  insight: ({ label, nodes }) =>
    createElement("Insight", { headline: label }, nodes),

  activity: ({ label, nodes }) =>
    createElement("Activity", { name: label }, nodes),

  "additional-activities": ({ label, nodes, heading, file }) =>
    createElement("AdditionalActivities", {
      activities: readListItems(nodes, heading, file).map(({ text, href }) => ({
        name: text,
        href,
      })),
      heading: label,
    }),

  artifacts: ({ id, label, nodes, heading, file }) => {
    if (file.data.closingHeading)
      file.fail("A page can have only one `[!artifacts]` heading", heading);
    const artifacts = readListItems(nodes, heading, file).map(
      ({ item, text, href, title: kind }) => {
        if (!href) file.fail("An artifact must be a link", item);
        if (!ARTIFACT_KINDS.includes(kind))
          file.fail(
            `An artifact needs a kind, as in [Label](href "kind"): ${ARTIFACT_KINDS.join(", ")}`,
            item,
          );
        return { label: text, href, kind };
      },
    );
    // Read by `remarkSections`, which adds it to the table of contents
    file.data.closingHeading = { id, label };
    return createElement("ArtifactStrip", {
      artifacts,
      heading: { id, label },
    });
  },
};

/**
 * Turns every `### Heading [!marker]`, along with the nodes beneath
 * it, into the component that its marker names. A block runs until the
 * next `##` or `###` heading. Must run before `remarkSections`.
 * @returns the transformer
 */
const remarkHeadingBlocks = () => (tree, file) => {
  const children = [];
  for (let i = 0; i < tree.children.length; i++) {
    const node = tree.children[i];
    const text = node.type === "heading" && node.children.at(-1)?.value;
    const marker = text && text.match(HEADING_MARKER)?.[1];
    if (!marker) {
      if (text && text.includes("[!"))
        file.fail("A `[!marker]` must come last in its heading", node);
      children.push(node);
      continue;
    }

    if (!Object.hasOwn(BLOCKS, marker))
      file.fail(`"[!${marker}]" isn't a kind of heading block`, node);
    if (node.depth !== 3 || node.children.length > 1)
      file.fail("A marked heading must be a plain-text `###`", node);
    node.children[0].value = text.replace(HEADING_MARKER, "");
    const { id, label } = readHeading(node, file);

    const nodes = [];
    while (tree.children[i + 1] && !isSectionHeading(tree.children[i + 1]))
      nodes.push(tree.children[++i]);
    const block = BLOCKS[marker]({ id, label, nodes, heading: node, file });

    // Neighboring activities share one accordion, whose first item starts open
    const previousBlock = children.at(-1);
    if (marker !== "activity") children.push(block);
    else if (previousBlock?.name === "Activities")
      previousBlock.children.push(block);
    else {
      block.attributes.push({ type: "mdxJsxAttribute", name: "open" });
      children.push(createElement("Activities", {}, [block]));
    }
  }
  tree.children = children;
};

export default remarkHeadingBlocks;
```

### `mdx/remarkSections.mjs`

```js
import { visit } from "unist-util-visit";
import { createElement } from "./mdast.mjs";

/**
 * A pattern matching the id at the end of a heading (e.g., `[#client]`).
 */
const EXPLICIT_ID = /\s*\[#([\w-]+)\]$/;

/**
 * Computes the id of a heading that doesn't specify its own.
 * @param label the text of the heading
 * @returns the `label` in kebab-case, without any apostrophes
 */
const getSlug = (label) =>
  label
    .toLowerCase()
    .replace(/['\u2019]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");

/**
 * Reads the id and label of a heading, and
 * fails the build if it has any formatting.
 * @param node the heading to be read
 * @param file the MDX file being compiled
 * @returns the id and label
 */
export const readHeading = (node, file) => {
  if (node.children.some(({ type }) => type !== "text"))
    file.fail("A `##` or `###` heading must be plain text", node);
  const text = node.children
    .map(({ value }) => value)
    .join("")
    .trim();
  const label = text.replace(EXPLICIT_ID, "");
  return { id: text.match(EXPLICIT_ID)?.[1] ?? getSlug(label), label };
};

/**
 * Determines whether a node is a heading that starts a section or subsection.
 * @param node the node to be checked
 * @returns `true` if the `node` is a `##` or `###` heading, `false` otherwise
 */
export const isSectionHeading = (node) =>
  node.type === "heading" && (node.depth === 2 || node.depth === 3);

/**
 * Nests the page's content in a `Section` for every `##` heading and
 * a `Subsection` for every `###` heading, spaces it with `Flow`, and wraps
 * it all in an `ArticleBody` that receives the table of contents.
 * @returns the transformer
 */
const remarkSections = () => (tree, file) => {
  const { closingHeading } = file.data;
  const ids = new Set(closingHeading && [closingHeading.id]);

  visit(tree, "heading", (node, _, parent) => {
    if (node.depth === 1)
      file.fail(
        "The page title belongs in the header, not in a `#` heading",
        node,
      );
    if (parent !== tree && isSectionHeading(node))
      file.fail("A `##` or `###` heading can't be nested in a component", node);
  });

  const esm = [];
  const body = [];
  const headings = [];
  let sectionFlow;
  let currentFlow;
  for (const node of tree.children) {
    if (node.type === "mdxjsEsm") esm.push(node);
    else if (isSectionHeading(node)) {
      if (node.depth === 3 && !sectionFlow)
        file.fail("A `###` heading must follow a `##` heading", node);
      const heading = readHeading(node, file);
      if (ids.has(heading.id))
        file.fail(
          `The id "${heading.id}" is already in use; add one like [#another-id]`,
          node,
        );
      ids.add(heading.id);

      const flow = createElement("Flow", {});
      if (node.depth === 2) {
        headings.push(heading);
        body.push(createElement("Section", { heading }, [flow]));
        sectionFlow = flow;
      } else {
        (headings.at(-1).subheadings ??= []).push(heading);
        sectionFlow.children.push(
          createElement("Subsection", { heading }, [flow]),
        );
      }
      currentFlow = flow;
    } else {
      // Anything above the first heading is the lead of the article
      if (!currentFlow) {
        currentFlow = createElement("Flow", {});
        body.push(currentFlow);
      }
      currentFlow.children.push(node);
    }
  }

  tree.children = [
    ...esm,
    createElement("ArticleBody", { headings, closingHeading }, body),
  ];
};

export default remarkSections;
```
