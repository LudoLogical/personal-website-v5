# Brief: Status-quo architecture diagram of case study visuals (v1)

## What to make

Make **one large, landscape canvas** that diagrams how a personal portfolio website (Next.js, React, Tailwind CSS, daisyUI) currently renders the **visuals** in its two case study pages. Draw it in a UML-esque style. The diagram depicts the **status quo only**. Don't propose, imply, or tidy up a better architecture, even where the current one is clearly redundant. Those problems belong in the annotation layer (Panel D).

The readers are the site's author, an experienced UX engineer, and an AI coding agent. Both will use the diagram to plan a refactor. It should read at a glance from a distance and stay exact when zoomed in.

The canvas has four parts plus two keys:

- **Panel A — Structure:** a class-style diagram of every type, component, hook, helper, and constant involved, grouped by source file, with their members and relationships.
- **Panel B — Instances:** every visual on each of the two pages, in page order, mapped to the Panel A node that renders it.
- **Panel C — `FeatureMedia` dispatch:** how one data-driven path turns content data into rendered visuals.
- **Panel D — Annotations:** numbered callouts overlaid on Panels A–C, plus a legend that explains each one.
- **Notation key:** explains every node style, edge style, and badge you use.
- **Out-of-scope box:** a small, muted list of things deliberately left out.

This brief is your only source. Draw exactly the nodes, members, and edges listed here. Don't invent, rename, merge, or omit any of them. Where this brief is silent, leave the detail out rather than guess. Every identifier in code font is a real code identifier: render it verbatim in a monospace face.

## Background

- The site has two case studies, at the routes `/work/vibrant-grants` (called **VG** below) and `/work/rendezvous-and-meet-cute` (called **R&MC**). Shared case study code lives in `src/app/work/`. Each route folder holds a `page.tsx` (the page), a `content.tsx` (authored data), and an `illustrations.tsx` (route-specific visuals).
- A **visual** is any piece of content that (1) is not a heading or a body paragraph and (2) would reasonably be expected to appear alongside one. Visuals fill **slots** inside **sections**. A section is a heading plus one or more slots. The visuals include photos and diagrams, screen recordings in device frames, image and video carousels, code-drawn illustrations and charts, card grids, callouts, and testimonials.
- Each visual has an ID (`V1`–`V33`) defined in Panel A. Put the ID on its node as a small badge, and use the same IDs in Panels B–D.

## Notation

### Nodes

Draw each node as a UML-style class box with three compartments:

1. **Header:** the name, with a stereotype above it in guillemets (`«component»`) and the `V#` badge, if any, in the top-right corner.
2. **Members:** props or fields, written `name?: Type = default`, with `?` marking optional members.
3. **Footer:** what the node renders or returns, written `→ <figure>`, `→ <dialog>`, `→ number | null`, and so on, plus any short behavioral notes given below.

Use these stereotypes:

- `«type»`
- `«component»`
- `«modal»` (a component that renders a `<dialog>`)
- `«hook»`
- `«function»`
- `«constant»`
- `«dispatch»` (a branch of the `renderMedia()` switch)
- `«inline»` (JSX written in place in a page or content file rather than as a component)

**Visibility:** exported nodes have a solid border. File-private nodes have a dashed border and a leading `−` before their names.

**Family color:** tint each node's header by the visual family it belongs to. Use a calm, clearly distinguishable palette that works on a white background, and show it in the notation key:

| Family                                                    | Members      |
| --------------------------------------------------------- | ------------ |
| Raster images                                             | V1–V8        |
| Code-drawn illustrations                                  | V9–V15       |
| Page-composed visuals                                     | V16–V20      |
| Text-based atoms                                          | V21–V22      |
| Image carousels                                           | V23–V24      |
| Videos                                                    | V25–V28      |
| Video carousels                                           | V29–V31      |
| Generic wrappers                                          | V32–V33      |
| Shared infrastructure (types, controls, hooks, constants) | neutral gray |

**Client components:** nodes in files marked `"use client"` (`figures.tsx`, `videos.tsx`, `carousels.tsx`) carry a small `client` tag in their header.

**Ghost nodes:** draw nodes for out-of-scope or external things that a node connects to (`next/image` `Image`, `ExternalLink`, `ClientLogo`, `Subsection`, and the `src/hooks/` hooks) as small, unfilled, gray boxes.

### Edges

