# Brief: Target architecture diagram of case study visuals (v2)

## What to make

Make **one large, landscape canvas** that diagrams the **planned** architecture for the visuals in the two case study pages of a personal portfolio website (Next.js, React, Tailwind CSS, daisyUI). Draw it in a UML-esque style. A companion diagram (v1) already depicts the current architecture. This one depicts the target, so the two can be compared side by side. Where this brief says a detail is still undecided, show it as undecided (see "Open questions" below) rather than resolving it.

The readers are the site's author, an experienced UX engineer, and an AI coding agent. Both will use the diagram to review the plan before it's implemented. It should read at a glance from a distance and stay exact when zoomed in.

The canvas has four parts plus three keys:

- **Panel A — Structure:** a class-style diagram of every type, component, hook, and constant in the target design, grouped by source file, with their members and relationships.
- **Panel B — Instances:** every visual on each of the two pages, in page order, written in its new form.
- **Panel C — `Figure` dispatch:** how one `Figure` component turns a `Visual` (its props, also used as data) into a rendered visual, how it resolves captions and widths, and how features lay out their visuals.
- **Panel D — Resolution map:** the 14 problems the v1 diagram annotated, each marked where the target design addresses it, with a status.
- **Notation key:** explains every node style, edge style, chip, badge, and marker you use.
- **Removed box:** the current pieces that the target design deletes.
- **Out-of-scope box:** a small, muted list of things deliberately left out.

This brief is your only source. Draw exactly the nodes, members, and edges listed here. Don't invent, rename, merge, or omit any of them. Where this brief is silent, leave the detail out rather than guess. Every identifier in code font is a real code identifier (or a planned one): render it verbatim in a monospace face.

## Background

- The site has two case studies, at the routes `/work/vibrant-grants` (called **VG** below) and `/work/rendezvous-and-meet-cute` (called **R&MC**). Shared case study code lives in `src/app/work/`. Each route folder holds a `page.tsx` (the page), a `content.tsx` (authored data), and an `illustrations.tsx` (route-specific visuals).
- A **visual** is any piece of content that (1) is not a heading or a body paragraph and (2) would reasonably be expected to appear alongside one. The visuals include photos and diagrams, screen recordings in device frames, carousels, code-drawn illustrations and charts, card grids, callouts, and testimonials.
- The v1 diagram gave each current visual an ID from `V1` to `V33`. This diagram reuses those IDs as **"was" badges** (e.g., `was V23 V24`) on the new nodes and instances that replace them, so readers can trace each piece across the two diagrams.
- The core ideas of the target design:
  1. Every visual renders through one `Figure` component, which owns the `<figure>` element, the caption, and the width.
  2. `Figure` dispatches on a `kind` prop to a **body** component, which owns the content and interaction.
  3. `Figure`'s props double as data (`Visual`), so pages and content files describe visuals the same way.
  4. A caption is a property of the thing it captions: an asset (picture or video) carries its own default caption, which a placement can suppress but not replace.

## Notation

Use the same notation as v1, so the two diagrams read alike.

### Nodes

Draw each node as a UML-style class box with three compartments:

1. **Header:** the name, with a stereotype above it in guillemets (`«component»`) and, in the top-right corner, the "was" badge if any (e.g., `was V25`).
2. **Members:** props or fields, written `name?: Type = default`, with `?` marking optional members.
3. **Footer:** what the node renders or returns (`→ <figure>`, `→ <dialog>`, and so on), plus any short behavioral notes given below.

Use these stereotypes:

- `«type»`
- `«component»`
- `«modal»` (a component that renders a `<dialog>`)
- `«hook»`
- `«function»`
- `«constant»`
- `«branch»` (one member of the `FigureProps` union)
- `«inline»` (JSX written in place in a page or content file rather than as a component)

**Visibility:** exported nodes have a solid border. File-private nodes have a dashed border and a leading `−` before their names.

**Family color:** tint each node's header by the family it belongs to. Use a calm, clearly distinguishable palette that works on a white background, and show it in the notation key:

| Family                                                    | Members                                                                                          |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Shell and dispatch                                        | `Figure`, `FigureProps` / `Visual`, `GroupBody`, width presets                                   |
| Asset bodies                                              | `PictureBody`, `VideoBody`, `CarouselBody`, `CarouselItem`, `DeviceFrame`                        |
| Text bodies                                               | `Card`, `CalloutBody`, `TestimonialsBody`, `CardsBody`                                           |
| Modal                                                     | `Lightbox`, the scrubbing player                                                                 |
| Route illustrations                                       | everything in the two `illustrations.tsx` files                                                  |
| Assets and content                                        | asset types (`Picture`, `Video`, `Callout`, `CardItem`, `Quote`) and the two `content.tsx` nodes |
| Shared infrastructure (types, controls, hooks, constants) | neutral gray                                                                                     |

