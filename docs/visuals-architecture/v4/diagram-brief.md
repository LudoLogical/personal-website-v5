# Brief: Architecture diagram of case study visuals (v4)

> **Note:** On 2026-12-12, a refactoring overhaul moved everything that this document places in `src/app/work/` to `src/components/`, `src/hooks/`, and `src/utils/`, and merged `FloatingPlaybackButton` and `FloatingExpandButton` into `FloatingButton`. This document still names the old files. On 2026-12-13, the resume refactoring overhaul merged `ClientLogo` into `OrgLogo`.

## What to make

Make **one large, landscape canvas** that diagrams the architecture of the visuals in the two case study pages of a personal portfolio website (Next.js, React, Tailwind CSS, daisyUI). Draw it in a UML-esque style.

The diagram is an **authoritative reference**: it shows how the system is built, not how it came to be. Don't depict history, alternatives, decisions, or comparisons with any earlier design.

The readers are the site's author, an experienced UX engineer, and an AI coding agent. Both will use the diagram as the reference for implementing and maintaining the system. It should read at a glance from a distance and stay exact when zoomed in.

The canvas has three panels plus two boxes:

- **Panel A — Structure:** a class-style diagram of the types, components, hooks, functions, and constants listed below, grouped by source file, with their members and relationships.
- **Panel B — Instances:** every visual on each of the two pages, in page order, as the data that describes it.
- **Panel C — `Figure` dispatch and rules:** how one `Figure` component turns a `Visual` (its props, also used as data) into a rendered visual, how it resolves captions, outer elements, and widths, how carousels caption their items, how features lay out their visuals, and the rules that hold throughout.
- **Notation key:** explains every node style, edge style, chip, and tag you use.
- **Out-of-scope box:** a small, muted list of things deliberately left out.

This brief is your only source. Draw exactly the nodes, members, and edges listed here. Don't invent, rename, merge, or omit any of them. Where this brief is silent, leave the detail out rather than guess. Every identifier in code font is a real code identifier: render it verbatim in a monospace face.

## Background