| Edge            | Style                                                                  | Meaning                                                                                                                                 |
| --------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **renders**     | solid line, filled arrowhead                                           | The source renders the target. Label it with a condition in brackets (`[if expandable]`) and/or a multiplicity (`×n`, `×2`) where given |
| **opens**       | dashed line, filled arrowhead, labeled `opens`                         | The source mounts the target modal on demand                                                                                            |
| **calls**       | thin solid line, open arrowhead                                        | The source calls the target hook or function. Label it with notable arguments where given                                               |
| **typed by**    | dotted line, open arrowhead, from the type to the consuming member     | A prop or parameter is typed as (or derived from) the source type. Label it with the member name                                        |
| **derives**     | solid line, hollow triangular arrowhead                                | A type is derived from another (`Omit<…>`, `&`, `Exclude<…>`). Label it with the operation                                              |
| **styles with** | thin gray dotted line, no arrowhead, from the constant to its consumer | The target reads the source class-name constant                                                                                         |
| **CSS var**     | thin dashed line in a distinct color, labeled `--playback-progress`    | A value passed through a CSS custom property rather than props                                                                          |
| **dispatches**  | thick solid line, filled arrowhead                                     | Used only in Panel C                                                                                                                    |

Bundle parallel `calls` edges into shared trunks wherever that reduces crossings.

## Panel A — Structure

Draw each source file as a **package frame** labeled with its path. Arrange the frames in roughly left-to-right layers, using this order as a guide; the exact layout is up to you:

1. **Data:** `types.ts`, then the two `content.tsx` files, collapsed into one small node each (their constants are listed in Panel B, not here).
2. **Route renderers:** `vibrant-grants/illustrations.tsx` and `rendezvous-and-meet-cute/illustrations.tsx`.
3. **Shared renderers:** `figures.tsx`, `videos.tsx`, `carousels.tsx`, `atoms.tsx`, and `sections.tsx`.
4. **Controls:** `controls.tsx`.
5. **Infrastructure:** `playback.ts` and `devices.ts`, plus a ghost frame for `src/hooks/`.

### `src/app/work/types.ts`

- `«type» Picture`
  - `src: string` — a path in `public/`
  - `alt: string`
  - `width: number`
  - `height: number`
  - `caption?: ReactNode`
  - `expanded?: Omit<Picture, "caption" | "expanded">` — draw a `derives` self-edge labeled `expanded: Omit<caption, expanded>`
- `«type» LinkCaptionedPicture` — `derives` from `Picture` (`Omit<"caption">`), adding:
  - `caption: string`
  - `href: string`
- `«type» Demo`
  - `src: string`
  - `caption: string` — footer: "Also used as the video's AT label."
- `«type» Device` = `"window" | "phone" | "watch"`
- `«type» FeatureMedia` — a discriminated union on `kind`. Draw it as one box with five sub-compartments:
  - `"video"`: `src: string`, `device?: Device` (defaults to `"window"`)
  - `"video-carousel"`: `demos: Demo[]`, `device: DeviceVideoCarouselProps["device"]` (= `"phone" | "watch"`). Draw a `typed by` edge _from_ `DeviceVideoCarousel` _to_ this member, labeled `type imported from a component`. It creates a circular import between `types.ts` and `carousels.tsx`.
  - `"picture"`: `picture: Picture`, `device?: Extract<Device, "phone">`
  - `"labeled-pictures"`: `pictures: (Picture & { caption: string })[]`, `device?: Extract<Device, "phone">`
  - `"illustration"`: `illustration: ReactNode`
- `«type» Feature`
  - `eyebrow?: string`
  - `headline: string`
  - `description: ReactNode`
  - `media: FeatureMedia[]`
- `«type» FeatureGroup`
  - `heading: Heading`
  - `features: Feature[]`
  - `paired?: boolean`

  Show `Heading` as a tiny ghost node.

Draw these `typed by` edges from each type to the members typed with it. Label each edge with the member name and any operation applied.

- `Picture` → `Figure.picture`, `ExpandedFigure.picture` (`Omit<caption, expanded>`), `DiagramCarousel.diagrams` (`Omit<caption>[]`), `SplitPicture.left` and `.right`, `FeatureMedia` `"picture".picture`, `FeatureMedia` `"labeled-pictures".pictures` (`& { caption: string }`)
- `LinkCaptionedPicture` → `PhotoCarousel.photos`
- `Demo` → `VideoCarousel.demos`, `DeviceVideoCarousel.demos`, `CarouselVideos.demos`, `FeatureMedia` `"video-carousel".demos`
- `Device` → `DeviceFrame.device`, `LoopingVideo.device`, `DeviceVideoCarousel.device` (`Exclude<"window">`), `FeatureMedia` `"video".device`, `FeatureMedia` `"picture"` / `"labeled-pictures".device` (`Extract<"phone">`), `FRAME_CLASS_NAMES` (as its key), `PORTRAIT_FRAME_WIDTH_CLASS_NAMES` (as its key, minus `"window"`)
- `FeatureMedia` → `Feature.media`, `isPortrait(media)`, `renderMedia(media)`
- `Feature` → `FeatureGroup.features`, `FeatureShowcase.feature`
- `FeatureGroup` → `FeatureGroupShowcase.group`

### `src/app/work/devices.ts`