**Client components:** nodes in client components (`PictureBody`, `VideoBody`, `CarouselBody`, `Lightbox`, the scrubbing player) carry a small `client` tag in their header.

**Ghost nodes:** draw nodes for out-of-scope or external things that a node connects to (`next/image` `Image`, `ClientLogo`, `Subsection`, `Heading`, `LucideIcon`, and the `src/hooks/` hooks) as small, unfilled, gray boxes.

**Open-question tags:** where this brief marks a member or node with `(O#)`, draw a small amber tag reading `O#` beside it and give that member or node a dashed amber outline. Explain each tag in the Open questions legend (Panel D).

### Edges

| Edge            | Style                                                                  | Meaning                                                                                                                           |
| --------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **renders**     | solid line, filled arrowhead                                           | The source renders the target. Label it with a condition in brackets (`[if expandable]`) and/or a multiplicity (`×n`) where given |
| **opens**       | dashed line, filled arrowhead, labeled `opens`                         | The source mounts the target modal on demand                                                                                      |
| **calls**       | thin solid line, open arrowhead                                        | The source calls the target hook or function. Label it with notable arguments where given                                         |
| **typed by**    | dotted line, open arrowhead, from the type to the consuming member     | A prop or field is typed as the source type. Label it with the member name                                                        |
| **derives**     | solid line, hollow triangular arrowhead                                | A type is derived from another (`Omit<…>`, `&`). Label it with the operation                                                      |
| **styles with** | thin gray dotted line, no arrowhead, from the constant to its consumer | The target reads the source constant                                                                                              |
| **CSS var**     | thin dashed line in a distinct color, labeled `--playback-progress`    | A value passed through a CSS custom property rather than props                                                                    |
| **dispatches**  | thick solid line, filled arrowhead                                     | `Figure` → a body for a given `kind`. Used in Panels A and C                                                                      |

Bundle parallel `calls` edges into shared trunks wherever that reduces crossings.

## Panel A — Structure

Draw each source file as a **package frame** labeled with its path. Arrange the frames in roughly left-to-right layers, using this order as a guide; the exact layout is up to you:

1. **Assets and content:** `types.ts`, then the two `content.tsx` files as one small node each.
2. **Shell:** `figures.tsx`.
3. **Bodies:** `pictures.tsx`, `videos.tsx`, `carousels.tsx`, and `cards.tsx`, with the two `illustrations.tsx` frames below them.
4. **Shared parts:** `dialogs.tsx`, `atoms.tsx`, and `controls.tsx`.
5. **Infrastructure:** `playback.ts` and `devices.ts`, plus a ghost frame for `src/hooks/`.

Put `sections.tsx` (the feature layout) at the far left, beside the content nodes, since it consumes `Visual` data.

### `src/app/work/types.ts`

- `«type» Device` = `"window" | "phone" | "watch"`. Footer: "The screen an asset was captured from."
- `«type» Picture`
  - `src: string`
  - `alt: string`
  - `width: number`
  - `height: number`
  - `device?: Device` — note: "a crop of this device's screen, drawn at its scale"
  - `caption?: ReactNode` — note: "default caption"
  - `expanded?: Picture` — note: "detail variant, shown in the Lightbox"
  - `compact?: Picture` — note: "shown when the container is narrower than `width`"

  Draw two `typed by` self-edges, labeled `expanded` and `compact`.

- `«type» Video` — badge: `replaces Demo`.
  - `src: string`
  - `alt: string` — note: "accessible name everywhere"
  - `width: number`
  - `height: number`
  - `device: Device`
  - `caption?: ReactNode`
- `«type» Callout` (O9)
  - `heading?: string`
  - `icon?: LucideIcon`
  - `body: ReactNode`
- `«type» CardItem`
  - `icon?: LucideIcon`
  - `title: string` (O11)
  - `body: ReactNode`
- `«type» Quote`
  - `text: string`
  - `attribution?: ReactNode`
  - `featured?: boolean`
- `«type» Feature`
  - `eyebrow?: string`
  - `headline: string`
  - `description: ReactNode`
  - `visuals?: Visual[]`
  - `asideVisuals?: Visual[]`
