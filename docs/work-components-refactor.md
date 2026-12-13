# Refactoring overhaul: extracting `src/app/work/`'s shared code

`src/app/work/` holds twelve shared modules (types, components, hooks, and helpers) that `/blog` and `/about` will also need. This plan moves every component to `src/components/`, where the "one exported component per file" principle applies, every hook to `src/hooks/`, and the remaining helpers to a new `src/utils/`. It also says where every type, constant, and helper ends up. Afterwards, `src/app/work/` holds only its two route folders.

## Scope

**In scope:** the twelve shared modules in `src/app/work/` (`atoms.tsx`, `cards.tsx`, `carousels.tsx`, `controls.tsx`, `devices.tsx`, `dialogs.tsx`, `figures.tsx`, `menus.tsx`, `pictures.tsx`, `playback.ts`, `sections.tsx`, `types.ts`, `videos.tsx`), the import statements of every file that uses them, `AGENTS.md`, and a pointer note in the v4 visuals docs.

**Out of scope:**

- Everything in `src/app/resume/`. For this plan, it doesn't exist: it causes no renames, and the clashes and overlaps that a later resume overhaul will raise (e.g., two `Section`s, or `ClientLogo` vs. `OrgLogo`) are left for that overhaul.
- The `content.tsx` and `illustrations.tsx` files. Both files and all their contents stay where they are. **Only their import statements change**, because the modules they import from move.
- Any behavior or visual change. The result must render pixel-identically.
- Renames, apart from merging `FloatingPlaybackButton` and `FloatingExpandButton` into `FloatingButton`.

## Decisions