- `«constant» WINDOW_CLASS_NAMES: string` — the daisyUI `mockup-window` recipe.
- `«constant» PORTRAIT_FRAME_WIDTH_CLASS_NAMES: Record<"phone" | "watch", string>` — phone `max-w-80` (a 320px frame), watch `max-w-96` (a 384px frame).

### `src/app/work/atoms.tsx`

- `«component» Caption` — `children: ReactNode` → `<figcaption>` (centered, small, muted text).
- `«component» Eyebrow` — `icon?: LucideIcon`, `children: ReactNode` → `<p>` (small uppercase label).
- `«component» Callout` **V21** — `heading: string`, `icon?: LucideIcon`, `children: ReactNode` → card `<div>`. renders `Eyebrow`.
- `«component» Testimonial` **V22** — `quote: string`, `featured?: boolean = false`, `children?: ReactNode` (attribution) → `<figure>` card with `<blockquote>`. Attribution goes in a `<figcaption>`.

### `src/app/work/controls.tsx`

- `− «constant» FLOATING_BUTTON_CLASS_NAMES`
- `«component» ControlButton` — `label: string`, `onClick`, `children` (icon) → small round `<button>`.
- `«component» FloatingPlaybackButton` — `paused: boolean` → `aria-hidden` `<span>` in the bottom-right of a player. Footer: "Requires an ancestor Tailwind group `group/player`."
- `«component» FloatingExpandButton` — `label: string`, `visible: boolean`, `onClick` → `<button>` in the top-right. Same footer note.
- `«component» ProgressTrack` — `active: boolean`, `className?` → thin bar.
- `«component» ProgressTracks` — `labels: string[]`, `currentIndex: number`, `className?`, `onSelect(index)` → `<ol>` of buttons. renders `ProgressTrack` ×n.
- `«component» ProgressSteps` — same members as `ProgressTracks` → vertical `<ol>` of buttons, each with a `ProgressTrack` above a caption. renders `ProgressTrack` ×n.
- `styles with`: `FLOATING_BUTTON_CLASS_NAMES` → `FloatingPlaybackButton`, `FloatingExpandButton`.

### `src/app/work/playback.ts`

- `«function» play(video)` — starts playback and swallows interrupted-play rejections.
- `«hook» usePlaybackState(ref, suspended = false)` → `{ paused, playing, setPaused }`. Footer: "Starts paused iff the user `prefers-reduced-motion`. `playing` = in view && !paused && !suspended." calls `useInView` and `usePrefersReducedMotion`.
- `«hook» useConditionalPlayback(ref, playing)` — plays the video while `playing`. calls `play`.
- `«function» getProgressFraction(video)` → `number | null`.
- `«function» showProgress(root, fraction)` — writes `--playback-progress` on `root`. Draw a **CSS var** edge from `showProgress` to `ProgressTrack`.
- `«hook» useVideoCarousel(ref, numDemos, suspended = false)` → `{ videoRefs, currentDemoIndex, paused, setPaused, showDemo }`. calls `usePlaybackState`, `play`, `useEveryAnimationFrame`, `getProgressFraction`, and `showProgress`.
- `«hook» useTimedCarousel(ref, numItems, itemDuration, suspended = false)` → `{ currentItemIndex, paused, setPaused, showItem }`. calls `usePlaybackState`, `useEveryAnimationFrame`, and `showProgress`.
- Ghost frame `src/hooks/`: `useEveryAnimationFrame`, `useInView`, `usePrefersReducedMotion`.

### `src/app/work/figures.tsx` (client)

- `«modal» ExpandedFigure` **V2**
  - Members: `picture: Omit<Picture, "caption" | "expanded">`, `label: string`, `padded?: boolean = false`, `onClose`.
  - Footer: `→ <dialog>` card with a close button, sized to the viewport.
  - renders `Image` (ghost).
- `«component» Figure` **V1**
  - Members: `picture: Picture`, `expandable?: boolean = false`, `sizes?: string = "(min-width: 1024px) 728px, 100vw"`, `className?`, `imageClassName?`.
  - Footer: `→ <figure>`; state: `expanded`.
  - renders `Image`, `FloatingExpandButton` `[if expandable]`, and `Caption` `[if picture.caption]`.
  - opens `ExpandedFigure`, labeled `picture.expanded ?? picture`.

### `src/app/work/videos.tsx` (client)

- `− «constant» FRAME_CLASS_NAMES: Record<Device, { frame; bezel?; screen }>`
  - window: `WINDOW_CLASS_NAMES`, screen `aspect-16/10`
  - phone: daisyUI `mockup-phone`, screen `aspect-[616/1336]`
  - watch: black rounded box with a `p-8` bezel, screen `aspect-[1098/1598]`

  `styles with` edge from `WINDOW_CLASS_NAMES`.