- `«type» FeatureGroup` — a union. Draw two sub-compartments:
  - `paired: true` → `features: Omit<Feature, "asideVisuals">[]`. Draw a `derives` edge from `Feature`, labeled `Omit<asideVisuals>`.
  - `paired?: false` → `features: Feature[]`

  Both share `heading: Heading` (ghost).

Draw a `typed by` edge from `Visual` (in `figures.tsx`) to `Feature.visuals` and `Feature.asideVisuals`, and tag that edge `(O13)`: it makes `types.ts` and `figures.tsx` import each other's types.

### Content nodes

Draw one small `«constant»` node per route, labeled with the file path and listing the data it now holds:

- **VG `content.tsx`:** `PICTURES`, `VIDEOS`, carousel item lists, `SERVICES` (as `CardItem[]`), testimonial `Quote[]`s, `FEATURE_GROUPS`
- **R&MC `content.tsx`:** the same, plus `GUIDING_QUESTION` (as a `Callout`), `DESIGN_PRINCIPLES` (as `CardItem[]`), and `USER_FLOWS`

Draw `typed by` edges from `Picture`, `Video`, `Callout`, `CardItem`, `Quote`, and `FeatureGroup` into these nodes, bundled into one trunk.

### `src/app/work/figures.tsx`

- `«type» FigureProps`, with an alias line `Visual = FigureProps`. Draw it as one box with a shared compartment followed by eight `«branch»` sub-compartments.
  - Shared:
    - `width?: "full" | "large" | "medium" | "small" = "full"`
    - `captionStyle?: "caption" | "label" = "caption"`
  - The branches:
    1. `kind: "picture"` & `PictureBodyProps` & `noCaption?: boolean`
    2. `kind: "video"` & `VideoBodyProps` & `noCaption?: boolean`
    3. `kind: "carousel"` & `CarouselBodyProps`
    4. `kind: "group"` & `GroupBodyProps`
    5. `kind: "callout"` & `CalloutBodyProps`
    6. `kind: "testimonials"` & `TestimonialsBodyProps`
    7. `kind: "cards"` & `CardsBodyProps`
    8. `kind?: never`, `caption?: ReactNode`, `children: ReactNode` — label this one "custom"

  Draw a `derives` edge from each body's props type into its branch, labeled `& { kind }`.

- `«component» Figure` — member: `…props: FigureProps`.
  - Footer: "→ `<figure>`. Owns caption resolution and markup, one body↔caption gap, the width preset (max-width + `sizes`), and dispatch on `kind`. Server component."
  - **dispatches** to `PictureBody`, `VideoBody`, `CarouselBody`, `GroupBody`, `CalloutBody`, `TestimonialsBody`, `CardsBody`, and (for the custom branch) a ghost `children` box.
  - renders `Caption` `[captionStyle = "caption"]` and `Eyebrow` `[captionStyle = "label"]`.
  - `styles with` `− width presets`.
- `− «constant» width presets` (`Record<width, { className; sizes }>`)
  - `full`: content column (728px)
  - `large`: `max-w-xl` (576px)
  - `medium`: `max-w-md` (448px)
  - `small`: `max-w-xs` (320px)

  Tag it `(O7)`.

- `«component» GroupBody` — `visuals: Visual[]`.
  - Footer: "→ subgrid: bodies share a row, captions the next; stacked on narrow viewports. Forwards `captionStyle`; scales `sizes` by its column count."
  - renders `Figure` ×n (a recursive edge back to `Figure`).
  - Tag it `(O1) (O2)`.

### `src/app/work/pictures.tsx`

- `«component» PictureBody` (client) — was V1 V3 V5 V8
  - Members: `picture: Picture`, `expandable?: boolean = false`.
  - Footer: "→ rounded `Image`; at device scale iff `picture.device`; swaps in `picture.compact` via a container query; state: `expanded`."
  - renders `Image` (ghost) and `FloatingExpandButton` `[if expandable]`.
  - opens `Lightbox`, labeled `picture.expanded ?? picture`.
  - `styles with` `SCREEN_WIDTHS`.

### `src/app/work/videos.tsx`

- `«component» VideoBody` (client) — was V25 V28
  - Members: `video: Video`, `expandable?: boolean = false`.
  - Footer: "→ `<video>` (muted, looping) in a tracked `DeviceFrame(video.device)`; plays while in view; paused by default under `prefers-reduced-motion`; accessible name `video.alt`; state: `timeWhenExpanded`."
  - renders `DeviceFrame` `[tracked]` and `FloatingExpandButton` `[if expandable]`.
  - opens `Lightbox` > `− ScrubbingPlayer`.
  - calls `usePlaybackState` (`suspended` while expanded), `useConditionalPlayback`, `useEveryAnimationFrame`, `getProgressFraction`, and `showProgress`.