- The site has two case studies, at the routes `/work/vibrant-grants` (called **VG** below) and `/work/rendezvous-and-meet-cute` (called **R&MC**). Shared case study code lives in `src/app/work/`. Each route folder holds a `page.tsx` (the page), a `content.tsx` (authored copy that isn't part of an illustration), and an `illustrations.tsx` (route-specific illustrations, together with all of their own copy, data, and accessibility text).
- A **visual** is any piece of content that (1) is not a heading or a body paragraph and (2) would reasonably be expected to appear alongside one. The visuals include photos and diagrams, screen recordings in device frames, carousels, code-drawn illustrations and charts, card grids, callouts, and testimonials.
- The core ideas of the design:
  1. Every visual renders through one `Figure` component, which owns the outer element, the caption, the gap between the body and the caption, and the width.
  2. `Figure` dispatches on a `kind` prop to a **body** component, which owns the content and interaction.
  3. `Figure`'s props double as data (`Visual`), so pages and content files describe visuals the same way.
  4. A caption is a property of the thing it captions. An asset (a picture or video) carries its own caption, which a placement can suppress but not replace. A collection that a caption describes as a whole (a carousel or a card grid) takes the caption itself; a carousel's own caption replaces its items' captions.
  5. A visual is a `<figure>` iff it has a caption. Otherwise, it's a `<div>`. So no `<figure>` lacks an accessible name.

## Notation

### Nodes

Draw each node as a UML-style class box with three compartments:

1. **Header:** the name, with a stereotype above it in guillemets (`«component»`).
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

A body component's members compartment is its props type (`PictureBodyProps`, `VideoBodyProps`, and so on). Only `CarouselBodyProps` gets a node of its own.

**Visibility:** exported nodes have a solid border. File-private nodes have a dashed border and a leading `−` before their names.

**Family color:** tint each node's header by the family it belongs to. Use a calm, clearly distinguishable palette that works on a white background, and show it in the notation key:

| Family                                                              | Members                                                                                                                                                                                         |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shell and dispatch                                                  | `Figure`, `FigureFrame`, `FigureProps` / `Visual`, `Width`, `DistributiveOmit`, `GroupItem`, `GroupBody`, `WIDTH_PRESETS`, `GROUP_COLUMNS_MIN_VIEWPORT_WIDTH`, `getSizes`, `PHONE_SCALED_SIZES` |
| Asset bodies                                                        | `PictureBody`, `ScaledImage`, `SplitPictureBody`, `VideoBody`, `CarouselBodyProps`, `CarouselBody` and its private parts, `DeviceFrame`                                                         |
| Text bodies                                                         | `Card`, `Tone`, `TONE_CLASS_NAMES`, `CalloutBody`, `QuoteCard`, `TestimonialsBody`, `CardsBody`                                                                                                 |
| Modal                                                               | `Lightbox`, `ScrubbingPlayer`                                                                                                                                                                   |
| Route illustrations                                                 | everything in the two `illustrations.tsx` files                                                                                                                                                 |
| Assets and content                                                  | asset types (`Picture`, `Video`, `Callout`, `CardItem`, `Quote`) and the two `content.tsx` nodes                                                                                                |
| Shared infrastructure (other types, controls, hooks, and constants) | neutral gray                                                                                                                                                                                    |

**Client components:** nodes that are client components (`PictureBody`, `SplitPictureBody`, `VideoBody`, `CarouselBody`, `Lightbox`, and `ScrubbingPlayer`) carry a small `client` tag in their header. (`SplitPictureBody` needs no state, but `pictures.tsx` is a `"use client"` module.)

**Supplied members:** a body's members that `Figure` supplies, rather than the visual's author, carry a small `«from Figure»` tag after their type. `FigureProps` leaves these members out of what authors can pass.

**Ghost nodes:** draw things outside the diagram's scope that a node connects to (`next/image` `Image`, `Paragraph`, `ClientLogo`, `Subsection`, `Heading`, `LucideIcon`, and the `src/hooks/` hooks) as small, unfilled, gray boxes.

### Edges

| Edge            | Style                                                                  | Meaning                                                                                                                           |
| --------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **renders**     | solid line, filled arrowhead                                           | The source renders the target. Label it with a condition in brackets (`[if expandable]`) and/or a multiplicity (`×n`) where given |
| **opens**       | dashed line, filled arrowhead, labeled `opens`                         | The source mounts the target on demand (a modal, or a component that renders one)                                                 |
| **calls**       | thin solid line, open arrowhead                                        | The source calls the target hook or function. Label it with notable arguments where given                                         |
| **typed by**    | dotted line, open arrowhead, from the type to the consuming member     | A prop or field is typed as the source type. Label it with the member name                                                        |
| **derives**     | solid line, hollow triangular arrowhead                                | A type is derived from another (`Omit<…>`, `DistributiveOmit<…>`, `Extract<…>`, `Exclude<…>`, `&`). Label it with the operation   |
| **styles with** | thin gray dotted line, no arrowhead, from the constant to its consumer | The target reads the source constant                                                                                              |
| **imports**     | thin dashed gray line, open arrowhead, labeled with the imported name  | A route's `content.tsx` imports a name from its `illustrations.tsx`. Used only for the two such imports given below               |
| **CSS var**     | thin dashed line in a distinct color, labeled `--playback-progress`    | A value passed through a CSS custom property rather than props                                                                    |
| **dispatches**  | thick solid line, filled arrowhead                                     | `FigureFrame` (inside `Figure`) → a body for a given `kind`. Used in Panels A and C                                               |

Bundle parallel `calls` edges into shared trunks wherever that reduces crossings.

## Panel A — Structure

Draw each source file as a **package frame** labeled with its path. Arrange the frames in roughly left-to-right layers, using this order as a guide; the exact layout is up to you:

1. **Assets and content:** `types.ts`, then the two `content.tsx` files as one small node each.
2. **Shell:** `figures.tsx`.
3. **Bodies:** `pictures.tsx`, `videos.tsx`, `carousels.tsx`, and `cards.tsx`, with the two `illustrations.tsx` frames below them.
4. **Shared parts:** `dialogs.tsx`, `atoms.tsx`, `controls.tsx`, and `devices.tsx`.
5. **Infrastructure:** `playback.ts`, plus a ghost frame for `src/hooks/`.

Put `sections.tsx` (the feature layout) at the far left, beside the content nodes, since it consumes `Visual` data.

### `src/app/work/types.ts`

- `«type» Device` = `"window" | "phone" | "watch"`. Footer: "The screen an asset was captured from."
- `«type» Picture`
  - `src: string`
  - `alt: string`
  - `width: number`
  - `height: number`
  - `device?: "phone"` — note: "part of a phone's screen, drawn at a phone's scale"
  - `caption?: ReactNode` — note: "the default caption"
  - `expanded?: Picture` — note: "a detail variant, shown in the `Lightbox`"
  - `compact?: Picture` — note: "shown when the container is narrower than `width`"

  Draw two `typed by` self-edges, labeled `expanded` and `compact`.

- `«type» Video<D extends Device = Device>`
  - `src: string`
  - `alt: string` — note: "its accessible name everywhere"
  - `width: number` — note: "display size, after any non-square pixels; with `height`, sets the aspect ratio of the screen of its `DeviceFrame`"
  - `height: number`
  - `device: D`
  - `caption?: ReactNode`

  Footer: "Generic so that the types can require one device per carousel and allow `width` only on window videos." Draw a `typed by` edge from `Device` to the type parameter `D`.

- `«type» Callout` — a union. Draw two sub-compartments:
  - `kind: "eyebrow"` → `heading: string`, `icon?: LucideIcon`, `body: ReactNode`. Note: "an eyebrow (icon + heading) above plain text."
  - `kind: "mark"` → `icon: LucideIcon`, `body: ReactNode`. Note: "a large icon beside a paragraph, no heading."
- `«type» CardItem`
  - `icon?: LucideIcon`
  - `title: string`
  - `body: ReactNode`
- `«type» Quote`
  - `text: string`
  - `attribution?: { name: string; href: string; title: string; mark?: ReactNode }` — note: "`mark` (e.g., a `ClientLogo`) sits to the left of the name and title"
  - `featured?: boolean`
- `«type» Feature`
  - `eyebrow?: string`
  - `headline: string`
  - `description: ReactNode`
  - `visuals?: Visual[]` — note: "beneath the copy (with `asideVisuals` beside both)"
  - `asideVisuals?: Visual[]` — note: "the other column of the split layout"
- `«type» FeatureGroup` — a union. Draw two sub-compartments:
  - `paired: true` → `features: Omit<Feature, "asideVisuals">[]`. Draw a `derives` edge from `Feature`, labeled `Omit<asideVisuals>`.
  - `paired?: false` → `features: Feature[]`

  Both share `heading: Heading` (ghost).

Draw a `typed by` edge from `Visual` (in `figures.tsx`) to `Feature.visuals` and `Feature.asideVisuals`. Label it `import type` to show that `types.ts` imports `Visual` from `figures.tsx` as a type only, since the two modules import each other's types.

### Content nodes

Draw one small `«constant»` node per route, labeled with the file path and listing the data it holds:

- **VG `content.tsx`:**
  - `PICTURES`
  - `VIDEOS`
  - the carousel lists: `HEADER_VIDEOS` and `CLIENT_NON_PROFIT_PHOTOS`
  - `SERVICES` (`CardItem[]`)
  - the testimonials: `ACCEPTANCE_TESTING_TESTIMONIALS` (`Quote[]`) and `EXECUTIVE_DIRECTOR_TESTIMONIAL` (`Quote`)
  - `PARTIAL_FUNDING_CALLOUT` (`Callout`)
  - captions for custom visuals: `GRANT_OPPORTUNITY_CAPTION`
  - `FEATURE_GROUPS`
- **R&MC `content.tsx`:**
  - `PICTURES`
  - `VIDEOS`
  - the carousel lists: `HEADER_VIDEOS`, `WATCH_VIDEOS`, and `USER_FLOWS` (`Picture[]`)
  - `GUIDING_QUESTION` (`Callout`)
  - `DESIGN_PRINCIPLES` (`CardItem[]`)
  - the testimonials: `FEATURED_INSTRUCTOR_TESTIMONIAL` (`Quote`) and `INSTRUCTOR_TESTIMONIALS` (`Quote[]`)
  - captions: `USER_FLOWS_CAPTION`, `DESIGN_PRINCIPLES_CAPTION`, `HESITATIONS_CAPTION`, `RETENTION_CAPTION`, and `CONNECTION_STAIRCASE_CAPTION`
  - `FEATURE_GROUPS`

Footer for both nodes: "`PICTURES` and `VIDEOS` use `satisfies`, so each asset's `device` keeps its literal type."

Draw two **imports** edges, and put one note beside them: "Imports flow only from `illustrations.tsx` to `content.tsx`, never back."

- From `NUM_GRANT_OPPORTUNITY_PAGES` (in the VG `illustrations.tsx` frame) to the VG node, labeled `NUM_GRANT_OPPORTUNITY_PAGES` (`GRANT_OPPORTUNITY_CAPTION` states the page count).
- From `CapabilityTable` (in the R&MC `illustrations.tsx` frame) to the R&MC node, labeled `CapabilityTable` (JSX in `FEATURE_GROUPS`).

Draw `typed by` edges from `Picture`, `Video`, `Callout`, `CardItem`, `Quote`, and `FeatureGroup` into these nodes, bundled into one trunk.

### `src/app/work/figures.tsx`

- `− «type» Width` = `"full" | "large" | "medium" | "small"`.
- `«type» FigureProps`, with an alias line `Visual = FigureProps`. Draw it as one box: a shared compartment, then thirteen `«branch»` sub-compartments, grouped visually by `kind`.
  - Shared: `captionStyle?: "caption" | "label" = "caption"`
  - The branches. Each one's `width` member is either `width?: Width = "full"` (the body fills its `Figure`) or `width?: never` (the body sizes itself from its device):
    1. `kind: "picture"` · `picture: Picture & { device?: never }` · `noCaption?: boolean` · `width?: Width`
    2. `kind: "picture"` · `picture: Picture & { device: "phone" }` · `noCaption?: boolean` · `width?: never`
    3. `kind: "split-picture"` · `left: Picture` · `right: Picture` · `noCaption?: boolean` · `width?: Width`
    4. `kind: "video"` · `video: Video<"window">` · `noCaption?: boolean` · `width?: Width`
    5. `kind: "video"` · `video: Video<"phone" | "watch">` · `noCaption?: boolean` · `expandable?: never` · `width?: never`
    6. `kind: "carousel"` · `pictures: Picture[]` · `width?: Width`
    7. `kind: "carousel"` · `videos: Video<"window">[]` · `width?: Width`
    8. `kind: "carousel"` · `videos: Video<"phone">[] | Video<"watch">[]` · `expandable?: never` · `width?: never`
    9. `kind: "group"` · `width?: Width`. Note: "no caption, since its items have their own."
    10. `kind: "callout"` · `width?: Width`
    11. `kind: "testimonials"` · `width?: Width`
    12. `kind: "cards"` · `caption?: ReactNode` · `width?: Width`
    13. `kind?: never` · `caption?: ReactNode` · `children: ReactNode` · `width?: Width`. Label this one "custom".

  Put one note on the whole box: "Each branch is a `Sized<…>` (which adds `width?: Width`) or a `SelfSized<…>` (which adds `width?: never`), and also takes the rest of its body's props." Put one note across branches 6–8: "Each also takes a `CarouselCaption`: `{ caption?: ReactNode; noCaption?: never } | { caption?: never; noCaption?: boolean }`. So a carousel takes `caption`, `noCaption`, or neither." Put one on branch 3: "`left` and `right` both have captions, or neither does."

  Draw a `derives` edge from each body's props (its members compartment) into its branch or branches, labeled with the operation:
  - `PictureBody` → branches 1–2, `Omit<sizes>`
  - `SplitPictureBody` → branch 3, `DistributiveOmit<sizes>`
  - `VideoBody` → branch 4, `Extract<window>`, and branch 5, `Extract<phone | watch>`
  - `CarouselBodyProps` → branches 6–8, `Omit<Extract<…>, noCaption | sizes>`, one `Extract` per branch (pictures, window videos, and phone or watch videos)
  - `GroupBody` → branch 9, `Omit<width | captionStyle>`
  - `CalloutBody` → branch 10, `TestimonialsBody` → branch 11, and `CardsBody` → branch 12, each labeled `&`

  Draw a `typed by` edge from `Width` into the branches with `width?: Width`, bundled.

- `«component» Figure` — member: `visual: FigureProps` (its whole props object).
  - Footer: "→ `FigureFrame`, with its props as the `visual`. Takes no `className`. Server component."
  - renders `− FigureFrame`.
- `− «component» FigureFrame` — members: `visual: Visual`, `group?: { width: Width; captionStyle: "caption" | "label"; align: "center" | "start"; numColumns: number }` (note: "given iff a `GroupBody` renders it").
  - Footer: "→ `<figure>` iff it renders a caption, else `<div>`. Owns caption resolution and markup, the 24px (`gap-6`) gap between the body and the caption, the width preset (a centered max-width and the `sizes` it hands its body), and dispatch on `kind`. Passes a carousel `noCaption` when the carousel has its own `caption`. Given `group`, it takes its width and `captionStyle` from the group, aligns its body by the group's `align`, spans the group's two subgrid rows, and divides `sizes` by `numColumns`."
  - **dispatches** to `PictureBody`, `SplitPictureBody`, `VideoBody`, `CarouselBody`, `GroupBody`, `CalloutBody`, `TestimonialsBody`, `CardsBody`, and (for the custom branch) a ghost `children` box.
  - renders `Caption` `[captionStyle = "caption"]` and `Eyebrow` `[captionStyle = "label", as = "figcaption"]`.
  - calls `getSizes`.
  - `styles with` `− WIDTH_PRESETS` (for the max-width) and `− PHONE_SCALED_SIZES` (for a phone-scaled picture's `sizes`).
- `− «constant» WIDTH_PRESETS: Record<Width, { className?: string; columnWidth: number; minViewportWidth: number }>`. Note: "`columnWidth`: the width, in pixels, of the column it spans on wide viewports. `minViewportWidth`: the narrowest viewport, in pixels, at which it spans that column."
  - `full`: no class (fills the content column), `columnWidth` 728, `minViewportWidth` 1024
  - `large`: `max-w-xl`, 576, 624
  - `medium`: `max-w-md`, 448, 496
  - `small`: `max-w-xs`, 320, 368
- `− «constant» GROUP_COLUMNS_MIN_VIEWPORT_WIDTH = 640` — note: "`sm`, from which a group lays its items side by side."
- `− «function» getSizes(width: Width, numColumns = 1)` → `string`. Footer: "The `sizes` of the images in a `Figure` of `width`, or in one of the `numColumns` columns of a group of that `width`." `styles with` edges from `WIDTH_PRESETS` and `GROUP_COLUMNS_MIN_VIEWPORT_WIDTH`.
- `− «constant» PHONE_SCALED_SIZES = "(min-width: 368px) 298px, 100vw"` — note: "the `sizes` of every phone-scaled picture, assuming a full-size phone frame's 298px screen."
- `− «type» DistributiveOmit<T, K>` — footer: "`Omit` applied to each member of a union separately."
- `− «type» GroupItem` = `DistributiveOmit<Exclude<Visual, { kind: "group" }>, "width" | "captionStyle">`. Draw `derives` edges from `FigureProps` (labeled `Exclude<group>`) and from `DistributiveOmit`. Footer: "Group items can't nest and can't set `width` or `captionStyle`; the group sets them."
- `«component» GroupBody`
  - Members: `visuals: GroupItem[]`, `align?: "center" | "start" = "center"`, `width: Width` `«from Figure»`, `captionStyle: "caption" | "label"` `«from Figure»`.
  - Footer: "→ subgrid of equally wide columns: bodies share a row (aligned by `align`), captions the next; stacked on narrow viewports. Forwards its `captionStyle` to every item; scales `sizes` by its column count."
  - renders `− FigureFrame` ×n `[grouped]` (a recursive edge back to `FigureFrame`).

### `src/app/work/pictures.tsx`

- `− «component» ScaledImage`
  - Members: `picture: Picture`, `sizes: string`, `compact?: boolean = false`, `children?: ReactNode`.
  - Footer: "→ the rounded `Image`, centered and no wider than `picture.width`; or, iff `picture.device`, drawn at the scale of a phone `DeviceFrame` in the same column. `children` (an expand button) are positioned over it."
  - renders `Image` (ghost).
  - `styles with` `PHONE_SCREEN_WIDTH` and `PORTRAIT_FRAME_WIDTH_CLASS_NAMES`.
- `«component» PictureBody` (client)
  - Members: `picture: Picture`, `expandable?: boolean = false`, `sizes: string` `«from Figure»`.
  - Footer: "Swaps in `picture.compact` whenever it's narrower than `picture.width`, via a container query in a `<style>` scoped by `useId()`. State: `expanded`."
  - renders `− ScaledImage` (×2 `[if compact]`: one for `picture`, one for `picture.compact`) and `FloatingExpandButton` `[if expandable]`.
  - opens `Lightbox`, labeled `picture.expanded ?? picture` (never padded).
- `«component» SplitPictureBody` (client)
  - Members: `left: Picture`, `right: Picture`, `noCaption?: boolean = false`, `sizes: string` `«from Figure»`. Note on `left` and `right`: "both captioned or neither, with matching intrinsic sizes."
  - Footer: "→ the left half of `left` and the right half of `right` as one rounded image. Their captions, unless `noCaption`, are plain `Eyebrow` labels centered beneath their halves. Exposed to ATs as two images, each with its own `alt`, then the captions."
  - renders `Image` ×2 (ghost) and `Eyebrow` ×2 `[if captioned, unless noCaption]`.

### `src/app/work/videos.tsx`

- `«component» VideoBody` (client)
  - Members: a union of two sub-compartments:
    - `video: Video<"window">`, `expandable?: boolean = false`
    - `video: Video<"phone" | "watch">`, `expandable?: never`
  - Footer: "→ `<video>` (muted, looping) in an `"interactive"`, tracked `DeviceFrame(video.device)`, whose screen takes its aspect ratio from `video.width / video.height`. A window's frame fills its container; a phone's or watch's is centered and capped. Plays while in view; paused by default under `prefers-reduced-motion`; accessible name `video.alt`. State: `timeWhenExpanded`."
  - renders `DeviceFrame` `[interactive, tracked]` and `FloatingExpandButton` `[if expandable]` (in the frame's `overlay`).
  - opens `ScrubbingPlayer` `[if expandable]`.
  - calls `usePlaybackState` (`suspended` while expanded), `useConditionalPlayback`, `useEveryAnimationFrame`, `getProgressFraction`, and `showProgress`.
  - `styles with` `PORTRAIT_FRAME_WIDTH_CLASS_NAMES` (phone and watch frames).

### `src/app/work/carousels.tsx`

- `«type» CarouselBodyProps` — a shared compartment, then a union of three sub-compartments (one per carousel branch of `FigureProps`):
  - Shared: `noCaption?: boolean` `«from Figure»` (note: "also set by `Figure` when the carousel has its own `caption`"), `sizes: string` `«from Figure»` (note: "used by pictures only")
  - **pictures:** `pictures: Picture[]`, `itemDuration?: number = 5000` (ms), `aspectRatio?: number = 16 / 9`, `paddingClassName?: string` (e.g., `"p-3 sm:p-5"`), `itemName?: string = "image"` (e.g., `"photo"`, `"diagram"`), `expandable?: boolean = false`
  - **window videos:** `videos: Video<"window">[]`, `expandable?: boolean = false`
  - **phone or watch videos:** `videos: Video<"phone">[] | Video<"watch">[]`, `expandable?: never`. Note: "one device per carousel."
  - One note across both video sub-compartments: "The picture-only members are `?: never`. The `videos` share one aspect ratio, which `videos[0]` sets for the `DeviceFrame`."
- `«component» CarouselBody` (client)
  - Member: `…props: CarouselBodyProps`.
  - Footer: "Current index, paused state, and progress come from `useCarousel`. Advance: videos when they end, pictures after `itemDuration`. Pictures sit in an `aspectRatio` frame: with no `paddingClassName`, `object-cover` on `bg-base-300`; with it, `object-contain` on `bg-base-100`. Controls by type: previous, next, and pause buttons for pictures; a status bar in the window for window videos; steps or tracks for phone and watch videos. Item captions are never `<figcaption>`s and follow the carousel caption rules (Panel C). Controls name items by `itemName` (pictures) or `video.alt` (videos). Expansion opens the current item (for a picture, its `expanded ?? picture`), padded iff the carousel is, and suspends the carousel until closed. State: `timeWhenExpanded`."
  - renders:
    - `Image` ×n `[pictures]`
    - `− CarouselControls` `[pictures]`
    - `Caption` ×n `[pictures, detached]`, stacked so that only the current one shows
    - `DeviceFrame` `[videos, interactive]`
    - a second, `"static"` `DeviceFrame` with every caption stacked in its footer, inside an `aria-hidden`, `invisible` `<div>`, which keeps the height steady as captions change `[window videos, unless noCaption or no video has a caption]`
    - `− CarouselVideos` `[videos]`
    - `− StatusBar` `[window videos]`, in each window `DeviceFrame`'s `footer`
    - `ProgressSteps` `[phone or watch videos, unless noCaption]` and `ProgressTracks` `[phone or watch videos]`
    - `FloatingExpandButton` `[if expandable]`
  - opens `Lightbox` `[pictures]` and `ScrubbingPlayer` `[window videos]`, each labeled "current item".
  - calls `useCarousel`.
  - `styles with` `PORTRAIT_FRAME_WIDTH_CLASS_NAMES` (phone and watch frames).
- `− «component» CarouselVideos` — stacked `<video>`s that crossfade; only the current and next videos preload.
- `− «component» StatusBar` — the window carousel's bar: the current item's caption beside (or, on narrow viewports, beneath) `ProgressTracks`; without a caption, the tracks fill the bar. renders `ProgressTracks`.
- `− «component» CarouselControls` — the picture carousel's row: previous, progress, next, and pause/resume. renders `ControlButton` ×3 and `ProgressTracks`.

### `src/app/work/cards.tsx`

- `− «type» Tone` = `"normal" | "inset"`. Footer: "`"normal"` for the page; `"inset"` for cards on a `bg-base-200` surface (e.g., an `ActivityAccordionItem`)."
- `− «constant» TONE_CLASS_NAMES: Record<Tone, string>` — `normal`: `bg-base-200`; `inset`: `bg-base-100`. `styles with` `Card`.
- `«component» Card` — `tone?: Tone = "normal"`, `flush?: boolean = false`, `className?`, `children`. Footer: "→ the card surface (border, background by `tone`, radius, and `p-5 sm:p-6` padding unless `flush`), its content in a column. Callers may override the padding through `className`."
- `«component» CalloutBody`
  - Members: `callout: Callout`, `tone?: Tone = "normal"`.
  - Footer: "`eyebrow` → an `Eyebrow` (icon + heading) above plain text; `mark` → a large icon beside a paragraph."
  - renders `Card`, `Eyebrow` `[kind = "eyebrow"]`, and `Paragraph` (ghost) `[kind = "mark"]`.
- `− «component» QuoteCard`
  - Members: `quote: Quote`, `tone: Tone`.
  - Footer: "→ a `Card` with a quotation mark above the quote. `featured` → larger text and a `border-primary/40` border. An attributed quote → a `<figure>` with its attribution (its `mark`, if any, beside the linked name and the title) as `<figcaption>`; any other → a bare `<blockquote>`."
  - renders `Card`.
- `«component» TestimonialsBody`
  - Members: `quotes: Quote[]`, `tone?: Tone = "normal"`.
  - Footer: "One quote → a single card; several → masonry columns (`columns-1 sm:columns-2`)."
  - renders `− QuoteCard` ×n.
- `«component» CardsBody`
  - Members: `cards: CardItem[]`, `columns?: 2 | 3`, `headingLevel?: 3 | 4 = 3`, `tone?: Tone = "normal"`.
  - Footer: "→ grid of equally tall cards (each in an `<li>`), each with an icon, a title (`<h3>` or `<h4>`, by `headingLevel`), and a body. Its caption is `Figure`'s."
  - renders `Card` ×n.

Draw `typed by` edges from `Tone` to the `tone` members, bundled.

### `src/app/work/dialogs.tsx`

- `«modal» Lightbox` (client)
  - Members: `label: string`, `device?: "window"`, `aspectRatio: number`, `controls?: ReactNode`, `onClose`, `children`.
  - Footer: "→ modal `<dialog>`, open on mount; its close button, Escape, and backdrop clicks close it. Its chrome is as large as the viewport allows at `aspectRatio`: a `"static"` `DeviceFrame` for a window video (`children` on its screen, `controls` in its `footer`, `aspectRatio` forwarded), or a card with a title bar for a picture (no `device`). The close button sits over the chrome, in a positioned wrapper, and reads "Close"."
  - renders `DeviceFrame` `[if device, static]`.
- `«component» ScrubbingPlayer` (client)
  - Members: `video: Video<"window">`, `initialTime: number`, `initiallyPaused: boolean`, `onClose`.
  - Footer: "→ a `Lightbox` (`device: "window"`, `aspectRatio` from `video.width / video.height`, labeled by `video.alt`) with the `<video>` as `children` and play/pause + a range-input scrubber as `controls`, which share its playback state. Starts at `initialTime` and loops."
  - renders `Lightbox`, `ControlButton`, and `ProgressTrack`.
  - calls `useConditionalPlayback`, `useEveryAnimationFrame`, `getProgressFraction`, and `showProgress`.

### `src/app/work/atoms.tsx`

- `«component» Caption`
  - Members: `detached?: boolean = false`, `className?`, `children`.
  - Footer: "→ centered, small, muted caption text with `text-box-trim`: a `<figcaption>`, or a `<p>` iff `detached` (for a caption that isn't a `<figure>`'s)."
- `«component» Eyebrow`
  - Members: `icon?: LucideIcon`, `as?: "dt" | "figcaption" | "h3" | "p" | "span" = "p"`, `highlighted?: boolean = false`, `large?: boolean = false`, `className?`, `children`.
  - Footer: "→ every small, bold, uppercase label, as the `as` element: a `<span>` displays as a block, and a `<figcaption>` is centered with `text-box-trim` (like `Caption`'s); `flex` only with an icon. Text `text-base-content/50`, or `text-primary` iff `highlighted`; icon `text-primary`. Font `text-xs`, or `text-sm` iff `large`."

Ghost nodes: `Paragraph` and `ClientLogo`.

### `src/app/work/controls.tsx`

- `ControlButton`
- `FloatingPlaybackButton` and `FloatingExpandButton` — both footed "Requires an ancestor `group/player`."
- `ProgressTrack` — footer: "fills by `--playback-progress` while `active`."
- `ProgressTracks` and `ProgressSteps` — each renders `ProgressTrack` ×n.
- `− FLOATING_BUTTON_CLASS_NAMES` — `styles with` the two floating buttons.

### `src/app/work/playback.ts`

- `«function» play(video)`
- `«hook» usePlaybackState(ref, suspended = false)` → `{ paused, playing, setPaused }`. calls `useInView` and `usePrefersReducedMotion`.
- `«hook» useConditionalPlayback(ref, playing)` — calls `play`.
- `«function» getProgressFraction(video)` → `number | null`.
- `«function» showProgress(root, fraction)` — draw a **CSS var** edge to `ProgressTrack`.
- `«hook» useCarousel(ref, numItems, itemDuration: number | null, suspended = false)` — note: "`itemDuration` is `null` for videos, which advance when each ends."
  - Returns `CarouselState`: `{ videoRefs, currentItemIndex, paused, setPaused, showItem }`.
  - calls `usePlaybackState`, `play`, `useEveryAnimationFrame`, `getProgressFraction`, and `showProgress`.

Ghost frame `src/hooks/`: `useEveryAnimationFrame`, `useInView`, `usePrefersReducedMotion`.

### `src/app/work/devices.tsx`

- `«component» DeviceFrame`
  - Members: a shared compartment, then a union of two sub-compartments:
    - Shared: `device: Device`, `aspectRatio: number` (note: "of the screen; each caller derives it from `video.width / video.height`"), `overlay?: ReactNode`, `footer?: ReactNode`, `ref?`, `className?`
    - `kind: "interactive"` → `label: string`, `paused: boolean`, `tracked?: boolean = false`, `onTogglePlayback`, `children: ReactNode`. Note: "inline players."
    - `kind: "static"` → `children?: ReactNode`. Note: "the `Lightbox`, and the window carousel's invisible copy."
  - Footer: "→ the device's frame (window mockup, phone mockup, or watch bezel) around a screen at `aspectRatio`: a play/pause `<button>` iff `"interactive"`, else a `<div>`; the screen and `overlay` sit in a `group/player`. `footer` sits where a `tracked` frame's track does (inside a window beneath its screen, or beneath any other frame), and beneath the track if there is one. The one shell for each device, used by videos, video carousels, and the `Lightbox`."
  - renders `FloatingPlaybackButton` `[interactive]` and `ProgressTrack` `[if tracked]`.
  - `styles with` `− FRAME_CLASS_NAMES`.
- `− «constant» FRAME_CLASS_NAMES: Record<Device, { root?; frame; bezel?; screen? }>`. Note: "no class depends on a video's size or aspect ratio; the phone's corners scale with its width alone (`cqw`), since its root and frame are size containers."
- `− «constant» WINDOW_CLASS_NAMES`
- `«constant» PORTRAIT_FRAME_WIDTH_CLASS_NAMES: Record<"phone" | "watch", string>` — phone `max-w-80` (a 320px frame), watch `max-w-96` (384px with its bezel).
- `«constant» PHONE_SCREEN_WIDTH = 412` — note: "the width, in pixels, of the phone screen in every recording, and thus of the source of every phone-scaled picture."

`styles with` edges: `WINDOW_CLASS_NAMES` → `FRAME_CLASS_NAMES`; `PORTRAIT_FRAME_WIDTH_CLASS_NAMES` → `VideoBody`, `CarouselBody`, and `ScaledImage` (each caps a phone or watch frame, or a phone-scaled picture, at its device's width); `PHONE_SCREEN_WIDTH` → `ScaledImage`.

### `src/app/work/sections.tsx`

- `«component» FeatureShowcase` — `feature: Feature`, `paired?: boolean = false`, `reversed?: boolean = false` → `<article>`. renders `Figure` ×n (`<Figure {...visual} />` for each of `visuals` and `asideVisuals`). Its three layouts are shown in Panel C.
- `«component» FeatureGroupShowcase` — `group: FeatureGroup` → ghost `Subsection`. renders `FeatureShowcase` ×n.

### Route illustrations

Draw two frames: `vibrant-grants/illustrations.tsx` and `rendezvous-and-meet-cute/illustrations.tsx`. Inside, draw compact nodes (name and footer only). Under each frame's title, write: "Each illustration owns its copy, data, and accessibility text." Draw one bundled **renders** edge from the custom branch of `FigureProps` (labeled `children`) to each frame.

- **VG:**
  - `«constant» NUM_GRANT_OPPORTUNITY_PAGES = 16` — exported; `styles with` `PageFan`.
  - `PageFan` — the 16 pages of a notice of funding opportunity, fanned out like playing cards. Takes no props: it builds its pages from `NUM_GRANT_OPPORTUNITY_PAGES` and owns its accessibility text.
  - `StakeholderDiagram` — nested circles of stakeholder groups.
  - `ReceiptComparison` — two receipts side by side, each a private `− ReceiptCard`, which renders `Card` `[own padding via className]`.
- **R&MC:**
  - `NearbyIllustration` — an abstract map of nearby people.
  - `RetentionChart` — a chart, with a screen-reader-only table. renders `Card` `[own padding via className]`.
  - `ConnectionStaircase` — a chat's top bar atop a staircase of steps.
  - `FirstDateTimelines` — two timelines whose labels are `Eyebrow`s, with "A helpful nudge" `highlighted`. renders `Eyebrow` ×2.
  - `CapabilityTable` — a table of capabilities. renders `Card` `[flush]`.
  - `HesitationBubbles` — chat bubbles of quoted hesitations, each beneath a badge that names its reason. `styles with` its private data, `− «constant» HESITATIONS`.

## Panel B — Instances

Draw two vertical swimlanes side by side, one per page, titled with its route. Each lane is a column of **instance cards** in page order, grouped under the section labels below, which are the pages' own headings (with `›` before a feature group's or an accordion item's heading). Section labels are plain gray text.

Each card shows:

1. the tint of the body family it renders through (the custom branch uses the route-illustration tint);
2. the `kind` in monospace (or `custom › Name` for the custom branch);
3. the data in monospace, with item counts;
4. a caption chip: `asset caption`, `item captions`, `own caption`, `in-body labels` (asset captions that the body renders as labels), `noCaption`, or `no caption`;
5. an outer-element chip: `<figure>` or `<div>`;
6. flag chips where listed (e.g., `expandable`, `width: medium`, `phone-scaled`, `label captions`, `align: start`, `tone: inset`, `visuals`, `asideVisuals`, `paired`).

Do **not** draw edges back to Panel A; the tint and the `kind` do that job.

### Lane 1: `/work/vibrant-grants`

- **Header**
  - `carousel` · `videos`: `HEADER_VIDEOS` (6 window videos) · item captions · `<div>` · `expandable`
- **The Client**
  - `picture` · `PICTURES.nsrTeam` · no caption · `<div>`
  - `cards` · `SERVICES` (3) · `columns: 3` · no caption · `<div>`
- **The Opportunity**
  - `picture` · `PICTURES.dataFlowModel` · asset caption · `<figure>` · `width: medium`
- **Our Strategy**
  - `custom › StakeholderDiagram` · no caption · `<div>` · `width: small`
- **Our Strategy › Participatory System Mapping**
  - `group` · 2 `picture`s (`systemMappingFigurines`, `systemMappingInProgress`) · each: asset caption, `<figure>` · group: `<div>`
- **Our Strategy › Field Work and Semi-Structured Interviews**
  - `carousel` · `pictures`: `CLIENT_NON_PROFIT_PHOTOS` (5) · item captions (linked) · `<div>` · `aspectRatio: 4 / 3` · `itemName: "photo"` · `width: large`
- **Our Strategy › Card Sorting and Usability Testing**
  - `group` · `align: start` · 2 `picture`s (`dendrogram`, which has `expanded`; `usabilityTesting`) · each: asset caption, `<figure>`, `expandable` · group: `<div>`
- **What We Learned**
  - `split-picture` · `PICTURES.communityOriented` + `PICTURES.dataDriven` · in-body labels · `<div>`
  - `custom › PageFan` · own caption (`GRANT_OPPORTUNITY_CAPTION`) · `<figure>`
  - `custom › ReceiptComparison` · no caption · `<div>`
- **Our Solution › Find Relevant Grants**
  - `picture` · `PICTURES.ingestionMechanism` · no caption · `<div>` · `width: small` · `visuals`
  - `video` · `VIDEOS.search` · `noCaption` · `<div>` · `expandable` · `visuals`
- **Our Solution › Weave Data into Applications**
  - `video` ×3 · `VIDEOS.sources` (`noCaption`), `VIDEOS.analysis` (`noCaption`), `VIDEOS.noWriting` (no caption) · `<div>` each · `expandable` each · `visuals`
- **Our Solution › Prove Impact in Reports**
  - `video` · `VIDEOS.conversation` · `noCaption` · `<div>` · `expandable` · `visuals`
- **Our Impact**
  - `testimonials` · `ACCEPTANCE_TESTING_TESTIMONIALS` (4 quotes) · no caption · `<div>`
  - `testimonials` · `[EXECUTIVE_DIRECTOR_TESTIMONIAL]` (1 `featured` quote, attributed; its `mark` is the client logo) · no caption · `<div>`
  - `callout` · `PARTIAL_FUNDING_CALLOUT` (`{ kind: "mark", icon: Award, body }`) · no caption · `<div>`

### Lane 2: `/work/rendezvous-and-meet-cute`

- **Header**
  - `carousel` · `videos`: `HEADER_VIDEOS` (5 phone videos) · item captions · `<div>`
- **The Opportunity**
  - `custom › NearbyIllustration` · no caption · `<div>`
  - `callout` · `GUIDING_QUESTION` (`kind: "eyebrow"`) · no caption · `<div>`
- **My Approach › Reframe the Challenge**
  - `custom › HesitationBubbles` · own caption (`HESITATIONS_CAPTION`) · `<figure>`
- **My Approach › Establish Design Principles**
  - `cards` · `DESIGN_PRINCIPLES` (4) · `columns: 2` · own caption (`DESIGN_PRINCIPLES_CAPTION`) · `<figure>` · `headingLevel: 4` · `tone: inset`
- **My Approach › Consider Every Outcome**
  - `carousel` · `pictures`: `USER_FLOWS` (6) · own caption (`USER_FLOWS_CAPTION`) · `<figure>` · `itemDuration: 10000` · `paddingClassName: "p-3 sm:p-5"` · `itemName: "diagram"` · `expandable`
- **My Approach › Replicate Bumble's Design System**
  - `picture` · `PICTURES.componentsLockup` · asset caption · `<figure>` · `expandable`
- **Key Insights**
  - `custom › RetentionChart` · own caption (`RETENTION_CAPTION`) · `<figure>`
  - `custom › ConnectionStaircase` · own caption (`CONNECTION_STAIRCASE_CAPTION`) · `<figure>`
  - `custom › FirstDateTimelines` · no caption · `<div>`
- **My Solution › Ask to Swap Locations** (`paired`)
  - two features, each with one `video` (`noCaption`, `<div>`) in `visuals` · `senderPremiumRendezvous`, `senderPremiumMeetCute`
- **My Solution › Answer in a Heartbeat** (`paired`)
  - two features, each with a `phone-scaled` `picture` (no caption, `<div>`) and a `video` (`noCaption`, `<div>`) in `visuals` · `receivedRendezvousRequest` + `receiverRendezvous`; `receivedMeetCuteRequest` + `receiverMeetCute`
- **My Solution › Stay on Top of Every Swap**
  - `group` · `label captions` · 2 `phone-scaled` `picture`s (`swapActive`, `swapEndedEarly`) · each: asset caption, `<figure>` · group: `<div>` · `visuals`
  - `picture` · `PICTURES.swapStatuses` (with `compact`) · no caption · `<div>` · `visuals`
- **My Solution › Meet Up From Your Wrist**
  - `carousel` · `videos`: `WATCH_VIDEOS` (2 watch videos) · item captions · `<div>` · `asideVisuals`
  - `phone-scaled` `picture` `almostThereCheckWatch` (no caption, `<div>`) in `visuals` + `video` `watchReceiverHelpMeFind` (no caption, `<div>`) in `asideVisuals`
- **My Solution › Responsible Service Design**
  - `custom › CapabilityTable` · no caption · `<div>` · `visuals`
  - `phone-scaled` `picture` `nearbyUpsell` (no caption, `<div>`) in `visuals` + `video` `senderFree` (no caption, `<div>`) in `asideVisuals`
- **Reception**
  - `testimonials` · `[FEATURED_INSTRUCTOR_TESTIMONIAL]` (1 `featured` quote, attributed with a name and title) · no caption · `<div>`
  - `testimonials` · `INSTRUCTOR_TESTIMONIALS` (4 quotes) · no caption · `<div>`

## Panel C — `Figure` dispatch and rules

Lay this panel out in four sections.

### 1. Dispatch

Lay this section out left to right:

1. `Visual` data, from three sources: page JSX (`<Figure kind=… />`), `Feature.visuals` / `asideVisuals`, and `GroupBody.visuals` (recursive, as `GroupItem`s).
2. `FigureProps`, with its thirteen branches as separate boxes, grouped by `kind`, each with its `width` marker (`Width` or `never`) and a usage count across both pages:
   - `picture` + `Width`: 9 (4 of them in groups)
   - `picture` + phone (`never`): 6 (2 of them in a group)
   - `split-picture` (`Width`): 1
   - `video` + window (`Width`): 5
   - `video` + phone or watch (`never`): 6
   - `carousel` + pictures (`Width`): 2
   - `carousel` + window videos (`Width`): 1
   - `carousel` + phone or watch videos (`never`): 2
   - `group`: 3
   - `callout`: 2
   - `testimonials`: 4
   - `cards`: 2
   - custom: 9
3. A `switch (kind)` diamond inside `Figure` (in its private `FigureFrame`).
4. The body for each `kind`, with one **dispatches** edge per `kind`. The custom branch goes to `children` as is.

### 2. Captions, outer elements, and widths

Draw these four small blocks beside the dispatch.

**Caption source and outer element by kind:**

| Kind            | Caption source                                                                                           | Outer element                                                                                    |
| --------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `picture`       | `picture.caption` unless `noCaption`                                                                     | `<figure>` iff captioned, else `<div>`                                                           |
| `video`         | `video.caption` unless `noCaption`                                                                       | `<figure>` iff captioned, else `<div>`                                                           |
| `split-picture` | none; `left.caption` and `right.caption`, unless `noCaption`, render inside the body as `Eyebrow` labels | `<div>`                                                                                          |
| `carousel`      | its own `caption`; otherwise, none (its items' captions sit in its controls; see **Carousel captions**)  | `<figure>` iff it has its own `caption`, else `<div>`                                            |
| `cards`         | its own `caption`                                                                                        | `<figure>` iff captioned, else `<div>`                                                           |
| `group`         | none; each item resolves its own                                                                         | `<div>`                                                                                          |
| `callout`       | none                                                                                                     | `<div>`                                                                                          |
| `testimonials`  | none                                                                                                     | `<div>`; inside it, attributed quotes are `<figure>`s, and unattributed ones are `<blockquote>`s |
| custom          | its own `caption`                                                                                        | `<figure>` iff captioned, else `<div>`                                                           |

Add three notes:

- "An asset's caption can be suppressed (`noCaption`) but never replaced by its placement."
- "`captionStyle: "caption"` → `Caption`; `captionStyle: "label"` → `<Eyebrow as="figcaption">`."
- "The gap between a body and its caption is 24px (`gap-6`) everywhere."

**Carousel captions** (a box with these four rules, numbered, then the closing line):

1. By default, a carousel's controls show the `caption` of the current `Picture` or `Video`, in a place set by its type: beneath the picture controls (a `<Caption detached>`), in a window's status bar, or in a phone or watch carousel's steps and beneath its tracks.
2. `noCaption` on its `Figure` hides those item captions.
3. A `caption` on its `Figure` replaces them with one caption for the whole carousel, which `Figure` renders and which stays the same whichever item is shown. `Figure` passes `noCaption` to the `CarouselBody` to hide the item captions.
4. An item without a `caption` leaves its caption's place blank, so that the layout doesn't change between items, with three exceptions: a window carousel's status bar drops its caption column for that item, and its tracks fill the bar; a phone or watch carousel's step falls back to the video's `alt`, so that every step is named; and a picture carousel none of whose pictures has a caption drops its caption row.

Closing line: "A carousel takes `caption`, `noCaption`, or neither, never both."

**Widths:**

- Presets: `full` (the content column, 728px from `lg` up), `large` (576px), `medium` (448px), `small` (320px). Each sets a centered max-width and the `sizes` handed to the body.
- `width` exists only on branches whose body fills its `Figure`. Phone and watch videos and carousels take their size from `PORTRAIT_FRAME_WIDTH_CLASS_NAMES`, and phone-scaled pictures from `PHONE_SCREEN_WIDTH` (with `PHONE_SCALED_SIZES` as their `sizes`), so that every device of one kind appears at one scale.
- A `group` owns its items' widths: its preset's `sizes`, divided by its column count.

**Framing:**

| Content                    | Frame                                                                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Picture                    | rounded, centered, no wider than its `width`; a phone-scaled picture at a phone frame's scale                                              |
| Picture carousel, unpadded | `aspectRatio` frame (default 16:9), `object-cover`, `bg-base-300`                                                                          |
| Picture carousel, padded   | `aspectRatio` frame, `paddingClassName`, `object-contain`, `bg-base-100`                                                                   |
| Video (any body)           | `DeviceFrame` for its `device`, its screen at `video.width / video.height`                                                                 |
| `Lightbox`                 | a `"static"` `DeviceFrame` for a window video; a card with a title bar for a picture, padded iff its carousel is (a lone picture never is) |

### 3. Feature layout

Draw this section under the dispatch, as a three-way decision for `FeatureShowcase`:

- `paired` (from `FeatureGroup.paired`) → **subgrid**: the copy takes one row, and each visual takes its own row, lined up with its partner feature's and centered in that row. Note: "`asideVisuals` can't exist here (enforced by the types)."
- `!paired && no asideVisuals` → **stacked**: `visuals` beneath the copy.
- `!paired && asideVisuals` → **split**: copy plus `visuals` in one column, `asideVisuals` in the other. `reversed` (every other feature) swaps the sides.

Add a note: "Authors place visuals explicitly; nothing is inferred from a visual's shape."

### 4. Rules

Draw a box titled **"Rules"** listing these invariants, one line each:

1. Every visual renders through `Figure`; bodies never render the outer element or the `Figure`'s caption.
2. A visual is a `<figure>` iff `Figure` renders a caption for it, so no `<figure>` lacks an accessible name. Only `Figure`, and an attributed quote, make a `<figure>`.
3. A caption belongs to what it captions: assets carry their own, and collections (carousels, card grids) and custom visuals take one directly.
4. `device` always means the screen an asset was captured from. Only phone pictures are drawn at device scale.
5. A carousel holds only pictures, or only videos of one device and one aspect ratio.
6. `DeviceFrame` is the one shell for each device, and each screen takes its aspect ratio from its video's `width / height`.
7. A video's accessible name is always its `alt`.
8. Expansion is opt-in per body (`expandable = false`) and always uses the one `Lightbox`. Only pictures and window videos can expand, alone or in carousels.
9. `width` exists only where it has an effect, and a group owns its items' layout.
10. Every small uppercase label is an `Eyebrow`.
11. Copy that's part of an illustration lives in `illustrations.tsx`; all other authored copy lives in `content.tsx`. Imports flow only from `illustrations.tsx` to `content.tsx`.

## Out-of-scope box

Put a small, muted box in a corner titled **"Not visuals (deliberately omitted)"**, listing:

- **UI images:** `ClientLogo` and the team portraits.
- **Headings and copy:** `Paragraph` and `InsightHero`.
- **Sections that host visuals:** `Section`, `Subsection`, `ActivityAccordionItem`, `AdditionalActivities`, and the `FeatureShowcase` copy.
- **Header metadata:** `CaseStudySummary`.
- **Navigation:** `TableOfContents`.

## Layout and style

- Use a white or very light background, thin 1px strokes, a sans-serif face for prose and labels, a monospace face for identifiers, and light family tints.
- Suggested arrangement:
  - Panel A spans the top two-thirds of the canvas.
  - Panels B and C share the bottom third (B on the left, wider; C on the right).
  - The notation key sits in the top-left corner.
  - The out-of-scope box sits in the bottom-right corner.
- Route edges orthogonally, bundle `calls` edges, and keep crossings to a minimum.
- Make sure the canvas works both zoomed out (panels and families legible) and zoomed in (every member readable).

## Completeness checklist

Before finishing, confirm that:

- [ ] Every node, member, default, footer, and tag (`client`, `«from Figure»`) listed in Panel A is present and spelled verbatim.
- [ ] Every edge listed in Panel A is drawn, and no others are.
- [ ] All thirteen `FigureProps` branches appear in Panels A and C, with their `width` markers and counts.
- [ ] Panel B lists every instance in the given order, under the given headings, with the correct `kind`, data, caption chip, outer-element chip, and flags.
- [ ] Panel C includes the dispatch, the caption table and its notes, the Carousel captions box, the widths and framing tables, the three-way feature layout, and the Rules box.
- [ ] The notation key and the out-of-scope box are present.
- [ ] Nothing depicts history, alternatives, decisions, or an earlier design.