- `«component» DeviceFrame` **V26**
  - Members: `device: Device`, `label: string`, `paused: boolean`, `tracked?: boolean = false`, `overlay?: ReactNode`, `ref?`, `className?`, `onTogglePlayback`, `children` (the screen content).
  - Footer: "→ frame `<div>` (`group/player`) whose screen is a play/pause `<button>`. A tracked window puts its track inside the frame's bottom edge; any other tracked device puts it beneath the frame."
  - renders `FloatingPlaybackButton` and `ProgressTrack` `[if tracked]`.
  - `styles with` `FRAME_CLASS_NAMES`.
- `«modal» ExpandedVideo` **V27**
  - Members: `src: string`, `label: string`, `initialTime: number`, `initiallyPaused: boolean`, `onClose`.
  - Footer: "→ `<dialog>` shaped like a window; hard-codes 1920×1200 and a 1.6 aspect ratio; has a range-input scrubber."
  - renders `ControlButton` and `ProgressTrack`.
  - calls `useConditionalPlayback`, `useEveryAnimationFrame`, `getProgressFraction`, and `showProgress`.
  - `styles with` `WINDOW_CLASS_NAMES`.
- `«component» LoopingVideo` **V25**
  - Members: `src: string`, `label: string`, `device?: Device = "window"`, `className?`.
  - Footer: "→ `<video>` (muted, looping) in a tracked `DeviceFrame`; state: `timeWhenExpanded`."
  - renders `DeviceFrame` `[tracked]` and `FloatingExpandButton` `[as overlay, iff device = window]`.
  - opens `ExpandedVideo` `[iff window]`.
  - calls `usePlaybackState` (`suspended` while expanded), `useConditionalPlayback`, `useEveryAnimationFrame`, `getProgressFraction`, and `showProgress`.

### `src/app/work/carousels.tsx` (client)

- `− «constant» PHOTO_PLAYBACK_DURATION = 5000` (ms)
- `− «constant» DIAGRAM_PLAYBACK_DURATION = 10000` (ms)
- `− «component» CarouselVideos`
  - Members: `demos: Demo[]`, `videoRefs`, `currentDemoIndex`, `onEnded(index)`.
  - Footer: "→ stacked `<video>`s that crossfade; only the current and next preload."
- `− «component» StatusBar` — `caption: ReactNode`, `segments: ReactNode` → `<div>` bar.
- `«component» VideoCarousel` **V29**
  - Members: `demos: Demo[]`.
  - Footer: "→ its own `mockup-window`, built without `DeviceFrame`, stacked over an invisible copy that reserves the height of the longest caption. Window recordings only."
  - renders `CarouselVideos`, `FloatingPlaybackButton`, `FloatingExpandButton` `[always]`, `StatusBar` ×2 (real + sizer), and `ProgressTracks` (inside `StatusBar`).
  - opens `ExpandedVideo`.
  - calls `useVideoCarousel` (`suspended` while expanded).
  - `styles with` `WINDOW_CLASS_NAMES`.
- `«component» DeviceVideoCarousel` **V30**
  - Members: `demos: Demo[]`, `device: Exclude<Device, "window">`, `className?`.
  - Footer: "→ a container-query `<div>`. Wide: `ProgressSteps` beside the frame. Narrow: `ProgressTracks` + the current caption beneath it. Never expandable."
  - renders `DeviceFrame` `[untracked]`, `CarouselVideos`, `ProgressSteps` `[wide]`, and `ProgressTracks` `[narrow]`.
  - calls `useVideoCarousel`.
  - `styles with` `PORTRAIT_FRAME_WIDTH_CLASS_NAMES`.
- `− «component» CarouselControls`
  - Members: `itemName: string`, `labels: string[]`, `currentIndex`, `paused`, `onSelect`, `onTogglePlayback`.
  - Footer: `→ row`.
  - renders `ControlButton` ×3 (previous, next, pause) and `ProgressTracks`.
- `«component» PhotoCarousel` **V23**
  - Members: `photos: LinkCaptionedPicture[]`, `className?`.
  - Footer: "→ `<figure>`; `aspect-4/3`, `object-cover`; each photo's caption is an external link."
  - renders `Image` ×n, `CarouselControls`, and `Caption` (containing ghost `ExternalLink`).
  - calls `useTimedCarousel(PHOTO_PLAYBACK_DURATION)`.
- `«component» DiagramCarousel` **V24**
  - Members: `diagrams: Omit<Picture, "caption">[]`, `caption: ReactNode`, `expandable?: boolean = false`, `className?`.
  - Footer: "→ `<figure>`; `aspect-video`, `object-contain`, padded; one caption shared by every diagram."
  - renders `Image` ×n, `FloatingExpandButton` `[if expandable]`, `CarouselControls`, and `Caption`.
  - opens `ExpandedFigure` `[padded]`.
  - calls `useTimedCarousel(DIAGRAM_PLAYBACK_DURATION, suspended while expanded)`.

### `src/app/work/sections.tsx`