- `«component» DeviceFrame` — was V26
  - Members (unchanged from v1): `device: Device`, `label: string`, `paused: boolean`, `tracked?: boolean = false`, `overlay?: ReactNode`, `ref?`, `className?`, `onTogglePlayback`, `children`.
  - Footer: "→ frame `<div>` (`group/player`) whose screen is a play/pause `<button>`. Now also frames window carousels."
  - renders `FloatingPlaybackButton` and `ProgressTrack` `[if tracked]`.
  - `styles with` `− FRAME_CLASS_NAMES`.
- `− «constant» FRAME_CLASS_NAMES: Record<Device, { frame; bezel?; screen }>` — unchanged. `styles with` edge from `WINDOW_CLASS_NAMES`.

### `src/app/work/carousels.tsx`

- `«type» CarouselItem` — a union with two sub-compartments: `kind: "picture"; picture: Picture` and `kind: "video"; video: Video`.
- `«component» CarouselBody` (client) — was V23 V24 V29 V30 V31
  - Members:
    - `items: CarouselItem[]`
    - `itemDuration?: number = 5000` (ms)
    - `expandable?: boolean = false`
    - `caption?: ReactNode` XOR `noCaption?: boolean`
  - Footer: "Advance: video items when they end, picture items after `itemDuration`. A carousel-wide `caption` becomes the Figure caption and hides item captions; otherwise the controls show item captions; `noCaption` hides both."
  - Tag the footer `(O3) (O4) (O5)`.
  - renders `DeviceFrame` `[video items]`, `− CarouselVideos` `[video items]`, `Image` ×n `[picture items]`, `FloatingPlaybackButton`, `FloatingExpandButton` `[if expandable]`, `ProgressTracks`, `ProgressSteps` `[portrait video items]`, and `ControlButton`.
  - opens `Lightbox`, labeled "current item".
  - calls `useCarousel`.
- `− «component» CarouselVideos` — unchanged: stacked `<video>`s that crossfade; only the current and next preload.

### `src/app/work/cards.tsx`

- `«component» Card` — `tone?` (O10), `className?`, `children`. Footer: "→ the card surface (border, background, radius, padding)."
- `«component» CalloutBody` — was V19 V21
  - Member: `callout: Callout`.
  - renders `Card` and `Eyebrow`.
  - Tag it `(O9)`.
- `«component» TestimonialsBody` — was V20 V22
  - Member: `quotes: Quote[]`.
  - Footer: "One quote → one card; several → masonry columns. `featured` per quote; attribution as each quote's `<figcaption>`."
  - renders `Card` ×n.
- `«component» CardsBody` — was V17 V18
  - Members: `cards: CardItem[]`, `columns?: 2 | 3`, `caption?: ReactNode`.
  - Footer: "→ grid of cards with icon, title, and body."
  - renders `Card` ×n.
  - Tag it `(O10) (O11)`.

### `src/app/work/dialogs.tsx`

- `«modal» Lightbox` (client) — was V2 V27
  - Members: `label: string`, `aspectRatio: number`, `onClose`, `children`.
  - Footer: "→ `<dialog>`; close button, Escape, and backdrop click close it; sized as large as the viewport allows."
  - Tag it `(O8)`.
- `− «component» ScrubbingPlayer` (client)
  - Members: `video: Video`, `initialTime: number`, `initiallyPaused: boolean`.
  - Footer: "→ `<video>` + play/pause + range-input scrubber."
  - renders `ControlButton` and `ProgressTrack`.
  - calls `useConditionalPlayback`, `useEveryAnimationFrame`, `getProgressFraction`, and `showProgress`.

### `src/app/work/atoms.tsx`

- `«component» Caption` — `children` → `<figcaption>` (centered, small, muted).
- `«component» Eyebrow` — `icon?`, `children` → small uppercase label.

Ghost nodes: `Paragraph` and `ClientLogo`.

### `src/app/work/controls.tsx` (unchanged)

- `ControlButton`
- `FloatingPlaybackButton` and `FloatingExpandButton` — both footed "Requires an ancestor `group/player`."
- `ProgressTrack`
- `ProgressTracks` and `ProgressSteps` — each renders `ProgressTrack` ×n.
- `− FLOATING_BUTTON_CLASS_NAMES` — `styles with` the two floating buttons.

### `src/app/work/playback.ts`