| Question                         | Decision                                                                                                                                                                                                                                        |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Layout of `src/components/`      | **Hybrid.** Every building block is top-level. Only parts that exist solely as one parent's kinds or items nest under it: `Figure`'s bodies in `Figure/`, and `FeatureShowcase` in `FeatureGroupShowcase/`.                                     |
| Private helper components        | Stay unexported in their consumer's file (`FigureFrame`, `QuoteCard`, `StatusBar`, …), so each file still exports only one component.                                                                                                           |
| Data types                       | Each one lives with the component that owns it and is re-exported through that component's barrel, following `DiagramAnimation` and `IcebergExplainerText`. `work/types.ts` is deleted.                                                         |
| `Video`                          | `Figure/types.ts`, beside `Picture`. `ScrubbingPlayer`, `DeviceFrame`, and `Lightbox` import it from `@/components/Figure` (a type-only cycle).                                                                                                 |
| `Heading`, `SectionHeading`      | `TableOfContents.tsx`, the only component that reads all of `SectionHeading`, `subheadings` included.                                                                                                                                           |
| `Client`                         | `CaseStudySummary.tsx`, which reads every member. `ClientLogo` imports it from there (type only).                                                                                                                                               |
| Playback helpers                 | `src/utils/playback.ts`. `src/utils/` is new and holds only shared helper modules, so `src/lib/` keeps its current definition.                                                                                                                  |
| `GroupBody`                      | Becomes file-private in `Figure/Figure.tsx`, beside `FigureFrame`, so the two still render each other but no files import each other in a cycle. `GroupBodyProps` is dissolved (see [`GroupBody` becomes private](#groupbody-becomes-private)). |
| `FLOATING_BUTTON_CLASS_NAMES`    | Dissolved. `FloatingPlaybackButton` and `FloatingExpandButton` merge into one `FloatingButton` with `kind: "playback" \| "expand"` and props specific to each kind (see [`FloatingButton` merge](#floatingbutton-merge)).                       |
| Doc comments                     | Docs on components that `/blog` and `/about` plausibly reuse stop saying "case study" (see [Doc generalization](#doc-generalization)). Docs on case-study-specific components keep their wording.                                               |
| `AGENTS.md`'s sibling-route rule | Deleted: shared code always goes in `src/components/`, `src/hooks/`, or `src/utils/`.                                                                                                                                                           |
| v4 visuals docs                  | A pointer note goes at the top of `docs/visuals-architecture/v4/specification.md` and of `diagram-brief.md`. Nothing else in them changes.                                                                                                      |
| Hooks                            | All four go to `src/hooks/`, including `useCurrentSectionID`, which `menus.tsx` keeps private today. This is a deliberate exception to the colocation rule, made in anticipation of `/blog`.                                                    |
| Process                          | One pass, verified once (see [Procedure and verification](#procedure-and-verification)). Claude never commits.                                                                                                                                  |

## Target layout

```
src/
  app/work/
    rendezvous-and-meet-cute/   content.tsx, illustrations.tsx, page.tsx (imports only)
    vibrant-grants/             content.tsx, illustrations.tsx, page.tsx (imports only)
  components/
    ActivityAccordionItem.tsx   + FeaturedActivity
    AdditionalActivities.tsx    + AdditionalActivity
    ArtifactStrip.tsx           + ArtifactKind, Artifact
    Caption.tsx
    Card.tsx                    + Tone
    CaseStudySummary.tsx        + TeamMember, Client
    ClientLogo.tsx
    ControlButton.tsx
    DeviceFrame.tsx             + Device, PORTRAIT_FRAME_WIDTH_CLASS_NAMES, PHONE_SCREEN_WIDTH
    Eyebrow.tsx
    FeatureGroupShowcase/
      FeatureGroupShowcase.tsx  + FeatureGroup
      FeatureShowcase.tsx       + Feature
      index.ts
    Figure/
      Figure.tsx                + FigureProps, Visual (FigureFrame and GroupBody private)
      CalloutBody.tsx           + Callout
      CardsBody.tsx             + CardItem
      CarouselBody.tsx          "use client"
      PictureBody.tsx           "use client"
      SplitPictureBody.tsx
      TestimonialsBody.tsx      + Quote
      VideoBody.tsx             "use client"
      types.ts                  Picture, Video
      index.ts
    FloatingButton.tsx          (merges FloatingPlaybackButton + FloatingExpandButton)
    InsightHero.tsx             + Insight
    Lightbox.tsx
    Paragraph.tsx
    ProgressSteps.tsx
    ProgressTrack.tsx
    ProgressTracks.tsx
    ScrubbingPlayer.tsx
    Section.tsx
    Subsection.tsx
    TableOfContents.tsx         "use client"; + Heading, SectionHeading
  hooks/
    useCarousel.ts
    useConditionalPlayback.ts
    useCurrentSectionID.ts
    usePlaybackState.ts
  utils/
    playback.ts                 play, getProgressFraction, showProgress
```

That's 21 new top-level single-file components, 2 new component folders, 4 new hooks, and 1 new helper module.

## Where everything goes

These tables list every declaration in the twelve modules, by source file. "Public" means exported from its new file (and from the barrel, for a folder). "Private" means file-private. The props type of every exported component is exported beside it, under the same name as today, unless a note says otherwise.

### `types.ts` (deleted)

| Item                 | Kind | Destination                                                    | Visibility             |
| -------------------- | ---- | -------------------------------------------------------------- | ---------------------- |
| `Heading`            | type | `src/components/TableOfContents.tsx`                           | public                 |
| `SectionHeading`     | type | `src/components/TableOfContents.tsx`                           | public                 |
| `Device`             | type | `src/components/DeviceFrame.tsx`                               | public                 |
| `Picture`            | type | `src/components/Figure/types.ts`                               | public (barrel)        |
| `Video`              | type | `src/components/Figure/types.ts`                               | public (barrel)        |
| `Callout`            | type | `src/components/Figure/CalloutBody.tsx`                        | public (barrel)        |
| `CardItem`           | type | `src/components/Figure/CardsBody.tsx`                          | public (barrel)        |
| `Quote`              | type | `src/components/Figure/TestimonialsBody.tsx`                   | public (barrel)        |
| `TeamMember`         | type | `src/components/CaseStudySummary.tsx`                          | public                 |
| `Client`             | type | `src/components/CaseStudySummary.tsx`                          | public                 |
| `FeaturedActivity`   | type | `src/components/ActivityAccordionItem.tsx`                     | public                 |
| `AdditionalActivity` | type | `src/components/AdditionalActivities.tsx`                      | public                 |
| `Insight`            | type | `src/components/InsightHero.tsx`                               | public                 |
| `Feature`            | type | `src/components/FeatureGroupShowcase/FeatureShowcase.tsx`      | public, not in barrel¹ |
| `FeatureGroup`       | type | `src/components/FeatureGroupShowcase/FeatureGroupShowcase.tsx` | public (barrel)        |
| `ArtifactKind`       | enum | `src/components/ArtifactStrip.tsx`                             | public                 |
| `Artifact`           | type | `src/components/ArtifactStrip.tsx`                             | public                 |

¹ `FeatureGroupShowcase.tsx` imports `Feature` from `./FeatureShowcase`. No caller outside the folder names `Feature` (content builds features inline in `FEATURE_GROUPS: FeatureGroup[]`), so the barrel leaves it out, per `AGENTS.md`'s barrel rule. Add it when a caller needs it.

### `playback.ts` (deleted)

| Item                       | Kind   | Destination                           | Visibility     |
| -------------------------- | ------ | ------------------------------------- | -------------- |
| `play()`                   | helper | `src/utils/playback.ts`               | public (named) |
| `getProgressFraction()`    | helper | `src/utils/playback.ts`               | public (named) |
| `showProgress()`           | helper | `src/utils/playback.ts`               | public (named) |
| `PlaybackState`            | type   | `src/hooks/usePlaybackState.ts`       | public (named) |
| `usePlaybackState()`       | hook   | `src/hooks/usePlaybackState.ts`       | default export |
| `useConditionalPlayback()` | hook   | `src/hooks/useConditionalPlayback.ts` | default export |
| `CarouselState`            | type   | `src/hooks/useCarousel.ts`            | public (named) |
| `useCarousel()`            | hook   | `src/hooks/useCarousel.ts`            | default export |

### `menus.tsx` (deleted)

| Item                       | Kind      | Destination                          | Visibility                     |
| -------------------------- | --------- | ------------------------------------ | ------------------------------ |
| `READING_THRESHOLD_OFFSET` | constant  | `src/hooks/useCurrentSectionID.ts`   | private                        |
| `SCROLL_BOTTOM_TOLERANCE`  | constant  | `src/hooks/useCurrentSectionID.ts`   | private                        |
| `useCurrentSectionID()`    | hook      | `src/hooks/useCurrentSectionID.ts`   | default export (private today) |
| `getIDs()`                 | helper    | `src/components/TableOfContents.tsx` | private                        |
| `renderItem()`             | helper    | `src/components/TableOfContents.tsx` | private                        |
| `TableOfContents`          | component | `src/components/TableOfContents.tsx` | default export                 |

### `atoms.tsx` (deleted)

| Item         | Kind      | Destination                     |
| ------------ | --------- | ------------------------------- |
| `Paragraph`  | component | `src/components/Paragraph.tsx`  |
| `Eyebrow`    | component | `src/components/Eyebrow.tsx`    |
| `Caption`    | component | `src/components/Caption.tsx`    |
| `ClientLogo` | component | `src/components/ClientLogo.tsx` |

### `controls.tsx` (deleted)

| Item                          | Kind      | Destination                                                            |
| ----------------------------- | --------- | ---------------------------------------------------------------------- |
| `ControlButton`               | component | `src/components/ControlButton.tsx`                                     |
| `FLOATING_BUTTON_CLASS_NAMES` | constant  | Dissolved: its classes become the base classes in `FloatingButton.tsx` |
| `FloatingPlaybackButton`      | component | `src/components/FloatingButton.tsx`, as `kind: "playback"`             |
| `FloatingPlaybackButtonProps` | type      | Replaced by `FloatingButtonProps`                                      |
| `FloatingExpandButton`        | component | `src/components/FloatingButton.tsx`, as `kind: "expand"`               |
| `FloatingExpandButtonProps`   | type      | Replaced by `FloatingButtonProps`                                      |
| `ProgressTrack`               | component | `src/components/ProgressTrack.tsx`                                     |
| `ProgressTracks`              | component | `src/components/ProgressTracks.tsx`                                    |
| `ProgressSteps`               | component | `src/components/ProgressSteps.tsx`                                     |

### `devices.tsx` (deleted)

| Item                               | Kind      | Destination                      | Visibility |
| ---------------------------------- | --------- | -------------------------------- | ---------- |
| `WINDOW_CLASS_NAMES`               | constant  | `src/components/DeviceFrame.tsx` | private    |
| `PORTRAIT_FRAME_WIDTH_CLASS_NAMES` | constant  | `src/components/DeviceFrame.tsx` | public     |
| `PHONE_SCREEN_WIDTH`               | constant  | `src/components/DeviceFrame.tsx` | public²    |
| `FRAME_CLASS_NAMES`                | constant  | `src/components/DeviceFrame.tsx` | private    |
| `DeviceFrame`                      | component | `src/components/DeviceFrame.tsx` | default    |

² Only `PictureBody` reads `PHONE_SCREEN_WIDTH`, but it describes the phones' screens (a property of the device), which is why it moved into `devices.tsx` during the visuals overhaul. It stays with `DeviceFrame`.

### `dialogs.tsx` (deleted)

| Item              | Kind      | Destination                          |
| ----------------- | --------- | ------------------------------------ |
| `Lightbox`        | component | `src/components/Lightbox.tsx`        |
| `ScrubbingPlayer` | component | `src/components/ScrubbingPlayer.tsx` |

### `cards.tsx` (deleted)

| Item                  | Kind      | Destination                                  | Visibility             |
| --------------------- | --------- | -------------------------------------------- | ---------------------- |
| `Tone`                | type      | `src/components/Card.tsx`                    | public (private today) |
| `TONE_CLASS_NAMES`    | constant  | `src/components/Card.tsx`                    | private                |
| `COLUMNS_CLASS_NAMES` | constant  | `src/components/Figure/CardsBody.tsx`        | private                |
| `Card`                | component | `src/components/Card.tsx`                    | default                |
| `CalloutBody`         | component | `src/components/Figure/CalloutBody.tsx`      | default                |
| `QuoteCard`           | component | `src/components/Figure/TestimonialsBody.tsx` | private                |
| `TestimonialsBody`    | component | `src/components/Figure/TestimonialsBody.tsx` | default                |
| `CardsBody`           | component | `src/components/Figure/CardsBody.tsx`        | default                |

`Tone` becomes public because `Card` and the three bodies that take a `tone` no longer share a file. `AGENTS.md` says a union that is reused elsewhere is named rather than inlined.

### `figures.tsx` (deleted)

| Item                               | Kind      | Destination                                                               | Visibility                   |
| ---------------------------------- | --------- | ------------------------------------------------------------------------- | ---------------------------- |
| `Width`                            | type      | `src/components/Figure/Figure.tsx`                                        | private                      |
| `CaptionStyle`                     | type      | `src/components/Figure/Figure.tsx`                                        | private                      |
| `WIDTH_PRESETS`                    | constant  | `src/components/Figure/Figure.tsx`                                        | private                      |
| `GROUP_COLUMNS_MIN_VIEWPORT_WIDTH` | constant  | `src/components/Figure/Figure.tsx`                                        | private                      |
| `getSizes()`                       | helper    | `src/components/Figure/Figure.tsx`                                        | private                      |
| `PHONE_SCALED_SIZES`               | constant  | `src/components/Figure/Figure.tsx`                                        | private                      |
| `DistributiveOmit`                 | type      | `src/components/Figure/Figure.tsx`                                        | private                      |
| `Sized`, `SelfSized`               | types     | `src/components/Figure/Figure.tsx`                                        | private                      |
| `CarouselCaption`                  | type      | `src/components/Figure/Figure.tsx`                                        | private                      |
| `GroupItem`                        | type      | `src/components/Figure/Figure.tsx`                                        | private                      |
| `FigureFrame`                      | component | `src/components/Figure/Figure.tsx`                                        | private                      |
| `GroupBody`                        | component | `src/components/Figure/Figure.tsx`                                        | **private** (exported today) |
| `GroupBodyProps`                   | type      | Dissolved (see [`GroupBody` becomes private](#groupbody-becomes-private)) | —                            |
| `FigureProps`                      | type      | `src/components/Figure/Figure.tsx`                                        | public (barrel)              |
| `Visual`                           | type      | `src/components/Figure/Figure.tsx`                                        | public (barrel)              |
| `Figure`                           | component | `src/components/Figure/Figure.tsx`                                        | default (barrel)             |

### `pictures.tsx`, `videos.tsx`, `carousels.tsx` (deleted)

| Item               | Kind      | Destination                                  | Visibility |
| ------------------ | --------- | -------------------------------------------- | ---------- |
| `ScaledImage`      | component | `src/components/Figure/PictureBody.tsx`      | private    |
| `PictureBody`      | component | `src/components/Figure/PictureBody.tsx`      | default    |
| `SplitPictureBody` | component | `src/components/Figure/SplitPictureBody.tsx` | default    |
| `VideoBody`        | component | `src/components/Figure/VideoBody.tsx`        | default    |
| `CarouselVideos`   | component | `src/components/Figure/CarouselBody.tsx`     | private    |
| `StatusBar`        | component | `src/components/Figure/CarouselBody.tsx`     | private    |
| `CarouselControls` | component | `src/components/Figure/CarouselBody.tsx`     | private    |
| `CarouselBody`     | component | `src/components/Figure/CarouselBody.tsx`     | default    |

The body props types (`PictureBodyProps`, …) stay exported from their files, since `Figure.tsx` derives `FigureProps` from them, but the barrel leaves them out.

### `sections.tsx` (deleted)

| Item                          | Kind      | Destination                                                    | Visibility |
| ----------------------------- | --------- | -------------------------------------------------------------- | ---------- |
| `HYPHENATED_TOKEN`            | constant  | `src/components/InsightHero.tsx`                               | private    |
| `ARTIFACT_KIND_ICONS`         | constant  | `src/components/ArtifactStrip.tsx`                             | private    |
| `renderWithoutHyphenBreaks()` | helper    | `src/components/InsightHero.tsx`                               | private    |
| `CaseStudySummaryItem`        | component | `src/components/CaseStudySummary.tsx`                          | private    |
| `CaseStudySummary`            | component | `src/components/CaseStudySummary.tsx`                          | default    |
| `Section`                     | component | `src/components/Section.tsx`                                   | default    |
| `Subsection`                  | component | `src/components/Subsection.tsx`                                | default    |
| `ActivityAccordionItem`       | component | `src/components/ActivityAccordionItem.tsx`                     | default    |
| `AdditionalActivities`        | component | `src/components/AdditionalActivities.tsx`                      | default    |
| `ArtifactStrip`               | component | `src/components/ArtifactStrip.tsx`                             | default    |
| `InsightHero`                 | component | `src/components/InsightHero.tsx`                               | default    |
| `FeatureShowcase`             | component | `src/components/FeatureGroupShowcase/FeatureShowcase.tsx`      | default    |
| `FeatureGroupShowcase`        | component | `src/components/FeatureGroupShowcase/FeatureGroupShowcase.tsx` | default    |

## New files

Every file below follows `AGENTS.md`'s "Order within a file". It declares its component with `const` and ends with `export default Name;`. Its other exports are inline. Its imports are rewritten to `@/` paths, or to `./` within a folder. The file listing in each entry gives the order of its declarations.

### Doc-link imports

Many of today's imports exist only so that a `{@link}` resolves (e.g., `import type { Figure } from "./figures"` in `cards.tsx`), and `jsdoc/no-undefined-types` flags any link whose name isn't in scope. Keep every such link and rewrite its import in `AGENTS.md`'s form for a default that is needed only as a type:

```ts
import type { default as Figure } from "@/components/Figure";
import type { default as DeviceFrame, Device } from "@/components/DeviceFrame";
```

The moves create several type-only cycles (e.g., `Section` ↔ `TableOfContents`, `CaseStudySummary` ↔ `ClientLogo`, and `Figure` → `VideoBody` → `ScrubbingPlayer` → `type Video` from `Figure`). They're erased at compile time, and they were accepted during the visuals overhaul.

### `"use client"` directives

Next.js needs `"use client";` only on files whose components a Server Component renders directly ([`use-client.md`](../node_modules/next/dist/docs/01-app/03-api-reference/01-directives/use-client.md)), so `AGENTS.md`'s "shared components that need hooks or handlers" means components that need them _and_ can sit at that boundary. A component with a required function prop (`onClose`, `onSelect`) can't: props that cross the boundary must be serializable, and the `next` TypeScript plugin warns about any function prop in a `"use client"` file unless its name is `action` or ends in `Action`. Such components stay directive-less even when they use hooks, and only client components render them. No file gains or loses the directive, so bundles don't change.

| File                                                          | Directive | Why                                                                          |
| ------------------------------------------------------------- | --------- | ---------------------------------------------------------------------------- |
| `TableOfContents.tsx`                                         | keeps it  | Hooks                                                                        |
| `Figure/PictureBody.tsx`, `VideoBody.tsx`, `CarouselBody.tsx` | keep it   | Hooks; imported by `Figure`, a server component                              |
| `Lightbox.tsx`, `ScrubbingPlayer.tsx`                         | none      | Hooks, but a required `onClose` callback; rendered only by client components |
| `ProgressTracks.tsx`, `ProgressSteps.tsx`                     | none      | A required `onSelect` callback; rendered only by `CarouselBody`              |
| `ControlButton.tsx`, `FloatingButton.tsx`, `DeviceFrame.tsx`  | none      | Only pass a callback prop through                                            |
| Everything else, plus every hook and `src/utils/playback.ts`  | none      | No hooks or handlers, or hook and helper modules                             |

### `src/utils/playback.ts`

Named exports, in today's order: `play()`, `getProgressFraction()`, and `showProgress()`. `showProgress()`'s doc links `ProgressTrack`, so the module imports `type { default as ProgressTrack } from "@/components/ProgressTrack"`.

### `src/hooks/`

| File                        | Contents (in order)                                                          | Imports                                                                                                           |
| --------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `usePlaybackState.ts`       | `PlaybackState`, `usePlaybackState`                                          | `useInView`, `usePrefersReducedMotion`                                                                            |
| `useConditionalPlayback.ts` | `useConditionalPlayback`                                                     | `play` from `@/utils/playback`                                                                                    |
| `useCarousel.ts`            | `CarouselState`, `useCarousel`                                               | `useEveryAnimationFrame`, `usePlaybackState`, `getProgressFraction`/`play`/`showProgress` from `@/utils/playback` |
| `useCurrentSectionID.ts`    | `READING_THRESHOLD_OFFSET`, `SCROLL_BOTTOM_TOLERANCE`, `useCurrentSectionID` | Doc links only: `Section`, `Subsection`, and `TableOfContents` (`import type { default as … }`)                   |

### Top-level components

| File                        | Contents (in order)                                                                                                                              | Notable imports                                                                                                                                                    |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ActivityAccordionItem.tsx` | `FeaturedActivity`, `ActivityAccordionItemProps`, `ActivityAccordionItem`                                                                        | `Paragraph`                                                                                                                                                        |
| `AdditionalActivities.tsx`  | `AdditionalActivity`, `AdditionalActivitiesProps`, `AdditionalActivities`                                                                        | `Eyebrow`, `ExternalLink`                                                                                                                                          |
| `ArtifactStrip.tsx`         | `ArtifactKind`, `Artifact`, `ARTIFACT_KIND_ICONS`, `ArtifactStripProps`, `ArtifactStrip`                                                         | `Eyebrow`, `ExternalLink`, `type Heading` from `TableOfContents`; doc link `Section`                                                                               |
| `Caption.tsx`               | `CaptionProps`, `Caption`                                                                                                                        | —                                                                                                                                                                  |
| `Card.tsx`                  | `Tone`, `TONE_CLASS_NAMES`, `CardProps`, `Card`                                                                                                  | Doc link `ActivityAccordionItem`                                                                                                                                   |
| `CaseStudySummary.tsx`      | `TeamMember`, `Client`, `CaseStudySummaryItem`, `CaseStudySummaryProps`, `CaseStudySummary`                                                      | `ClientLogo`, `Eyebrow`, `ExternalLink`, `InfoDialog`, `Paragraph`                                                                                                 |
| `ClientLogo.tsx`            | `ClientLogoProps`, `ClientLogo`                                                                                                                  | `type { Client, TeamMember }` from `CaseStudySummary` (`TeamMember` for a doc link)                                                                                |
| `ControlButton.tsx`         | `ControlButtonProps`, `ControlButton`                                                                                                            | —                                                                                                                                                                  |
| `DeviceFrame.tsx`           | `Device`, `WINDOW_CLASS_NAMES`, `PORTRAIT_FRAME_WIDTH_CLASS_NAMES`, `PHONE_SCREEN_WIDTH`, `FRAME_CLASS_NAMES`, `DeviceFrameProps`, `DeviceFrame` | `FloatingButton`, `ProgressTrack`, `type Video` from `Figure` (doc link)                                                                                           |
| `Eyebrow.tsx`               | `EyebrowProps`, `Eyebrow`                                                                                                                        | Doc link `Caption`                                                                                                                                                 |
| `FloatingButton.tsx`        | `KIND_CLASS_NAMES`, `FloatingButtonProps`, `FloatingButton`                                                                                      | See [`FloatingButton` merge](#floatingbutton-merge)                                                                                                                |
| `InsightHero.tsx`           | `Insight`, `HYPHENATED_TOKEN`, `renderWithoutHyphenBreaks()`, `InsightHeroProps`, `InsightHero`                                                  | `Paragraph`                                                                                                                                                        |
| `Lightbox.tsx`              | `LightboxProps`, `Lightbox`                                                                                                                      | `DeviceFrame`, `type Device`; doc links `ScrubbingPlayer`, and `Video` (from `Figure`) in its `@privateRemarks`                                                    |
| `Paragraph.tsx`             | `ParagraphProps`, `Paragraph`                                                                                                                    | —                                                                                                                                                                  |
| `ProgressSteps.tsx`         | `ProgressStepsProps`, `ProgressSteps`                                                                                                            | `ProgressTrack`                                                                                                                                                    |
| `ProgressTrack.tsx`         | `ProgressTrackProps`, `ProgressTrack`                                                                                                            | —                                                                                                                                                                  |
| `ProgressTracks.tsx`        | `ProgressTracksProps`, `ProgressTracks`                                                                                                          | `ProgressTrack`                                                                                                                                                    |
| `ScrubbingPlayer.tsx`       | `ScrubbingPlayerProps`, `ScrubbingPlayer`                                                                                                        | `ControlButton`, `Lightbox`, `ProgressTrack`, `useConditionalPlayback`, `useEveryAnimationFrame`, `getProgressFraction`/`showProgress`, `type Video` from `Figure` |
| `Section.tsx`               | `SectionProps`, `Section`                                                                                                                        | `type SectionHeading` from `TableOfContents`; doc link `Subsection`                                                                                                |
| `Subsection.tsx`            | `SubsectionProps`, `Subsection`                                                                                                                  | `Logo`, `type Heading` from `TableOfContents`; doc link `Section`                                                                                                  |
| `TableOfContents.tsx`       | `Heading`, `SectionHeading`, `getIDs()`, `renderItem()`, `TableOfContentsProps`, `TableOfContents`                                               | `useCurrentSectionID`; doc links `Section`, `Subsection`                                                                                                           |

### `src/components/Figure/`

| File                   | Contents (in order)                                                                                        | Notable imports                                                                                                                                                                                                          |
| ---------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `types.ts`             | `Picture`, `Video`                                                                                         | `type { default as DeviceFrame, Device }` from `DeviceFrame`                                                                                                                                                             |
| `Figure.tsx`           | `Width` … `GroupItem` (as in `figures.tsx`), `FigureFrame`, `GroupBody`, `FigureProps`, `Visual`, `Figure` | `Caption`, `Eyebrow`, every body from `./…Body`, `./types`; doc links `DeviceFrame`, `Device`                                                                                                                            |
| `CalloutBody.tsx`      | `Callout`, `CalloutBodyProps`, `CalloutBody`                                                               | `Card` (`type Tone`), `Eyebrow`, `Paragraph`                                                                                                                                                                             |
| `CardsBody.tsx`        | `CardItem`, `COLUMNS_CLASS_NAMES`, `CardsBodyProps`, `CardsBody`                                           | `Card` (`type Tone`); doc link `Figure` (`./Figure`)                                                                                                                                                                     |
| `CarouselBody.tsx`     | `CarouselVideos`, `StatusBar`, `CarouselControls`, `CarouselBodyProps`, `CarouselBody`                     | `Caption`, `ControlButton`, `DeviceFrame` (+ `PORTRAIT_FRAME_WIDTH_CLASS_NAMES`), `FloatingButton`, `Lightbox`, `ProgressSteps`, `ProgressTracks`, `ScrubbingPlayer`, `useCarousel`; doc links `Figure`, `ProgressTrack` |
| `PictureBody.tsx`      | `ScaledImage`, `PictureBodyProps`, `PictureBody`                                                           | `DeviceFrame`'s `PHONE_SCREEN_WIDTH` and `PORTRAIT_FRAME_WIDTH_CLASS_NAMES`, `FloatingButton`, `Lightbox`                                                                                                                |
| `SplitPictureBody.tsx` | `SplitPictureBodyProps`, `SplitPictureBody`                                                                | `Eyebrow`                                                                                                                                                                                                                |
| `TestimonialsBody.tsx` | `Quote`, `QuoteCard`, `TestimonialsBodyProps`, `TestimonialsBody`                                          | `Card` (`type Tone`), `ExternalLink`; doc link `ClientLogo`                                                                                                                                                              |
| `VideoBody.tsx`        | `VideoBodyProps`, `VideoBody`                                                                              | `DeviceFrame` (+ `PORTRAIT_FRAME_WIDTH_CLASS_NAMES`), `FloatingButton`, `ScrubbingPlayer`, `useConditionalPlayback`, `useEveryAnimationFrame`, `usePlaybackState`, `getProgressFraction`/`showProgress`                  |

`Figure/index.ts`:

```ts
import Figure from "./Figure";
export default Figure;
export type { FigureProps, Visual } from "./Figure";
export type { Callout } from "./CalloutBody";
export type { CardItem } from "./CardsBody";
export type { Quote } from "./TestimonialsBody";
export type { Picture, Video } from "./types";
```

### `src/components/FeatureGroupShowcase/`

| File                       | Contents (in order)                                                 | Notable imports                                                                           |
| -------------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `FeatureShowcase.tsx`      | `Feature`, `FeatureShowcaseProps`, `FeatureShowcase`                | `Eyebrow`, `Figure` (`type Visual`), `Paragraph`; doc link `Subsection`                   |
| `FeatureGroupShowcase.tsx` | `FeatureGroup`, `FeatureGroupShowcaseProps`, `FeatureGroupShowcase` | `./FeatureShowcase` (`type Feature`), `Subsection`, `type Heading` from `TableOfContents` |

`FeatureGroupShowcase/index.ts`:

```ts
import FeatureGroupShowcase from "./FeatureGroupShowcase";
export default FeatureGroupShowcase;
export type {
  FeatureGroup,
  FeatureGroupShowcaseProps,
} from "./FeatureGroupShowcase";
```

## Changes beyond the move

### `FloatingButton` merge

`FloatingPlaybackButton` and `FloatingExpandButton` become one component with a `kind` union, following `ExternalLink`'s pattern: a `KIND_CLASS_NAMES` record for each kind's corner, and props specific to each kind. The `"playback"` kind stays an `aria-hidden` `<span>`, because it sits inside `DeviceFrame`'s play/pause `<button>`, and the `"expand"` kind stays a `<button>`. The class lists passed to `twMerge()` keep today's order, so the rendered classes are identical.

```tsx
import { Maximize2, Pause, Play } from "lucide-react";
import { twMerge } from "@/lib/twMerge";

/**
 * The classes that place each kind of {@link FloatingButton}
 * in its corner of a media player (or picture).
 */
const KIND_CLASS_NAMES: Record<FloatingButtonProps["kind"], string> = {
  playback: "right-3 bottom-3",
  expand: "top-3 right-3 cursor-pointer",
};

export type FloatingButtonProps =
  | {
      /**
       * The role of this {@link FloatingButton}:
       * - `"playback"`: sits in the bottom-right corner and shows a
       *                 "play" icon while `paused` and a "pause" icon
       *                 otherwise; hidden from ATs, since it sits inside
       *                 its player's own play/pause button
       * - `"expand"`: sits in the top-right corner, shows a
       *               "maximize" icon, and invokes `onClick`
       */
      kind: "playback";

      /**
       * `true` if the media player that contains this
       * {@link FloatingButton} is paused, `false` otherwise.
       */
      paused: boolean;

      label?: never; // inherits doc comment from other branch
      visible?: never; // inherits doc comment from other branch
      onClick?: never; // inherits doc comment from other branch
    }
  | {
      kind: "expand"; // inherits doc comment from other branch
      paused?: never; // inherits doc comment from other branch

      /**
       * A short description of what this {@link FloatingButton}
       * does. Only exposed to ATs.
       */
      label: string;

      /**
       * `true` if this {@link FloatingButton} should always be visible,
       * `false` if it should be hidden unless its parent `group/player`
       * is hovered or has focus (e.g., while a video is playing).
       */
      visible: boolean;

      /**
       * The callback to be invoked whenever the user
       * clicks (or taps) on this {@link FloatingButton}.
       */
      onClick: () => void;
    };

/**
 * Renders a round button in the corner of a media player (or picture) that
 * its `kind` determines. Unless its player is `paused` (for `"playback"`) or
 * it's `visible` (for `"expand"`), the button is hidden unless its parent
 * `group/player` is hovered or has focus.
 *
 * Note: A `"playback"` button is hidden from ATs, so its parent is
 * responsible for supplying an `aria-label` if one is necessary.
 */
const FloatingButton = ({
  kind,
  paused,
  label,
  visible,
  onClick,
}: FloatingButtonProps) => {
  const isHidden = kind === "playback" ? !paused : !visible;
  const className = twMerge(
    "absolute grid size-10 place-items-center rounded-full bg-neutral/85 text-neutral-content shadow-md transition-opacity duration-200 motion-reduce:transition-none",
    KIND_CLASS_NAMES[kind],
    isHidden &&
      "opacity-0 group-hover/player:opacity-100 group-has-focus-visible/player:opacity-100",
  );

  if (kind === "playback") {
    const Icon = paused ? Play : Pause;
    return (
      <span aria-hidden className={className}>
        <Icon className="size-4 fill-current" />
      </span>
    );
  }

  return (
    <button
      type="button"
      aria-label={label}
      className={className}
      onClick={onClick}
    >
      <Maximize2 aria-hidden className="size-4" />
    </button>
  );
};

export default FloatingButton;
```

Call sites:

```tsx
// DeviceFrame.tsx
<FloatingButton kind="playback" paused={paused} />

// PictureBody.tsx, VideoBody.tsx, and CarouselBody.tsx (3 instances)
<FloatingButton kind="expand" label={…} visible={…} onClick={…} />
```

Docs that name the old components are updated to `{@link FloatingButton}` and its kind:

- `DeviceFrameProps.overlay`: "e.g., an `"expand"` {@link FloatingButton}".
- `DeviceFrame`: "a `"playback"` {@link FloatingButton} sits in the bottom-right corner of said button".
- `ScaledImage`: "(e.g., an `"expand"` {@link FloatingButton})".
- `PictureBody` and `CarouselBody`: "an `"expand"` {@link FloatingButton} in the top-right corner …".

### `GroupBody` becomes private

`FigureFrame` and `GroupBody` render each other. Keeping both private in `Figure/Figure.tsx` avoids an import cycle and leaves `Figure` as the file's only exported component. `GroupBodyProps` is dissolved:

- The docs for the members that authors write (`visuals` and `align`) move into `FigureProps`' `"group"` branch, the only place that uses them. It no longer derives from `GroupBodyProps`.
- `GroupBody` takes an inline type without member docs, as file-private components do, deriving `visuals` and `align` from that branch.
- `FigureFrame`'s `group.align` is derived from the same branch, in place of `NonNullable<GroupBodyProps["align"]>`.

```tsx
const FigureFrame = ({
  visual,
  group,
}: {
  visual: Visual;
  group?: {
    width: Width;
    captionStyle: CaptionStyle;
    align: NonNullable<Extract<FigureProps, { kind: "group" }>["align"]>;
    numColumns: number;
  };
}) => { … }; // unchanged

/**
 * Renders the specified `visuals` side by side in equally wide columns,
 * their bodies sharing one row and their captions the next. On narrow
 * viewports, they're stacked instead.
 */
const GroupBody = ({
  visuals,
  align = "center",
  width,
  captionStyle,
}: Pick<Extract<FigureProps, { kind: "group" }>, "visuals" | "align"> & {
  width: Width;
  captionStyle: CaptionStyle;
}) => ( … ); // unchanged

export type FigureProps = { … } & (
  | …
  | Sized<{
      // Takes no caption, since its items have their own
      kind: "group";

      /**
       * The {@link Visual}s to be laid out side by side in this
       * {@link Figure}, in order from left to right.
       */
      visuals: GroupItem[];

      /**
       * The vertical alignment of the bodies of the `visuals` within the
       * row that they share: `"center"` (by default) or `"start"`.
       */
      align?: "center" | "start";
    }>
  | …
);
```

`GroupBody`'s doc comment stays as it is. The doc comments that link `{@link GroupBody}` (`GROUP_COLUMNS_MIN_VIEWPORT_WIDTH` and `getSizes()`) still resolve, since it stays in the same file.

### Doc generalization

These doc comments belong to components and types that `/blog` and `/about` plausibly reuse, and today they tie them to case studies. The proposed wording drops the tie. Everything else moves verbatim.

| Declaration (new file)                   | Today                                                                                         | Proposed                                                                             |
| ---------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `Heading` (`TableOfContents.tsx`)        | A heading that labels a {@link Section} or {@link Subsection} of a case study.                | A heading that labels a {@link Section} or {@link Subsection} of a page.             |
| `SectionHeading` (`TableOfContents.tsx`) | A {@link Heading} that labels a top-level {@link Section} of a case study.                    | A {@link Heading} that labels a top-level {@link Section} of a page.                 |
| `TableOfContentsProps.closingHeading`    | The {@link Heading} of a closing part of the case study that isn't one of the `headings` …    | The {@link Heading} of a closing part of the page that isn't one of the `headings` … |
| `Section` (`Section.tsx`)                | Renders a top-level section of a case study, labeled by …                                     | Renders a top-level section of a page, labeled by …                                  |
| `Visual` (`Figure/Figure.tsx`)           | A visual in a case study, described as data: the props of the {@link Figure} that renders it. | A visual, described as data: the props of the {@link Figure} that renders it.        |
| `Video` (`Figure/types.ts`)              | A screen recording of a product presented in a case study. Generic in its …                   | A screen recording of a product. Generic in its …                                    |
| `Callout` (`Figure/CalloutBody.tsx`)     | A short note that is set apart from the body copy of a case study.                            | A short note that is set apart from the body copy of a page.                         |
| `Quote` (`Figure/TestimonialsBody.tsx`)  | Something said about a project presented in a case study (e.g., praise).                      | A statement made about a project or a person (e.g., praise).                         |

Rewrap each edited comment per `AGENTS.md` (80 columns, balanced breaks).

These keep their case-study wording, because they're specific to case studies: `TeamMember`, `Client`, `FeaturedActivity`, `AdditionalActivity`, `Insight`, `Feature`, `FeatureGroup`, `ArtifactKind`, `Artifact`, `CaseStudySummary` (and its props, which speak in the first person), `ArtifactStrip` (whose note says it closes out "the last {@link Section} of a case study"), `ActivityAccordionItem`, `AdditionalActivities`, `InsightHero`, `FeatureShowcase`, and `FeatureGroupShowcase`.

## Callers

Only import statements change in these files.

**Both `page.tsx` files** swap their `@/app/work/…` imports for defaults:

```ts
import ActivityAccordionItem from "@/components/ActivityAccordionItem";
import AdditionalActivities from "@/components/AdditionalActivities";
import ArtifactStrip from "@/components/ArtifactStrip";
import CaseStudySummary from "@/components/CaseStudySummary";
import Eyebrow from "@/components/Eyebrow";
import ExternalLink from "@/components/ExternalLink"; // VG only, as today
import FeatureGroupShowcase from "@/components/FeatureGroupShowcase";
import Figure from "@/components/Figure";
import InsightHero from "@/components/InsightHero";
import Paragraph from "@/components/Paragraph";
import Section from "@/components/Section";
import TableOfContents from "@/components/TableOfContents";
```

**`vibrant-grants/content.tsx`:**

```ts
import type { FeaturedActivity } from "@/components/ActivityAccordionItem";
import type { AdditionalActivity } from "@/components/AdditionalActivities";
import { ArtifactKind, type Artifact } from "@/components/ArtifactStrip";
import type { Client, TeamMember } from "@/components/CaseStudySummary";
import ClientLogo from "@/components/ClientLogo";
import ExternalLink from "@/components/ExternalLink";
import type { FeatureGroup } from "@/components/FeatureGroupShowcase";
import type {
  Callout,
  CardItem,
  Picture,
  Quote,
  Video,
} from "@/components/Figure";
import type { Insight } from "@/components/InsightHero";
import type { Heading, SectionHeading } from "@/components/TableOfContents";
```

**`rendezvous-and-meet-cute/content.tsx`:** the same, minus `TeamMember` and the `ClientLogo` import.

**`rendezvous-and-meet-cute/illustrations.tsx`:** `import Card from "@/components/Card";` and `import Eyebrow from "@/components/Eyebrow";`.

**`vibrant-grants/illustrations.tsx`:** `import Card from "@/components/Card";`.

Let `pnpm exec eslint --fix` settle the final import order.

## Docs

### `AGENTS.md`

- **Project layout:** delete the bullet "Components, types, and helper modules shared by sibling routes live in their parent route folder (…)", which is the only bullet that names `src/app/work/`'s modules.
- **Project layout:** in the bullet on `src/hooks/` and `src/lib/`, add: "`src/utils/` holds shared helper modules, named with lowercase nouns for their concern (`playback.ts`)." `src/lib/`'s definition is unchanged.
- **Colocation:** in "Move it to `src/components/`, `src/hooks/`, or `globals.css` only once something else needs it", add `src/utils/`.
- Leave every other example alone. None of them name the twelve modules.

### v4 visuals docs

Add the same note at the top of `docs/visuals-architecture/v4/specification.md` and `docs/visuals-architecture/v4/diagram-brief.md`, below the title:

> **Note:** On 2026-12-12, a refactoring overhaul moved everything that this document places in `src/app/work/` to `src/components/`, `src/hooks/`, and `src/utils/`, and merged `FloatingPlaybackButton` and `FloatingExpandButton` into `FloatingButton`. This document still names the old files.

The date is when this plan was written; change it to the implementation date if that's later. v1–v3 and `visuals-architecture-learnings.md` are historical records and stay untouched.

## Procedure and verification

The work happens in one pass, in dependency order, so that the project builds again at the end.

1. **Baseline.** Before editing anything, run `pnpm build` and `next start` on a spare port. Take full-page headless-Chrome screenshots of `/work/vibrant-grants` and `/work/rendezvous-and-meet-cute` at 375, 768, and 1280px with `prefers-reduced-motion: reduce`, and save them in the session scratchpad. Stop the server by its PID (from `ss -ltnp`), never with `pkill -f`.
2. **Move**, in this order: `src/utils/playback.ts` and the four hooks; then the leaf components (`Paragraph`, `Eyebrow`, `Caption`, `ControlButton`, `FloatingButton`, `ProgressTrack`, `ProgressTracks`, `ProgressSteps`, `Card`); then `DeviceFrame`, `Lightbox`, and `ScrubbingPlayer`; then `Figure/`; then the page-level components (`Section`, `Subsection`, `TableOfContents`, `CaseStudySummary`, `ClientLogo`, `ActivityAccordionItem`, `AdditionalActivities`, `ArtifactStrip`, `InsightHero`, and `FeatureGroupShowcase/`). Apply the `FloatingButton` merge, the `GroupBody` change, and the doc generalization as each file is written.
3. **Callers.** Rewrite the imports in both routes' `page.tsx`, `content.tsx`, and `illustrations.tsx`.
4. **Delete** the twelve modules, so that `src/app/work/` holds only `rendezvous-and-meet-cute/` and `vibrant-grants/`.
5. **Docs.** Edit `AGENTS.md`, and add the v4 notes.
6. **Static checks.** Run `pnpm exec prettier --write` and `pnpm exec eslint --fix` on every touched file, then `pnpm lint` (no warnings), `pnpm exec tsc --noEmit`, and `pnpm build`.
7. **Leftover checks.** These must all come back empty: `grep -rn "@/app/work" src`, `grep -rn "FloatingPlaybackButton\|FloatingExpandButton\|FLOATING_BUTTON_CLASS_NAMES\|GroupBodyProps" src`, and `grep -rni "case study" src/components/{TableOfContents,Section}.tsx src/components/Figure/{Figure.tsx,types.ts,CalloutBody.tsx,TestimonialsBody.tsx}`.
8. **Visual check.** Repeat step 1's screenshots on the new build and compare them with the baseline. Expect pixel-identical results. Sub-pixel page offsets can make crops differ when the geometry matches, so compare element boxes before calling something a regression.
9. **Behavior check** on the new build:
   - A `"playback"` button is hidden while its video plays and appears on hover, on focus, and while paused.
   - An `"expand"` button behaves likewise on window videos, and it's always visible on pictures and picture carousels.
   - Pictures and picture carousels open their `Lightbox`. Window videos open the `ScrubbingPlayer`, which resumes at the right time and can be scrubbed.
   - Carousels advance and can be selected through their tracks and steps.
   - The `TableOfContents` highlights the section being read.
   - The client note's `InfoDialog` opens.
10. **Report.** Pause for review without committing. Link the before and after screenshots only if anything differs.

## Follow-ups for you

- `TODO.md` (which is gitignored) has the item "Manual code + comments review for everything in `src/app/work`". Its files now live in `src/components/`, `src/hooks/`, and `src/utils/`.
- Out of scope here, but worth noting: `useCarousel()` repeats `useConditionalPlayback()`'s play-and-pause effect, keyed on an index instead of a ref.