Only the parts that involve visuals:

- `− «constant» PHONE_SCREEN_WIDTH = 412` (px)
- `− «constant» PHONE_SCREEN_CROP_SIZES` (a `sizes` string)
- `− «component» PhoneScreenCrop` **V5** — `width: number`, `children` → `<div>` that scales a crop of the phone's screen to match a phone `DeviceFrame`. `styles with` `PORTRAIT_FRAME_WIDTH_CLASS_NAMES` and `PHONE_SCREEN_WIDTH`.
- `− «function» isPortrait(media: FeatureMedia)` → `boolean`. Footer: "`true` only for `video` / `video-carousel` kinds whose device isn't a window; pictures are never portrait."
- `− «function» renderMedia(media: FeatureMedia, label: string)` → `ReactNode`. Draw it as a small stub here that links to Panel C, where its switch is expanded. `styles with` `PORTRAIT_FRAME_WIDTH_CLASS_NAMES` and `PHONE_SCREEN_CROP_SIZES`.
- `«component» FeatureShowcase` — `feature: Feature`, `paired?: boolean = false`, `reversed?: boolean = false` → `<article>`. calls `renderMedia` (per media item) and `isPortrait`. Its three layouts are shown in Panel C.
- `«component» FeatureGroupShowcase` — `group: FeatureGroup` → ghost `Subsection`. renders `FeatureShowcase` ×n, `[paired grid]` or `[stacked, alternating reversed]`.

### `src/app/work/vibrant-grants/illustrations.tsx`

- `«component» StakeholderDiagram` **V9** — `className?` (the caller sets the width) → `role="img"` `<div>` with a hard-coded `aria-label`; concentric rings. Data constants `− STAKEHOLDERS` and `− RING_CLASS_NAMES` live in this file.
- `«component» SplitPicture` **V6** — `left: Picture`, `right: Picture` (both captioned or neither) → `<figure>`. Two overlapped images, with the right one clipped to its right half. Its uppercase captions are written in this component. renders `Image` ×2.
- `«component» PageFan` **V7** — `pages: string[]`, `label: string` → `role="img"` `<div>`. Pages are fanned like playing cards; the page size is hard-coded at 612×792. renders `Image` ×n.
- `− «component» ReceiptCard` — `headline`, `items` → card.
- `«component» ReceiptComparison` **V10** — no props → two receipts. renders `ReceiptCard` ×2. Data constant `− RECEIPTS` lives in this file.

### `src/app/work/rendezvous-and-meet-cute/illustrations.tsx`

Every component in this file takes no props, holds its own data constants, and hard-codes its accessibility text.

- `«component» NearbyIllustration` **V11** → `role="img"` `<div>`: an abstract map.
- `«component» RetentionChart` **V12** → card. The plot is `aria-hidden`, and a `sr-only` `<table>` carries the data. Constant: `− RETENTION_SERIES`.
- `«component» ConnectionStaircase` **V13** → `role="img"` `<div>`. Constant: `− CONNECTION_STEPS`.
- `«component» FirstDateTimelines` **V14** → two `<ol aria-label>` timelines, each with its own uppercase label. Constant: `− FIRST_DATE_TIMELINES`.
- `«component» CapabilityTable` **V15** → daisyUI `<table>`. Constant: `− CAPABILITIES`. Note: this is imported by R&MC `content.tsx`, not by the page. Draw a `renders` edge from the R&MC content node.

### Page and content nodes, and inline visuals

Draw these in Panel A as small nodes inside two route frames (`vibrant-grants/`, `rendezvous-and-meet-cute/`). Panel B carries the instance detail, so don't draw edges from the pages to every renderer. Instead, draw **one** `renders` edge from each page node to a bracket labeled "see Panel B".

- `«inline» V8 Inline swap between two layouts`, inside R&MC `content.tsx`. Footer: "Two `Image`s that swap between horizontal and vertical at a container width of 41.375rem."
- `«inline» V16 Hesitation chat bubbles`, inside R&MC `page.tsx`. Footer: "daisyUI `chat` bubbles."
- `«inline» V17 Design principles cards`, inside R&MC `page.tsx`. Footer: "2-column card grid, `bg-base-100`."
- `«inline» V18 NSR services cards`, inside VG `page.tsx`. Footer: "3-column icon-card grid, `bg-base-200`; no `<figure>`."
- `«inline» V19 Award card`, inside VG `page.tsx`. Footer: "Card with an icon + paragraph; an ad hoc `Callout`."
- `«inline» V20 Testimonial grid`, inside **both** pages. Draw one node with a `×2 (one per page)` badge. Footer: "`columns-1 sm:columns-2` `<ul>`." renders `Testimonial` ×n.
- `«inline» V33 <figure> + Caption wrapper`, inside **both** pages. Draw one node with a `×5` badge. renders `Caption`. Footer: "Wraps V7, V12, V13, V16, V17 with internal gaps of 4, 4, 6, 8, 6 (Tailwind spacing units), respectively."