- `«function» play(video)`
- `«hook» usePlaybackState(ref, suspended = false)` → `{ paused, playing, setPaused }`. calls `useInView` and `usePrefersReducedMotion`.
- `«hook» useConditionalPlayback(ref, playing)` — calls `play`.
- `«function» getProgressFraction(video)` → `number | null`.
- `«function» showProgress(root, fraction)` — draw a **CSS var** edge to `ProgressTrack`.
- `«hook» useCarousel(ref, items, itemDuration, suspended = false)` — was `useTimedCarousel` + `useVideoCarousel`.
  - Returns `{ currentItemIndex, paused, setPaused, showItem, videoRefs }`.
  - Tag it "signature provisional".
  - calls `usePlaybackState`, `play`, `useEveryAnimationFrame`, `getProgressFraction`, and `showProgress`.

Ghost frame `src/hooks/`: `useEveryAnimationFrame`, `useInView`, `usePrefersReducedMotion`.

### `src/app/work/devices.ts`

- `«constant» WINDOW_CLASS_NAMES`
- `«constant» PORTRAIT_FRAME_WIDTH_CLASS_NAMES: Record<"phone" | "watch", string>` — phone `max-w-80`, watch `max-w-96`.
- `«constant» SCREEN_WIDTHS: Record<Device, number>` (new; name provisional) — phone 412, window ?, watch ?. Tag it `(O6)`.

`styles with` edges go to `DeviceFrame`, `CarouselBody`, and `PictureBody`.

### `src/app/work/sections.tsx`

- `«component» FeatureShowcase` — `feature: Feature`, `paired?: boolean = false`, `reversed?: boolean = false` → `<article>`. renders `Figure` ×n (for `visuals` and `asideVisuals`). Its three layouts are shown in Panel C.
- `«component» FeatureGroupShowcase` — `group: FeatureGroup` → ghost `Subsection`. renders `FeatureShowcase` ×n.

### Route illustrations

Draw two frames: `vibrant-grants/illustrations.tsx` and `rendezvous-and-meet-cute/illustrations.tsx`. Inside, draw compact nodes (name, "was" badge, and footer only). Footer for every node: "data and AT text stay in this file." Draw one bundled **renders** edge from the custom branch of `FigureProps` (labeled `children`) to each frame.

- **VG:**
  - `SplitPicture` (was V6, tag `O12`)
  - `PageFan` (was V7)
  - `StakeholderDiagram` (was V9)
  - `ReceiptComparison` (was V10), with a private `− ReceiptCard` that renders `Card`
- **R&MC:**
  - `NearbyIllustration` (was V11)
  - `RetentionChart` (was V12), which renders `Card`
  - `ConnectionStaircase` (was V13)
  - `FirstDateTimelines` (was V14, tag `O12`)
  - `CapabilityTable` (was V15), which renders `Card` `[variant]`

Also draw one `«inline»` node in the R&MC page frame: **Hesitation chat bubbles** (was V16, tag `O15`), rendered through the custom branch.

## Panel B — Instances

Draw two vertical swimlanes side by side, one per page, titled with its route. Each lane is a column of **instance cards** in page order, grouped under the section labels below. Section labels are plain gray text.

Each card shows:

1. the tint of the body family it renders through (the custom branch uses the route-illustration tint);
2. the `kind` in monospace (or `custom › Name` for the custom branch);
3. the data in monospace, with item counts;
4. a caption chip: `asset caption`, `item captions`, `own caption`, `noCaption`, `attribution`, or `no caption`;
5. flag chips where listed: `expandable`, `width: …`, `label captions`, `visuals`, `asideVisuals`, `paired`;
6. a `was V#` badge.

Do **not** draw edges back to Panel A; the tint and the `kind` do that job.

### Lane 1: `/work/vibrant-grants`

- **Header**
  - `carousel` · 6 window-video items from `VIDEOS` · item captions · `expandable` · was V29
- **The Client**
  - `picture` · `PICTURES.nsrTeam` · no caption · was V1
  - `cards` · `SERVICES` (3) · `columns: 3` · no caption · was V18
- **The Opportunity**
  - `picture` · `PICTURES.dataFlowModel` · asset caption · `width: medium` · was V1
- **Our Strategy**
  - `custom › StakeholderDiagram` · no caption · `width: small` · was V9
- **Strategy › System Mapping**
  - `group` of 2 `picture`s · `systemMappingFigurines`, `systemMappingInProgress` · asset captions · was V1 ×2
- **Strategy › Field Work and SSIs**
  - `carousel` · 5 picture items (`CLIENT_NON_PROFIT_PHOTOS`) · item captions (linked) · `width: large` · was V23
