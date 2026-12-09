# Visuals in case studies (`src/app/work`)

This is a list of every way the case studies under `src/app/work/` currently render visuals. It records the status quo before the architecture overhaul. It's a snapshot taken at commit `ab72012`, and every `file:line` refers to that commit. Paths are relative to `src/app/work/` unless they start with `src/`.

## Scope

A **visual** is any piece of content that (1) is not a headline/heading, subheadline/subheading, or `<Paragraph>` and (2) would reasonably be expected to appear alongside one of those. In other words, a visual fills a **slot** inside a **section**, which consists of a heading plus one or more slots. A visual is in scope whether or not it has a caption or a `<figure>`.

Out of scope:

- **UI images:** `ClientLogo` (including inside a `Testimonial`'s attribution) and the team portraits in `CaseStudySummary`.
- **Headings and copy:** `Section` and `Subsection` headings, `Paragraph`, `InsightHero` (a headline plus a `Paragraph`), and the copy in a `FeatureShowcase` (eyebrow, headline, and description).
- **Sections themselves:** `Section`, `Subsection`, `ActivityAccordionItem` and its counterpart `AdditionalActivities`, and the `<article>`s in `FeatureShowcase` and around each `InsightHero`. These _host_ visuals.
- **Headers:** a `<header>` is explicitly _not_ a section, so `CaseStudySummary` isn't a slot. The carousels in the headers are still in scope as visuals in their own right.
- **Navigation:** `TableOfContents`.

## Inventory

Roles:

- **Renderer:** something a page or `content.tsx` places.
- **Dispatch:** a `FeatureMedia` kind that `renderMedia()` (`sections.tsx:575`) turns into a renderer.
- **Inline:** JSX written in place rather than as a component.
- **Block:** a building block that only other renderers use.
- **Modal:** a `<dialog>` that a renderer opens.
- **Wrapper:** a container that adds a figure or caption around other visuals.

Leading `−` marks a file-private item.

### A. Raster images

| #   | Approach                            | Role                      | Where                                      | Input                                                       | Caption                                                    | Expand                                                    | Used for                                                                                                                                 |
| --- | ----------------------------------- | ------------------------- | ------------------------------------------ | ----------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `Figure`                            | Renderer                  | `figures.tsx:142`                          | `Picture`                                                   | `Picture.caption` → `Caption`                              | Opt-in `expandable` prop; shows `Picture.expanded` if set | 7 direct instances plus every instance of #3                                                                                             |
| 2   | `ExpandedFigure`                    | Modal                     | `figures.tsx:44`                           | `Omit<Picture, "caption" \| "expanded">`, `label`, `padded` | none                                                       | —                                                         | Opened only by #1 and #24                                                                                                                |
| 3   | `FeatureMedia` `"picture"`          | Dispatch                  | `sections.tsx:601`                         | `Picture` + `device?: "phone"`                              | via `Figure`                                               | never (`renderMedia()` doesn't pass `expandable`)         | With `device`: `Figure` in `PhoneScreenCrop` (4 notification crops). Without: `Figure` capped at `max-w-xs` (1, the ingestion mechanism) |
| 4   | `FeatureMedia` `"labeled-pictures"` | Dispatch + inline         | `sections.tsx:613`                         | `(Picture & { caption: string })[]` + `device?: "phone"`    | Its own uppercase label in a `<figcaption>`, not `Caption` | never                                                     | Swap-active and swap-ended-early notifications. Raw `<Image>`s in a subgrid; doesn't use `Figure`                                        |
| 5   | `− PhoneScreenCrop`                 | Block                     | `sections.tsx:528`                         | `width` + `children`                                        | —                                                          | —                                                         | Scales screen crops to match a phone `DeviceFrame`. Only #3 and #4 use it                                                                |
| 6   | `SplitPicture`                      | Renderer                  | `vibrant-grants/illustrations.tsx:112`     | two `Picture`s, both captioned or neither                   | Uppercase labels, reimplemented (same look as #4)          | never                                                     | Community-oriented vs. data-driven (both SVGs)                                                                                           |
| 7   | `PageFan`                           | Renderer                  | `vibrant-grants/illustrations.tsx:162`     | `pages: string[]`, `label`; size hard-coded at 612×792      | none; page wraps it in #33                                 | never                                                     | Grant opportunity pages, exposed as `role="img"`                                                                                         |
| 8   | Inline swap between two layouts     | Inline (in `content.tsx`) | `rendezvous-and-meet-cute/content.tsx:483` | two `Picture`s spread into `<Image>`s by hand               | none                                                       | never                                                     | Swap-status state diagram: horizontal ↔ vertical at a 41.375rem container width. Reached via #32                                         |

### B. Code-drawn illustrations

These are route-specific and live in `illustrations.tsx`. Each one holds its authored content and its AT description in its own file.

| #   | Approach                                | Where                                            | Props                           | AT exposure                                                   | Caption / `<figure>`                                              | Used for                                                                                        |
| --- | --------------------------------------- | ------------------------------------------------ | ------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 9   | `StakeholderDiagram`                    | `vibrant-grants/illustrations.tsx:54`            | `className` (caller sets width) | `role="img"` + hard-coded `aria-label`                        | neither                                                           | Concentric stakeholder rings (`STAKEHOLDERS`)                                                   |
| 10  | `ReceiptComparison` (+ `− ReceiptCard`) | `vibrant-grants/illustrations.tsx:260`           | none                            | real text (`<dl>`s)                                           | neither                                                           | Two metaphorical receipts (`RECEIPTS`)                                                          |
| 11  | `NearbyIllustration`                    | `rendezvous-and-meet-cute/illustrations.tsx:59`  | none                            | `role="img"` + hard-coded `aria-label`                        | neither                                                           | Abstract 0.5 km map                                                                             |
| 12  | `RetentionChart`                        | `rendezvous-and-meet-cute/illustrations.tsx:152` | none                            | plot is `aria-hidden`; a `sr-only` `<table>` carries the data | page wraps it in #33                                              | Line chart (`RETENTION_SERIES`), in a card                                                      |
| 13  | `ConnectionStaircase`                   | `rendezvous-and-meet-cute/illustrations.tsx:334` | none                            | `role="img"` + hard-coded `aria-label`                        | page wraps it in #33                                              | Chat top bar over a staircase (`CONNECTION_STEPS`)                                              |
| 14  | `FirstDateTimelines`                    | `rendezvous-and-meet-cute/illustrations.tsx:415` | none                            | two `<ol aria-label>`s (daisyUI `timeline`)                   | neither; each timeline has its own uppercase label, reimplemented | `FIRST_DATE_TIMELINES`                                                                          |
| 15  | `CapabilityTable`                       | `rendezvous-and-meet-cute/illustrations.tsx:499` | none                            | a real daisyUI `table`                                        | neither                                                           | Free vs. paid capabilities (`CAPABILITIES`). Imported by `content.tsx` and reached only via #32 |

### C. Visuals composed inside `page.tsx`

| #   | Approach                | Where                                                                  | Data                                                                 | Caption / `<figure>`                                                | Notes                                                                                |
| --- | ----------------------- | ---------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 16  | Hesitation chat bubbles | `rendezvous-and-meet-cute/page.tsx:130`                                | `HESITATIONS` (3)                                                    | #33 with `HESITATIONS_CAPTION` (`gap-8`)                            | daisyUI `chat` bubbles with `badge` headers                                          |
| 17  | Design principles cards | `rendezvous-and-meet-cute/page.tsx:150`                                | `DESIGN_PRINCIPLES` (4)                                              | #33 with `DESIGN_PRINCIPLES_CAPTION`, an attributed quote (`gap-6`) | 2-column card grid, `bg-base-100`, `<h4>` names                                      |
| 18  | NSR services cards      | `vibrant-grants/page.tsx:115`                                          | `SERVICES` (3, with icons)                                           | neither                                                             | 3-column card grid, `bg-base-200`, `<h3>` names. Very similar in meaning to #17      |
| 19  | Award card              | `vibrant-grants/page.tsx:314`                                          | text written in the page                                             | neither                                                             | Card with an `Award` icon and a `Paragraph`; effectively an ad hoc `Callout` variant |
| 20  | Testimonial grids       | `vibrant-grants/page.tsx:274`, `rendezvous-and-meet-cute/page.tsx:259` | `ACCEPTANCE_TESTING_TESTIMONIALS` (4), `INSTRUCTOR_TESTIMONIALS` (4) | —                                                                   | The same `columns-1 sm:columns-2` `<ul>` of #22, written twice                       |

### D. Text-based atoms

| #   | Approach      | Where           | Props                                                                              | Structure                                          | Used for                                                                                 |
| --- | ------------- | --------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 21  | `Callout`     | `atoms.tsx:70`  | `heading`, `icon?`, `children`                                                     | card with `Eyebrow` + bold `<p>`                   | `GUIDING_QUESTION` (R&MC Opportunity)                                                    |
| 22  | `Testimonial` | `atoms.tsx:124` | `quote`, `featured?` (default `false`), `children?` (attribution → `<figcaption>`) | `<figure>` card with a quote icon + `<blockquote>` | 2 featured (VG: attribution includes `ClientLogo`; R&MC: name and title only) + 8 in #20 |

### E. Timed image carousels

| #   | Approach          | Where               | Input                                               | Frame                                    | Caption                                    | Timing | Expand                                                         |
| --- | ----------------- | ------------------- | --------------------------------------------------- | ---------------------------------------- | ------------------------------------------ | ------ | -------------------------------------------------------------- |
| 23  | `PhotoCarousel`   | `carousels.tsx:417` | `LinkCaptionedPicture[]`                            | `aspect-4/3`, `object-cover`             | One per photo; the whole caption links out | 5 s    | never                                                          |
| 24  | `DiagramCarousel` | `carousels.tsx:511` | `Omit<Picture, "caption">[]` + one shared `caption` | `aspect-video`, `object-contain`, padded | One for the whole carousel                 | 10 s   | Opt-in `expandable` → #2 (padded), which suspends the carousel |

Both use `− CarouselControls` (previous / tracks / next / pause) and `useTimedCarousel()`. Both render a `<figure>`.

### F. Single videos

| #   | Approach                 | Role     | Where              | Notes                                                                                                                                                                                                |
| --- | ------------------------ | -------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 25  | `LoopingVideo`           | Renderer | `videos.tsx:401`   | `src`, `label`, `device` (default `"window"`), `className`. Always shows a progress track. Expandable only if `device === "window"`. No visible caption; via #28 its `label` is the feature headline |
| 26  | `DeviceFrame`            | Block    | `videos.tsx:122`   | Exported shell for window, phone, or watch. The screen is a play/pause `<button>`. Takes `overlay` and `tracked`                                                                                     |
| 27  | `ExpandedVideo`          | Modal    | `videos.tsx:212`   | Window only: 1920×1200 and the 1.6 ratio are hard-coded. Has a scrubber. Opened by #25 and #29                                                                                                       |
| 28  | `FeatureMedia` `"video"` | Dispatch | `sections.tsx:577` | → `LoopingVideo`, adding `w-full` + the portrait width class for phone or watch                                                                                                                      |

### G. Video carousels

| #   | Approach                          | Role     | Where               | Notes                                                                                                                                                                                                                               |
| --- | --------------------------------- | -------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 29  | `VideoCarousel`                   | Renderer | `carousels.tsx:125` | `Demo[]`, window only. Builds its own `mockup-window` rather than using `DeviceFrame`. `− StatusBar` holds the caption and tracks inside the frame. An invisible copy reserves height for the longest caption. Always expandable    |
| 30  | `DeviceVideoCarousel`             | Renderer | `carousels.tsx:256` | `Demo[]` + `device: "phone" \| "watch"`. Uses an untracked `DeviceFrame`. Changes layout with container width: `ProgressSteps` beside the frame when wide, `ProgressTracks` + current caption beneath when narrow. Never expandable |
| 31  | `FeatureMedia` `"video-carousel"` | Dispatch | `sections.tsx:593`  | → `DeviceVideoCarousel`, so portrait only; a window carousel can't be expressed this way                                                                                                                                            |

Both carousels use `− CarouselVideos` (stacked videos that crossfade; only the current and next videos preload) and `useVideoCarousel()`.

### H. Generic wrappers

| #   | Approach                                         | Role     | Where                 | Notes                                                                                                                                              |
| --- | ------------------------------------------------ | -------- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 32  | `FeatureMedia` `"illustration"`                  | Dispatch | `sections.tsx:652`    | Any `ReactNode`, rendered as is. Carries #8 and #15                                                                                                |
| 33  | `<figure>` + `Caption` written by hand in a page | Wrapper  | both `page.tsx` files | Wraps #7 (`gap-4`), #12 (`gap-4`), #13 (`gap-6`), #16 (`gap-8`), and #17 (`gap-6`). Caption text comes from `*_CAPTION` constants in `content.tsx` |

## How visuals reach a page

1. **Direct JSX in `page.tsx`.** Pages place #1, #6, #7, #9–#14, #16–#24, #29, #30, and #33. Each call site sets its own `sizes`, width `className`, and wrappers. `HALF_WIDTH_SIZES` in `vibrant-grants/page.tsx` is the only shared `sizes` constant.
2. **`FeatureMedia` data.** `FEATURE_GROUPS` in `content.tsx` flows through `FeatureGroupShowcase` → `FeatureShowcase` → `renderMedia()`, which covers #3, #4, #28, #31, and #32. `FeatureShowcase` picks one of three layouts:
   - **Paired** (`FeatureGroup.paired`): it becomes a subgrid. The copy takes one row and each media item takes its own row, lining up with its partner.
   - **No portrait media:** media stack beneath the copy.
   - **Some portrait media:** two columns, with copy and non-portrait media on one side and portrait media on the other; `reversed` swaps the sides on alternate features. `isPortrait()` only considers the video kinds. A phone `"picture"` therefore lands in the copy column, as in "Close the Distance" and "Upsell in Context".

Visuals are hosted by `<header>`, `Section` bodies, `ActivityAccordionItem` bodies, the `<article>` around each `InsightHero`, and `FeatureShowcase`.

## Instances

In page order. "FM" marks a `FeatureMedia` item.

### `/work/vibrant-grants`

| Location                                      | Visual                      | Data                                                      | Caption                       | Notes                                                                 |
| --------------------------------------------- | --------------------------- | --------------------------------------------------------- | ----------------------------- | --------------------------------------------------------------------- |
| Header                                        | #29 `VideoCarousel`         | `DEMOS` (6)                                               | per-demo, in status bar       | expandable                                                            |
| The Client                                    | #1 `Figure`                 | `PICTURES.nsrTeam`                                        | none                          | default `sizes`                                                       |
| The Client                                    | #18 services cards          | `SERVICES` (3)                                            | none                          |                                                                       |
| The Opportunity                               | #1 `Figure`                 | `PICTURES.dataFlowModel`                                  | yes                           | `max-w-md`, custom `sizes`                                            |
| Our Strategy                                  | #9 `StakeholderDiagram`     | in-file                                                   | none                          | caller sets `max-w-80`                                                |
| Strategy › System Mapping                     | #1 `Figure` ×2              | `systemMappingFigurines`, `systemMappingInProgress`       | yes                           | 2-column grid, `HALF_WIDTH_SIZES`                                     |
| Strategy › Field Work and SSIs                | #23 `PhotoCarousel`         | `CLIENT_NON_PROFIT_PHOTOS` (5)                            | per photo, linked             | `max-w-xl`                                                            |
| Strategy › Card Sorting and Usability Testing | #1 `Figure` ×2, expandable  | `dendrogram` (has `expanded`), `usabilityTesting`         | yes                           | subgrid `row-span-2` so captions align; `imageClassName="self-start"` |
| Insights › Community-oriented                 | #6 `SplitPicture`           | `communityOriented` + `dataDriven`                        | uppercase labels              |                                                                       |
| Insights › Grant finding                      | #33 + #7 `PageFan`          | `GRANT_OPPORTUNITY_PAGES` (16), `GRANT_OPPORTUNITY_LABEL` | `GRANT_OPPORTUNITY_CAPTION`   |                                                                       |
| Insights › Risk aversion                      | #10 `ReceiptComparison`     | in-file                                                   | none                          |                                                                       |
| Solution › Find Relevant Grants               | FM #3 `"picture"`           | `ingestionMechanism`                                      | none                          | non-device branch                                                     |
|                                               | FM #28 `"video"` (window)   | `search.webm`                                             | none                          |                                                                       |
| Solution › Weave Data into Applications       | FM #28 `"video"` ×3         | `sources`, `analysis`, `no-writing`                       | none                          |                                                                       |
| Solution › Prove Impact in Reports            | FM #28 `"video"`            | `conversation`                                            | none                          |                                                                       |
| Our Impact                                    | #20 testimonial grid        | `ACCEPTANCE_TESTING_TESTIMONIALS` (4)                     | —                             |                                                                       |
| Our Impact                                    | #22 `Testimonial`, featured | `EXECUTIVE_DIRECTOR_TESTIMONIAL`                          | attribution with `ClientLogo` |                                                                       |
| Our Impact                                    | #19 Award card              | page text                                                 | —                             |                                                                       |

### `/work/rendezvous-and-meet-cute`

| Location                                  | Visual                                                | Data                                                                                                  | Caption                        | Notes                                 |
| ----------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------ | ------------------------------------- |
| Header                                    | #30 `DeviceVideoCarousel` (phone)                     | `DEMOS` (5)                                                                                           | steps / current caption        | not expandable                        |
| The Opportunity                           | #11 `NearbyIllustration`                              | in-file                                                                                               | none                           |                                       |
| The Opportunity                           | #21 `Callout`                                         | `GUIDING_QUESTION`                                                                                    | —                              |                                       |
| Approach › Reframe the Challenge          | #33 + #16 hesitation bubbles                          | `HESITATIONS` (3)                                                                                     | `HESITATIONS_CAPTION`          |                                       |
| Approach › Principles                     | #33 + #17 principles cards                            | `DESIGN_PRINCIPLES` (4)                                                                               | `DESIGN_PRINCIPLES_CAPTION`    |                                       |
| Approach › Outcomes                       | #24 `DiagramCarousel`, expandable                     | `USER_FLOWS` (6)                                                                                      | `USER_FLOWS_CAPTION`           |                                       |
| Approach › Design System                  | #1 `Figure`, expandable                               | `componentsLockup`                                                                                    | yes                            | `className="gap-6"` overrides `gap-4` |
| Insights › Mutual interest                | #33 + #12 `RetentionChart`                            | in-file                                                                                               | `RETENTION_CAPTION`            |                                       |
| Insights › Next rung                      | #33 + #13 `ConnectionStaircase`                       | in-file                                                                                               | `CONNECTION_STAIRCASE_CAPTION` |                                       |
| Insights › Chance encounters              | #14 `FirstDateTimelines`                              | in-file                                                                                               | none                           |                                       |
| Solution › Ask to Swap Locations (paired) | FM #28 `"video"` (phone) ×2                           | `sender-premium-rendezvous`, `sender-premium-meet-cute`                                               | none                           |                                       |
| Solution › Answer in a Heartbeat (paired) | (FM #3 phone `"picture"` + FM #28 phone `"video"`) ×2 | `receivedRendezvousRequest` + `receiver-rendezvous`; `receivedMeetCuteRequest` + `receiver-meet-cute` | none                           |                                       |
| Solution › Stay on Top of Every Swap      | FM #4 `"labeled-pictures"` (phone)                    | `swapActive`, `swapEndedEarly`                                                                        | labels                         |                                       |
|                                           | FM #32 `"illustration"` → #8                          | `swapStatusesHorizontal` / `Vertical`                                                                 | none                           |                                       |
| Solution › Meet Up From Your Wrist        | FM #31 `"video-carousel"` (watch)                     | `WATCH_DEMOS` (2)                                                                                     | steps / current caption        |                                       |
|                                           | FM #3 phone `"picture"` + FM #28 watch `"video"`      | `almostThereCheckWatch` + `watch-receiver-help-me-find`                                               | none                           | picture lands in the copy column      |
| Solution › Responsible Service Design     | FM #32 `"illustration"` → #15                         | in-file                                                                                               | none                           |                                       |
|                                           | FM #3 phone `"picture"` + FM #28 phone `"video"`      | `nearbyUpsell` + `sender-free`                                                                        | none                           | picture lands in the copy column      |
| Reception                                 | #22 `Testimonial`, featured                           | `FEATURED_INSTRUCTOR_TESTIMONIAL`                                                                     | attribution: name + title      |                                       |
| Reception                                 | #20 testimonial grid                                  | `INSTRUCTOR_TESTIMONIALS` (4)                                                                         | —                              |                                       |

## Shared building blocks

- **Types** (`types.ts`):
  - `Picture` (`src`, `alt`, `width`, `height`, `caption?`, `expanded?`)
  - `LinkCaptionedPicture` (`Omit<Picture, "caption">` with `caption: string` and `href`)
  - `Demo` (`src`, `caption`; the caption is both visible and the AT label)
  - `Device` (`"window" | "phone" | "watch"`)
  - `FeatureMedia` (5 `kind`s), `Feature`, `FeatureGroup`

  `FeatureMedia["video-carousel"].device` is typed as `DeviceVideoCarouselProps["device"]`, so `types.ts` and `carousels.tsx` import each other.

- **Device styling:** `WINDOW_CLASS_NAMES` and `PORTRAIT_FRAME_WIDTH_CLASS_NAMES` (`devices.ts`); `− FRAME_CLASS_NAMES` (`videos.tsx`). Screen aspect ratios: window `16/10`, phone `616/1336`, watch `1098/1598`.
- **Controls** (`controls.tsx`): `ControlButton`, `FloatingPlaybackButton`, `FloatingExpandButton`, `ProgressTrack`, `ProgressTracks`, `ProgressSteps`, `− FLOATING_BUTTON_CLASS_NAMES`. The floating buttons depend on a parent `group/player`, which `DeviceFrame` and `VideoCarousel` supply.
- **Playback** (`playback.ts`):
  - `play()`, `usePlaybackState()`, `useConditionalPlayback()`, `getProgressFraction()`, `showProgress()`, `useVideoCarousel()`, `useTimedCarousel()`
  - built on `src/hooks/` `useEveryAnimationFrame`, `useInView`, and `usePrefersReducedMotion`
  - progress reaches `ProgressTrack` through the CSS variable `--playback-progress`, not through props
- **Atoms** (`atoms.tsx`): `Caption` (a `<figcaption>`) and `Eyebrow` (used by `Callout`).
- **Private helpers in `sections.tsx`:** `PHONE_SCREEN_WIDTH` (412), `PHONE_SCREEN_CROP_SIZES`, `PhoneScreenCrop`, `isPortrait()`, `renderMedia()`.
- **Client boundary:** `figures.tsx`, `videos.tsx`, and `carousels.tsx` are `"use client"`. `atoms.tsx`, `controls.tsx`, `sections.tsx`, both `illustrations.tsx` files, and the pages are not.

## Inconsistencies to address in the redesign

1. **Captions arrive through many channels.**
   - `Picture.caption` (a `ReactNode`)
   - `LinkCaptionedPicture` (a `string` + `href`)
   - `DiagramCarousel`'s separate `caption` prop
   - uppercase labels in #4 and #6
   - hand-built #33 fed by `*_CAPTION` constants
   - `Demo.caption`, which is also the AT label
   - `Testimonial`'s `children` attribution as a `<figcaption>`
2. **The small uppercase label style is written out separately** in #4, #6, and #14, even though the `Eyebrow` atom exists.
3. **`<figure>` use is inconsistent.**
   - These render a `<figure>`: #1, #4, #6, #22, #23, #24, and the visuals wrapped in #33.
   - These don't: #9, #10, #11, #14, #15, #18, #19, #21, #25, #29, #30.
4. **Accessibility is handled five different ways:** `alt` on images; `role="img"` + an `aria-label` hard-coded in the component (#9, #11, #13); `role="img"` + an `aria-label` prop (#7); a hidden plot + a `sr-only` table (#12); and real semantics (#10, #14, #15).
5. **Whether something can expand is decided four ways:** a prop (#1, #24), the device (#25), always (#29), or never (everything else). Meanwhile, the expanded _picture_ lives in the data (`Picture.expanded`).
6. **`device` means two things.** On videos it picks the frame. On pictures (`"phone"` only) it picks the scale of a screen crop.
7. **The window shell is duplicated.** `VideoCarousel` and `ExpandedVideo` each rebuild `DeviceFrame`'s window, and `ExpandedVideo` assumes 16:10 1920×1200 recordings.
8. **Sizing is set in different places.**
   - `sizes` is written per call site, in 10 distinct strings, while #6 and #8 set none at all.
   - Width is set inside some components (#11 `max-w-72`, #13 `max-w-sm`, `ReceiptCard` `max-w-72`), by callers in others (#9, #23), and by `renderMedia()` for `FeatureMedia`.
   - Aspect ratios are hard-coded (`4/3`, `video`, `16/10`, `616/1336`, `1098/1598`, 612×792).
9. **Authored content sits in the wrong files.** Route illustrations keep their content and AT text inside `illustrations.tsx` rather than `content.tsx`. #8 is markup inside `content.tsx`. #7 alone takes its content through props.
10. **`FeatureMedia` covers only part of what pages can render.** It has no photo or diagram carousels, no window video carousel, no testimonials or callouts, and no art-direction swap. Anything else must use the `"illustration"` catch-all, and `isPortrait()` ignores the picture kinds.
11. **The card recipe is duplicated.** `card border border-base-content/10 bg-base-200` appears in #10, #12, #18, #19, #21, and #22. Variants appear in #17 (`bg-base-100`) and #15 (`rounded-box border …`).
12. **Page-level compositions are duplicated.** The testimonial grid (#20) appears in both pages. The #33 wrappers each pick their own internal gap (`gap-4`, `gap-6`, or `gap-8`).
13. **Video AT labels come from different places.** #25 via #28 uses the feature headline; the carousels use each `Demo.caption`.
14. **`types.ts` and `carousels.tsx` import each other.** `FeatureMedia["video-carousel"].device` borrows `DeviceVideoCarouselProps["device"]`.