The `FeatureMedia` dispatch entries V3, V4, V28, V31, and V32 are drawn in Panel C. In Panel A, give `FeatureMedia` and `renderMedia` matching small badges listing those IDs.

## Panel B — Instances

Draw two vertical swimlanes side by side, one per page, titled with its route. Each lane is a column of **instance cards** in page order, grouped under the section labels given below. Section labels are plain gray text; they aren't visuals.

Each card shows:

1. the family color and the `V#` badge of the renderer (do **not** draw edges back to Panel A; the color and badge do that job);
2. the renderer's name;
3. the data constant(s) in monospace, with item counts;
4. a caption chip: `caption`, `labels`, `linked captions`, `per-demo captions`, `attribution`, or `no caption`;
5. small flag chips where listed: `expandable`, `phone`, `watch`, `window`, `paired`, `FM` (meaning it arrives as `FeatureMedia` data).

Show a wrapper as a thin outline around the card(s) it wraps, labeled `V33 <figure> + Caption`.

### Lane 1: `/work/vibrant-grants`

- **Header**
  - V29 `VideoCarousel` · `DEMOS` (6) · per-demo captions · `expandable` `window`
- **The Client**
  - V1 `Figure` · `PICTURES.nsrTeam` · no caption
  - V18 NSR services cards · `SERVICES` (3) · no caption
- **The Opportunity**
  - V1 `Figure` · `PICTURES.dataFlowModel` · caption
- **Our Strategy**
  - V9 `StakeholderDiagram` · in-file data · no caption
- **Strategy › System Mapping** (accordion item)
  - V1 `Figure` ×2 · `systemMappingFigurines`, `systemMappingInProgress` · caption
- **Strategy › Field Work and SSIs** (accordion item)
  - V23 `PhotoCarousel` · `CLIENT_NON_PROFIT_PHOTOS` (5) · linked captions
- **Strategy › Card Sorting and Usability Testing** (accordion item)
  - V1 `Figure` ×2 · `dendrogram` (has an `expanded` variant), `usabilityTesting` · caption · `expandable`
- **Insights**
  - V6 `SplitPicture` · `communityOriented` + `dataDriven` · labels
  - V33 wrapper around V7 `PageFan` · `GRANT_OPPORTUNITY_PAGES` (16), `GRANT_OPPORTUNITY_LABEL` · caption (`GRANT_OPPORTUNITY_CAPTION`)
  - V10 `ReceiptComparison` · in-file data · no caption
- **Solution › Find Relevant Grants**
  - V3 picture · `ingestionMechanism` · no caption · `FM`
  - V28 video · `search.webm` · no caption · `FM` `window`
- **Solution › Weave Data into Applications**
  - V28 video ×3 · `sources`, `analysis`, `no-writing` · `FM` `window`
- **Solution › Prove Impact in Reports**
  - V28 video · `conversation` · `FM` `window`
- **Our Impact**
  - V20 testimonial grid · `ACCEPTANCE_TESTING_TESTIMONIALS` (4)
  - V22 `Testimonial` (featured) · `EXECUTIVE_DIRECTOR_TESTIMONIAL` · attribution (includes the client logo, an out-of-scope UI image)
  - V19 Award card · text written in the page

### Lane 2: `/work/rendezvous-and-meet-cute`

- **Header**
  - V30 `DeviceVideoCarousel` · `DEMOS` (5) · per-demo captions · `phone`
- **The Opportunity**
  - V11 `NearbyIllustration` · in-file data · no caption
  - V21 `Callout` · `GUIDING_QUESTION`
- **Approach › Reframe the Challenge** (accordion item)
  - V33 wrapper around V16 hesitation bubbles · `HESITATIONS` (3) · caption (`HESITATIONS_CAPTION`)
- **Approach › Principles** (accordion item)
  - V33 wrapper around V17 principles cards · `DESIGN_PRINCIPLES` (4) · caption (`DESIGN_PRINCIPLES_CAPTION`)
- **Approach › Outcomes** (accordion item)
  - V24 `DiagramCarousel` · `USER_FLOWS` (6) · caption (`USER_FLOWS_CAPTION`) · `expandable`
- **Approach › Design System** (accordion item)
  - V1 `Figure` · `componentsLockup` · caption · `expandable`
- **Insights**
  - V33 wrapper around V12 `RetentionChart` · caption (`RETENTION_CAPTION`)
  - V33 wrapper around V13 `ConnectionStaircase` · caption (`CONNECTION_STAIRCASE_CAPTION`)
  - V14 `FirstDateTimelines` · in-file data · no caption
- **Solution › Ask to Swap Locations** (`paired`)
  - V28 video ×2 · `sender-premium-rendezvous`, `sender-premium-meet-cute` · `FM` `phone`