- **Strategy › Card Sorting and Usability Testing**
  - `group` of 2 `picture`s · `dendrogram` (has `expanded`), `usabilityTesting` · asset captions · both `expandable` · was V1 ×2
- **Insights**
  - `custom › SplitPicture` · no caption · was V6
  - `custom › PageFan` · own caption (`GRANT_OPPORTUNITY_CAPTION`) · was V7 + V33
  - `custom › ReceiptComparison` · no caption · was V10
- **Solution › Find Relevant Grants**
  - `picture` · `ingestionMechanism` · no caption · `width: small` · `visuals` · was V3
  - `video` · `VIDEOS.search` · `noCaption` · `visuals` · was V28
- **Solution › Weave Data into Applications**
  - `video` ×3 · `VIDEOS.sources` (`noCaption`), `VIDEOS.analysis` (`noCaption`), `VIDEOS.noWriting` · `visuals` · was V28
- **Solution › Prove Impact in Reports**
  - `video` · `VIDEOS.conversation` · `noCaption` · `visuals` · was V28
- **Our Impact**
  - `testimonials` · 4 quotes · was V20
  - `testimonials` · 1 featured quote · attribution (includes the client logo) · was V22
  - `callout` · `{ icon: Award, body }` · was V19

### Lane 2: `/work/rendezvous-and-meet-cute`

- **Header**
  - `carousel` · 5 phone-video items from `VIDEOS` · item captions · was V30
- **The Opportunity**
  - `custom › NearbyIllustration` · no caption · was V11
  - `callout` · `GUIDING_QUESTION` · was V21
- **Approach › Reframe the Challenge**
  - `custom › Hesitation bubbles` · own caption (`HESITATIONS_CAPTION`) · was V16 + V33
- **Approach › Principles**
  - `cards` · `DESIGN_PRINCIPLES` (4) · `columns: 2` · own caption (`DESIGN_PRINCIPLES_CAPTION`) · was V17 + V33
- **Approach › Outcomes**
  - `carousel` · 6 picture items (`USER_FLOWS`) · own caption (`USER_FLOWS_CAPTION`) · `itemDuration: 10000` · `expandable` · was V24
- **Approach › Design System**
  - `picture` · `componentsLockup` · asset caption · `expandable` · was V1
- **Insights**
  - `custom › RetentionChart` · own caption · was V12 + V33
  - `custom › ConnectionStaircase` · own caption · was V13 + V33
  - `custom › FirstDateTimelines` · no caption · was V14
- **Solution › Ask to Swap Locations** (`paired`)
  - two features, each with `video` (`noCaption`) in `visuals` · `senderPremiumRendezvous`, `senderPremiumMeetCute` · was V28
- **Solution › Answer in a Heartbeat** (`paired`)
  - two features, each with `picture` (phone crop) + `video` (`noCaption`) in `visuals` · `receivedRendezvousRequest` + `receiverRendezvous`; `receivedMeetCuteRequest` + `receiverMeetCute` · was V3 + V28
- **Solution › Stay on Top of Every Swap**
  - `group` · `label captions` · 2 phone-crop `picture`s (`swapActive`, `swapEndedEarly`) · asset captions · `visuals` · was V4
  - `picture` · `swapStatuses` (with `compact`) · no caption · `visuals` · was V8 + V32
- **Solution › Meet Up From Your Wrist**
  - `carousel` · 2 watch-video items · item captions · `asideVisuals` · was V31
  - `picture` (phone crop) `almostThereCheckWatch` in `visuals` + `video` `watchReceiverHelpMeFind` in `asideVisuals` · was V3 + V28
- **Solution › Responsible Service Design**
  - `custom › CapabilityTable` · no caption · `visuals` · was V15 + V32
  - `picture` (phone crop) `nearbyUpsell` in `visuals` + `video` `senderFree` in `asideVisuals` · was V3 + V28
- **Reception**
  - `testimonials` · 1 featured quote · attribution (name + title) · was V22
  - `testimonials` · 4 quotes · was V20

## Panel C — `Figure` dispatch

Lay this panel out in three sections.

### 1. Dispatch

Lay this section out left to right:

1. `Visual` data, from three sources: page JSX (`<Figure kind=… />`), `Feature.visuals` / `asideVisuals`, and `GroupBody.visuals` (recursive).
2. `FigureProps`, with its eight branches as separate boxes, each with a usage count across both pages:
   - `picture`: 15 (6 of them inside groups)
   - `video`: 11
   - `carousel`: 5
   - `group`: 3
   - `callout`: 2
   - `testimonials`: 4
   - `cards`: 2
   - custom: 10