- **Solution › Answer in a Heartbeat** (`paired`)
  - two features, each with V3 picture + V28 video · `receivedRendezvousRequest` + `receiver-rendezvous`; `receivedMeetCuteRequest` + `receiver-meet-cute` · `FM` `phone`
- **Solution › Stay on Top of Every Swap**
  - V4 labeled pictures · `swapActive`, `swapEndedEarly` · labels · `FM` `phone`
  - V32 illustration → V8 inline swap · `swapStatusesHorizontal` / `swapStatusesVertical` · no caption · `FM`
- **Solution › Meet Up From Your Wrist**
  - V31 video carousel · `WATCH_DEMOS` (2) · per-demo captions · `FM` `watch`
  - V3 picture (`phone`) + V28 video (`watch`) · `almostThereCheckWatch` + `watch-receiver-help-me-find` · `FM`
- **Solution › Responsible Service Design**
  - V32 illustration → V15 `CapabilityTable` · `FM`
  - V3 picture + V28 video · `nearbyUpsell` + `sender-free` · `FM` `phone`
- **Reception**
  - V22 `Testimonial` (featured) · `FEATURED_INSTRUCTOR_TESTIMONIAL` · attribution (name + title)
  - V20 testimonial grid · `INSTRUCTOR_TESTIMONIALS` (4)

## Panel C — `FeatureMedia` dispatch

Panel C shows the one data-driven path, from content data to rendered visuals. Lay it out left to right in four columns:

1. **Data.** `FEATURE_GROUPS` (one per `content.tsx`) → `FeatureGroup` → `Feature` → `media: FeatureMedia[]`.
2. **Variants.** The five `FeatureMedia` variants as separate boxes, each with its `V#` and its usage count across both pages:
   - `"video"` (V28): VG 5, R&MC 6
   - `"picture"` (V3): VG 1, R&MC 4
   - `"labeled-pictures"` (V4): R&MC 1
   - `"illustration"` (V32): R&MC 2
   - `"video-carousel"` (V31): R&MC 1
3. **`renderMedia()` switch.** Draw a diamond or switch node with one **dispatches** edge per variant.
4. **Result.** What each branch produces:
   - `"video"` → `LoopingVideo` (V25), receiving `device` and, for phone or watch, `className = "w-full " + PORTRAIT_FRAME_WIDTH_CLASS_NAMES[device]`. Its `label` is the feature's `headline`.
   - `"video-carousel"` → `DeviceVideoCarousel` (V30) with `className="w-full"`.
   - `"picture"` branches on `device`:
     - `[device = phone]`: `PhoneScreenCrop` (V5) wrapping `Figure` (V1) with `sizes = PHONE_SCREEN_CROP_SIZES`.
     - `[no device]`: `Figure` (V1) with `sizes = "(min-width: 400px) 320px, 100vw"` and `className = "mx-auto max-w-xs"`.

     Neither branch passes `expandable`.

   - `"labeled-pictures"` → an inline grid of `<figure>`s. Each holds a raw `Image` (wrapped in `PhoneScreenCrop` if `device`) and an uppercase `<figcaption>` written right there. It doesn't use `Figure` or `Caption`.
   - `"illustration"` → the `ReactNode`, rendered as is. Annotate it with the two current payloads: V8 and V15.

Under the switch, add a small **layout decision** sub-diagram for `FeatureShowcase`, as a three-way decision:

- `paired` (from `FeatureGroup.paired`) → **subgrid**: the copy takes one row, and each media item takes its own row, aligned with its partner feature.
- `!paired && no media isPortrait()` → **stacked**: media beneath the copy.
- `!paired && some media isPortrait()` → **split**: two columns, with copy plus non-portrait media on one side and portrait media on the other. `reversed` (true on every other feature in a group) swaps the sides.

Mark the `isPortrait()` decision with a note: "Only video kinds can be portrait, so a phone `"picture"` lands in the copy column."

## Panel D — Annotations

Overlay numbered circular markers (①–⑭) in a single accent color used nowhere else on the canvas. Anchor each marker to the node(s) listed. Where a marker applies to several nodes, repeat the same number on each. Put a legend box on the right edge of the canvas that gives each number a bold title and a one-sentence explanation. Use the text below, lightly edited for length if needed.

1. **Many caption channels.** Anchors: `Picture.caption`, `LinkCaptionedPicture`, `DiagramCarousel.caption`, V4, V6, V33, `Demo.caption`, `Testimonial.children`. Captions reach the page through 8 different shapes and components.
2. **Uppercase label style written out three times.** Anchors: V4, V6, V14, `Eyebrow`. Each one writes out its own copy of the small uppercase label instead of reusing `Eyebrow`.
3. **Inconsistent `<figure>` semantics.** Anchors: V9, V10, V11, V14, V15, V18, V19, V21, V25, V29, V30. These render no `<figure>`, whereas V1, V4, V6, V22, V23, V24, and V33 do.
4. **Five ways to handle accessibility.** Anchors: V7, V9, V11, V12, V13, V15. The options are `alt` text, a hard-coded `role="img"` label, a label prop, a hidden plot plus a `sr-only` table, and real semantics.
5. **Four rules for expandability.** Anchors: V1, V24, V25, V29, V30, V23. Expansion is an opt-in prop (V1, V24), determined by the device (V25), always on (V29), or never available (others). Meanwhile, `Picture.expanded` lives in the data.
6. **`device` means two things.** Anchors: `FeatureMedia` `"video"` vs. `"picture"` / `"labeled-pictures"`, V5. On videos it picks a frame; on pictures it picks the scale of a screen crop.
7. **Window shell duplicated.** Anchors: `DeviceFrame`, `VideoCarousel`, `ExpandedVideo`. Two components rebuild the window frame instead of using `DeviceFrame`, and `ExpandedVideo` hard-codes 1920×1200.
8. **Sizing is set in scattered places.** Anchors: `Figure.sizes`, `PageFan`, `NearbyIllustration`, `StakeholderDiagram`, `renderMedia`. There are 10 hand-written `sizes` strings (V6 and V8 set none), and widths are set sometimes inside components, sometimes by callers, and sometimes by `renderMedia()`.
9. **Authored content stored in illustration files.** Anchors: all of the V9–V15 nodes, and V8. Route illustrations hold their data and accessibility text in-file, V8 puts markup in `content.tsx`, and only V7 takes content via props.
10. **`FeatureMedia` covers only a subset of visuals.** Anchors: `FeatureMedia`, V32. There are no kinds for image carousels, window carousels, testimonials, or callouts, so anything else has to go through the `"illustration"` catch-all.
11. **Card recipe repeated by hand.** Anchors: V10, V12, V15, V17, V18, V19, V21, V22. The same `card border bg-base-200` class recipe (or a close variant) is written by hand in each one.
12. **Page-level duplication.** Anchors: V20, V33. Both pages repeat the testimonial grid, and each `<figure>` wrapper picks its own gap.
13. **Video labels from two sources.** Anchors: V25 via V28, V29, V30. Single videos use the feature headline as their accessible label, whereas carousels use each demo's caption.
14. **Circular type import.** Anchors: `FeatureMedia` `"video-carousel"`, `DeviceVideoCarousel`. `types.ts` imports a props type from `carousels.tsx`, which imports from `types.ts`.

## Out-of-scope box

Put a small, muted box in a corner titled **"Not visuals (deliberately omitted)"**, listing:

- **UI images:** `ClientLogo` and the team portraits.
- **Headings and copy:** `Paragraph` and `InsightHero`.
- **Sections that host visuals:** `Section`, `Subsection`, `ActivityAccordionItem`, `AdditionalActivities`, and the `FeatureShowcase` copy.
- **Header metadata:** `CaseStudySummary` (`<header>` isn't treated as a section).
- **Navigation:** `TableOfContents`.

## Layout and style

- Suggested arrangement:
  - Panel A spans the top two-thirds of the canvas.
  - Panels B and C share the bottom third (B on the left, wider; C on the right).
  - The notation key sits in the top-left corner.
  - The Panel D legend runs down the right edge.
  - The out-of-scope box sits in the bottom-right corner.
- Give every panel a clear title bar (`A · Structure`, `B · Instances`, `C · FeatureMedia dispatch`, `D · Annotations`).
- Use a neutral, technical look: white or very light background, thin 1px strokes, a sans-serif face for prose and labels, and a monospace face for every identifier, type, and value. Keep the family tints light so that the text stays high-contrast.
- Keep edge crossings to a minimum. Route edges orthogonally, bundle the `calls` edges into the infrastructure layer, and keep edges from crossing package frames where a shorter path exists.
- Don't draw screenshots or pictures of the visuals themselves. If it helps scanning, you may add a tiny generic glyph per family (image, chart, card, play button) in node headers.
- Make sure the canvas works both zoomed out (panels, families, and markers legible) and zoomed in (every member readable).

## Completeness checklist

Before finishing, confirm that:

- [ ] All 33 visual IDs (V1–V33) appear in Panel A (V3, V4, V28, V31, and V32 as `FeatureMedia` variants in Panel C) with their family colors.
- [ ] Every member, default, and footer listed above is present and spelled verbatim.
- [ ] Every `renders`, `opens`, `calls`, `typed by`, `derives`, `styles with`, and CSS var edge listed above is drawn, and no others are.
- [ ] Panel B lists every instance in the given order, with the correct data constants, counts, caption chips, and flags.
- [ ] Panel C shows all five variants with their counts, every branch result, and the three-way layout decision.
- [ ] All 14 markers are placed and explained in the legend.
- [ ] The notation key covers every node style, edge style, chip, and badge used.