3. A `switch (kind)` diamond inside `Figure`.
4. The body for each branch, with one **dispatches** edge per branch. The custom branch goes to `children` as is.

### 2. Caption and width resolution

Draw a small two-part table beside the dispatch.

**Caption source by kind:**

| Kind                      | Caption source                                                                                      |
| ------------------------- | --------------------------------------------------------------------------------------------------- |
| `picture`                 | `picture.caption` unless `noCaption`                                                                |
| `video`                   | `video.caption` unless `noCaption`                                                                  |
| `carousel`                | its own `caption` (hides item captions); else item captions in its controls; `noCaption` hides both |
| `cards`                   | its own `caption`                                                                                   |
| `group`                   | none (`O1`); each item's own                                                                        |
| `callout`, `testimonials` | none (a quote's attribution is part of its card)                                                    |
| custom                    | its own `caption`                                                                                   |

Add a note: "Asset-backed kinds can't override an asset's caption, only suppress it."

**Width presets:** `full` (728px column), `large` (576px), `medium` (448px), `small` (320px). Each preset sets a centered max-width and the `sizes` handed to the body. A `group` divides `sizes` by its column count. Device frames and device-scale pictures size themselves (`O7`).

### 3. Feature layout

Draw this section under the dispatch, as a three-way decision for `FeatureShowcase`:

- `paired` (from `FeatureGroup.paired`) → **subgrid**: the copy takes one row, and each visual takes its own row, aligned with the partner feature. Note: "`asideVisuals` can't exist here (type-enforced)."
- `!paired && no asideVisuals` → **stacked**: `visuals` beneath the copy.
- `!paired && asideVisuals` → **split**: copy plus `visuals` in one column, `asideVisuals` in the other. `reversed` (every other feature) swaps the sides.

Add a note: "No inference: `isPortrait()` is gone; authors place visuals explicitly."

## Panel D — Resolution map

### Resolution markers

Overlay numbered circular markers (①–⑭) in one accent color, matching the v1 diagram's markers. Fill each marker according to its status: **resolved** (filled), **partly** (half-filled), **kept** (outlined), and **open** (outlined and dashed). Anchor each marker to the node(s) listed. Where a marker applies to several nodes, repeat it on each.

Put a legend box on the right edge of the canvas. Give each number its v1 title, its status, and the one-line "How" below:

1. **Many caption channels**: resolved. Anchors: `Figure`, `Picture.caption`, `Video.caption`, `CarouselBody`. How: one rule. A caption is a property of the thing it captions, and `Figure` renders every caption.
2. **Uppercase label style written out three times**: partly. Anchors: `FigureProps` (`captionStyle`), `SplitPicture`, `FirstDateTimelines`. How: `captionStyle: "label"` covers groups; two illustrations keep their own labels (`O12`).
3. **Inconsistent `<figure>` semantics**: resolved. Anchor: `Figure`. How: every visual renders through `Figure`.
4. **Five ways to handle accessibility**: partly. Anchors: `Video.alt`, the route illustration frames. How: videos get an intrinsic `alt`; illustration strategies are unchanged (`O16`).
5. **Four rules for expandability**: resolved. Anchors: `PictureBody`, `VideoBody`, `CarouselBody`, `Lightbox`. How: every expandable body has an opt-in `expandable` prop and shares one `Lightbox`.
6. **`device` means two things**: resolved. Anchors: `Device`, `Picture.device`, `Video.device`. How: it always means "captured from this screen."
7. **Window shell duplicated**: resolved. Anchors: `DeviceFrame`, `Lightbox`, `Video.width/height`. How: carousels reuse `DeviceFrame`; the `Lightbox` sizes itself from the video's own dimensions.
8. **Sizing is set in scattered places**: resolved. Anchor: `− width presets`. How: four presets replace 10 hand-written `sizes` strings.
9. **Authored content stored in illustration files**: kept (by decision). Anchors: the route illustration frames, `Picture.compact`. How: illustration data stays in-file; the inline swap becomes `Picture.compact`.
10. **`FeatureMedia` covers only a subset of visuals**: resolved. Anchors: `Feature.visuals`, `FigureProps`. How: features take any `Visual`.
11. **Card recipe repeated by hand**: resolved. Anchor: `Card`. How: one card surface atom.
12. **Page-level duplication**: resolved. Anchors: `TestimonialsBody`, `Figure`. How: a `testimonials` kind; `Figure` owns the gap.
13. **Video labels from two sources**: resolved. Anchor: `Video.alt`. How: one intrinsic accessible name.
14. **Circular type import**: open. Anchor: the `Visual` → `Feature` edge. How: still a type-only cycle (`O13`).

### Open questions

Below the resolution legend, add a second legend titled **"Open questions"** listing each tag:

- **O1:** Should a group take a caption of its own?
- **O2:** Does a group's `captionStyle` override its items' values or only set a default? Do group items ignore their own `width`?
- **O3:** Carousel frame and fit: 4:3 cover (photos) vs. 16:9 contain with padding (diagrams). Derive it from the items or set it by prop?
- **O4:** Should window carousels' in-frame status bar and picture carousels' control row be unified? Also: standardize where progress bars sit for phone and watch players.
- **O5:** May one carousel mix devices, or pictures with videos?
- **O6:** The captured-screen width for window and watch (phone: 412px).
- **O7:** Should `width` be ignored, disallowed, or a cap for device-framed or device-scaled content?
- **O8:** `Lightbox` chrome: one card style for everything, or a window look for videos?
- **O9:** Callout shapes: an eyebrow above the text (Guiding Question) vs. a large icon beside it (Award).
- **O10:** Card tone inside accordions: an explicit `tone`, or derived from the host?
- **O11:** Card titles as headings (with a level) or not?
- **O12:** Should labels inside `SplitPicture` and `FirstDateTimelines` reuse the `"label"` style?
- **O13:** Accept the type-only cycle, or move `Feature` next to `FeatureShowcase`?
- **O15:** Hesitation bubbles: page JSX, an illustration, or a kind?
- **O16:** Accessibility conventions for illustrations: address now or defer?

(`O14`, whether `Figure` takes a `className`, has no node to anchor to. List it in the legend as "`Figure` takes no `className` (pending confirmation).")

## Removed box

Put a muted box titled **"Removed from v1"** near Panel A, listing each deleted piece with its v1 ID:

- `FeatureMedia` + `renderMedia()` (V3, V4, V28, V31, V32)
- `isPortrait()`
- `PhoneScreenCrop` (V5)
- `PHONE_SCREEN_CROP_SIZES`
- `HALF_WIDTH_SIZES`
- `Demo`
- `LinkCaptionedPicture`
- `ExpandedFigure` (V2)
- `ExpandedVideo` (V27)
- `LoopingVideo` (V25)
- `PhotoCarousel` (V23)
- `DiagramCarousel` (V24)
- `VideoCarousel` (V29)
- `DeviceVideoCarousel` (V30)
- `− StatusBar`
- `useTimedCarousel` + `useVideoCarousel` (merged into `useCarousel`)
- hand-built `<figure>` + `Caption` wrappers (V33)
- the testimonial grid markup (V20)
- the inline swap between two layouts (V8)

## Out-of-scope box

Put a small, muted box in a corner titled **"Not visuals (deliberately omitted)"**, listing:

- **UI images:** `ClientLogo` and the team portraits.
- **Headings and copy:** `Paragraph` and `InsightHero`.
- **Sections that host visuals:** `Section`, `Subsection`, `ActivityAccordionItem`, `AdditionalActivities`, and the `FeatureShowcase` copy.
- **Header metadata:** `CaseStudySummary`.
- **Navigation:** `TableOfContents`.

## Layout and style

- Match the v1 diagram's look: white or very light background, thin 1px strokes, a sans-serif face for prose and labels, a monospace face for identifiers, and light family tints.
- Suggested arrangement:
  - Panel A spans the top two-thirds of the canvas.
  - Panels B and C share the bottom third (B on the left, wider; C on the right).
  - The notation key sits in the top-left corner.
  - The Panel D legends run down the right edge.
  - The Removed and out-of-scope boxes sit in the bottom-right corner.
- Route edges orthogonally, bundle `calls` edges, and keep crossings to a minimum.
- Make sure the canvas works both zoomed out (panels, families, and markers legible) and zoomed in (every member readable).

## Completeness checklist

Before finishing, confirm that:

- [ ] Every node, member, default, footer, and tag listed in Panel A is present and spelled verbatim, with its "was" badge.
- [ ] Every edge listed in Panel A is drawn, and no others are.
- [ ] All eight `FigureProps` branches appear in Panels A and C, with their counts.
- [ ] Panel B lists every instance in the given order, with the correct `kind`, data, caption chip, flags, and "was" badges.
- [ ] Panel C includes the caption table, the width presets, and the three-way feature layout.
- [ ] All 14 resolution markers are placed with the right status, and every open-question tag appears in the legend.
- [ ] The Removed, out-of-scope, and notation keys are present.
