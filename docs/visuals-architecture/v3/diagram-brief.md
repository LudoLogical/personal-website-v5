# Brief: Architecture diagram of case study visuals (v3)

## What to make

Make **one large, landscape canvas** that diagrams the architecture of the visuals in the two case study pages of a personal portfolio website (Next.js, React, Tailwind CSS, daisyUI). Draw it in a UML-esque style.

The diagram is an **authoritative reference**: it shows how the system is built, not how it came to be. Don't depict history, alternatives, decisions, or comparisons with any earlier design.

The readers are the site's author, an experienced UX engineer, and an AI coding agent. Both will use the diagram as the reference for implementing and maintaining the system. It should read at a glance from a distance and stay exact when zoomed in.

The canvas has three panels plus two boxes:

- **Panel A — Structure:** a class-style diagram of every type, component, hook, and constant, grouped by source file, with their members and relationships.
- **Panel B — Instances:** every visual on each of the two pages, in page order, as the data that describes it.
- **Panel C — `Figure` dispatch and rules:** how one `Figure` component turns a `Visual` (its props, also used as data) into a rendered visual, how it resolves captions, outer elements, and widths, how features lay out their visuals, and the rules that hold throughout.
- **Notation key:** explains every node style, edge style, chip, and tag you use.
- **Out-of-scope box:** a small, muted list of things deliberately left out.

This brief is your only source. Draw exactly the nodes, members, and edges listed here. Don't invent, rename, merge, or omit any of them. Where this brief is silent, leave the detail out rather than guess. Every identifier in code font is a real code identifier: render it verbatim in a monospace face.

## Background

- The site has two case studies, at the routes `/work/vibrant-grants` (called **VG** below) and `/work/rendezvous-and-meet-cute` (called **R&MC**). Shared case study code lives in `src/app/work/`. Each route folder holds a `page.tsx` (the page), a `content.tsx` (authored copy that isn't part of an illustration), and an `illustrations.tsx` (route-specific illustrations, together with their own copy, data, and accessibility text).
- A **visual** is any piece of content that (1) is not a heading or a body paragraph and (2) would reasonably be expected to appear alongside one. The visuals include photos and diagrams, screen recordings in device frames, carousels, code-drawn illustrations and charts, card grids, callouts, and testimonials.
- The core ideas of the design:
  1. Every visual renders through one `Figure` component, which owns the outer element, the caption, and the width.
  2. `Figure` dispatches on a `kind` prop to a **body** component, which owns the content and interaction.
  3. `Figure`'s props double as data (`Visual`), so pages and content files describe visuals the same way.
  4. A caption is a property of the thing it captions. An asset (a picture or video) carries its own caption, which a placement can suppress but not replace. A collection that a caption describes as a whole (a carousel or a card grid) takes the caption itself.
  5. A visual is a `<figure>` iff it has a caption. Otherwise, it's a `<div>`.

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

**Visibility:** exported nodes have a solid border. File-private nodes have a dashed border and a leading `−` before their names.

**Family color:** tint each node's header by the family it belongs to. Use a calm, clearly distinguishable palette that works on a white background, and show it in the notation key:

| Family                                                    | Members                                                                                             |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Shell and dispatch                                        | `Figure`, `FigureFrame`, `FigureProps` / `Visual`, `Width`, `GroupBody`, `GroupItem`, width presets |
| Asset bodies                                              | `PictureBody`, `SplitPictureBody`, `VideoBody`, `CarouselBody` and its private parts, `DeviceFrame` |
| Text bodies                                               | `Card`, `Tone`, `CalloutBody`, `TestimonialsBody`, `CardsBody`                                      |
| Modal                                                     | `Lightbox`, `ScrubbingPlayer`                                                                       |
| Route illustrations                                       | everything in the two `illustrations.tsx` files                                                     |
| Assets and content                                        | asset types (`Picture`, `Video`, `Callout`, `CardItem`, `Quote`) and the two `content.tsx` nodes    |
| Shared infrastructure (types, controls, hooks, constants) | neutral gray                                                                                        |

**Client components:** nodes that are client components (`PictureBody`, `VideoBody`, `CarouselBody`, `Lightbox`, `ScrubbingPlayer`) carry a small `client` tag in their header.

**Ghost nodes:** draw things outside the diagram's scope that a node connects to (`next/image` `Image`, `Paragraph`, `ClientLogo`, `Subsection`, `Heading`, `LucideIcon`, and the `src/hooks/` hooks) as small, unfilled, gray boxes.

### Edges

| Edge            | Style                                                                  | Meaning                                                                                                                           |
| --------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **renders**     | solid line, filled arrowhead                                           | The source renders the target. Label it with a condition in brackets (`[if expandable]`) and/or a multiplicity (`×n`) where given |
| **opens**       | dashed line, filled arrowhead, labeled `opens`                         | The source mounts the target on demand (a modal, or a component that renders one)                                                 |
| **calls**       | thin solid line, open arrowhead                                        | The source calls the target hook or function. Label it with notable arguments where given                                         |
| **typed by**    | dotted line, open arrowhead, from the type to the consuming member     | A prop or field is typed as the source type. Label it with the member name                                                        |
| **derives**     | solid line, hollow triangular arrowhead                                | A type is derived from another (`Omit<…>`, `&`, `Exclude<…>`). Label it with the operation                                        |
| **styles with** | thin gray dotted line, no arrowhead, from the constant to its consumer | The target reads the source constant                                                                                              |
| **imports**     | thin dashed gray line, open arrowhead, labeled with the imported name  | The target module imports a constant from the source module. Used only where a `content.tsx` reads an illustration's data         |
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
  - `device?: "phone"` — note: "part of a phone's screen, drawn at a phone frame's scale"
  - `caption?: ReactNode`
  - `expanded?: Picture` — note: "detail variant, shown in the `Lightbox`"
  - `compact?: Picture` — note: "shown when the container is narrower than `width`"

  Draw two `typed by` self-edges, labeled `expanded` and `compact`.

- `«type» Video<D extends Device = Device>`
  - `src: string`
  - `alt: string` — note: "its accessible name everywhere"
  - `width: number`
  - `height: number`
  - `device: D`
  - `caption?: ReactNode`

  Draw a `typed by` edge from `Device` to the type parameter `D`.

- `«type» Callout` — a union. Draw two sub-compartments:
  - `kind: "eyebrow"` → `heading: string`, `icon?: LucideIcon`, `body: ReactNode`. Note: "an eyebrow (icon + heading) above plain text."
  - `kind: "mark"` → `icon: LucideIcon`, `body: ReactNode`. Note: "a large icon beside a paragraph."
- `«type» CardItem`
  - `icon?: LucideIcon`
  - `title: string`
  - `body: ReactNode`
- `«type» Quote`
  - `text: string`
  - `attribution?: { name: string; href: string; title: string; mark?: ReactNode }` — note: "`mark`: an image (e.g., a `ClientLogo`) to the left of the name and title"
  - `featured?: boolean`
- `«type» Feature`
  - `eyebrow?: string`
  - `headline: string`
  - `description: ReactNode`
  - `visuals?: Visual[]` — note: "beneath the copy, or beside it opposite `asideVisuals`"
  - `asideVisuals?: Visual[]` — note: "the other column of the split layout"
- `«type» FeatureGroup` — a union. Draw two sub-compartments:
  - `paired: true` → `features: Omit<Feature, "asideVisuals">[]`. Draw a `derives` edge from `Feature`, labeled `Omit<asideVisuals>`.
  - `paired?: false` → `features: Feature[]`

  Both share `heading: Heading` (ghost).

Draw a `typed by` edge from `Visual` (in `figures.tsx`) to `Feature.visuals` and `Feature.asideVisuals`. Label it `import type` to show that `types.ts` and `figures.tsx` import each other's types only.

### Content nodes

Draw one small `«constant»` node per route, labeled with the file path and listing the data it holds:

- **VG `content.tsx`:**
  - `PICTURES`
  - `VIDEOS`
  - the carousel lists (`CLIENT_NON_PROFIT_PHOTOS` and the header's videos)
  - `SERVICES` (`CardItem[]`)
  - the testimonial `Quote[]`s
  - captions for custom visuals (e.g., `GRANT_OPPORTUNITY_CAPTION`)
  - `FEATURE_GROUPS`
- **R&MC `content.tsx`:** the same kinds of data, plus `GUIDING_QUESTION` (a `Callout`), `DESIGN_PRINCIPLES` (`CardItem[]`), and `USER_FLOWS` (`Picture[]`), each with its caption.

Footer for both nodes: "`PICTURES` and `VIDEOS` use `satisfies`, so each asset's `device` keeps its literal type. Each `Video`'s `alt` starts as its caption, or else its feature's headline."

Draw one **imports** edge from the VG `illustrations.tsx` frame to the VG node, labeled `NUM_GRANT_OPPORTUNITY_PAGES` (`GRANT_OPPORTUNITY_CAPTION` states the page count). Note beside it: "Imports flow only from `illustrations.tsx` to `content.tsx`."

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
    9. `kind: "group"` · `width?: Width`
    10. `kind: "callout"` · `width?: Width`
    11. `kind: "testimonials"` · `width?: Width`
    12. `kind: "cards"` · `caption?: ReactNode` · `width?: Width`
    13. `kind?: never` · `caption?: ReactNode` · `children: ReactNode` · `width?: Width`. Label this one "custom".

  Put one note across branches 6–8: "`caption?: ReactNode` XOR `noCaption?: boolean`." Put one on branch 3: "`left` and `right` both have captions, or neither does."

  Draw a `derives` edge from each body's props type into its branch(es), labeled `& { kind }`. `PictureBodyProps` feeds branches 1–2, `SplitPictureBodyProps` feeds 3, `VideoBodyProps` feeds 4–5, and `CarouselBodyProps` feeds 6–8. Draw a `typed by` edge from `Width` into the branches, bundled.

- `«component» Figure` — member: `…props: FigureProps`.
  - Footer: "→ `FigureFrame`, with its props as the `visual`. Takes no `className`. Server component."
  - renders `− FigureFrame`.
- `− «component» FigureFrame` — members: `visual: Visual`, `group?: { width: Width; captionStyle; align; numColumns: number }` (note: "given iff a `GroupBody` renders it").
  - Footer: "→ `<figure>` iff it renders a caption, else `<div>`. Owns caption resolution and markup, the 24px body↔caption gap, the width preset (max-width + `sizes`), and dispatch on `kind`. Given `group`, it takes its width, `captionStyle`, and `align` from the group, spans the group's two subgrid rows, and divides `sizes` by `numColumns`."
  - **dispatches** to `PictureBody`, `SplitPictureBody`, `VideoBody`, `CarouselBody`, `GroupBody`, `CalloutBody`, `TestimonialsBody`, `CardsBody`, and (for the custom branch) a ghost `children` box.
  - renders `Caption` `[captionStyle = "caption"]` and `Eyebrow` `[captionStyle = "label", isCaption]`.
  - `styles with` `− width presets` and `PHONE_SCREEN_WIDTH` (for a phone-scaled picture's `sizes`).
- `− «constant» width presets` (`Record<Width, { className; sizes }>`)
  - `full`: content column (728px)
  - `large`: `max-w-xl` (576px)
  - `medium`: `max-w-md` (448px)
  - `small`: `max-w-xs` (320px)
- `− «type» DistributiveOmit<T, K>` — footer: "`Omit` applied to each member of a union separately."
- `− «type» GroupItem` = `DistributiveOmit<Exclude<Visual, { kind: "group" }>, "width" | "captionStyle">`. Draw `derives` edges from `FigureProps` (labeled `Exclude<group>`) and from `DistributiveOmit`. Footer: "Group items can't nest and can't set `width` or `captionStyle`; the group owns them."
- `«component» GroupBody` — `visuals: GroupItem[]`, `align?: "center" | "start" = "center"`.
  - Footer: "→ subgrid of equal columns: bodies share a row (aligned by `align`), captions the next; stacked on narrow viewports. Applies its `captionStyle` to every item; divides its preset's `sizes` by its column count."
  - renders `− FigureFrame` ×n `[grouped]` (a recursive edge back to `FigureFrame`).

### `src/app/work/pictures.tsx`

- `«component» PictureBody` (client)
  - Members: `picture: Picture`, `expandable?: boolean = false`.
  - Footer: "→ rounded `Image`; drawn at a phone frame's scale iff `picture.device`; swaps in `picture.compact` via a container query at `picture.width`, in a `<style>` scoped by `useId()`; state: `expanded`."
  - renders `Image` (ghost) and `FloatingExpandButton` `[if expandable]`.
  - opens `Lightbox`, labeled `picture.expanded ?? picture` (never padded).
  - `styles with` `PHONE_SCREEN_WIDTH` and `PORTRAIT_FRAME_WIDTH_CLASS_NAMES`.
- `«component» SplitPictureBody`
  - Members: `left: Picture`, `right: Picture`.
  - Footer: "→ the left half of `left` and the right half of `right`, overlapping as one rounded image. Their captions, unless `noCaption`, are plain `Eyebrow` labels centered beneath their halves."
  - renders `Image` ×2 (ghost) and `Eyebrow` ×2 `[if captioned]`.

### `src/app/work/videos.tsx`

- `«component» VideoBody` (client)
  - Members: `video: Video`, `expandable?: boolean = false` — note: "window videos only".
  - Footer: "→ `<video>` (muted, looping) in a tracked `DeviceFrame(video.device)`; plays while in view; paused by default under `prefers-reduced-motion`; accessible name `video.alt`; state: `timeWhenExpanded`."
  - renders `DeviceFrame` `[tracked]` and `FloatingExpandButton` `[if expandable]`.
  - opens `ScrubbingPlayer` `[if expandable]`.
  - calls `usePlaybackState` (`suspended` while expanded), `useConditionalPlayback`, `useEveryAnimationFrame`, `getProgressFraction`, and `showProgress`.
  - `styles with` `PORTRAIT_FRAME_WIDTH_CLASS_NAMES` (phone and watch frames).

### `src/app/work/carousels.tsx`

- `«type» CarouselBodyProps` — a shared compartment, then a union of three sub-compartments (one per carousel branch of `FigureProps`):
  - Shared: `noCaption?: boolean` (note: "also set by `Figure` when the carousel has its own `caption`"), `sizes: string` (note: "supplied by `Figure`")
  - **pictures:** `pictures: Picture[]`, `itemDuration?: number = 5000` (ms), `aspectRatio?: number = 16 / 9`, `paddingClassName?: string`, `itemName?: string = "image"`, `expandable?: boolean = false`
  - **window videos:** `videos: Video<"window">[]`, `expandable?: boolean = false`
  - **phone or watch videos:** `videos: Video<"phone">[] | Video<"watch">[]`, `expandable?: never`. Note: "one device per carousel."
  - One note across both video sub-compartments: "The picture-only members are `?: never`. The `videos` share one aspect ratio, which `videos[0]` sets for the `DeviceFrame`."
- `«component» CarouselBody` (client)
  - Member: `…props: CarouselBodyProps`.
  - Footer: "Advance: videos when they end, pictures after `itemDuration`. Pictures sit in an `aspectRatio` frame: with no `paddingClassName`, `object-cover` on `bg-base-300`; with it, `object-contain` on `bg-base-100`. Item captions are never `<figcaption>`s: the picture carousel's are `<Caption detached>`s, stacked so that only the current one shows, and the video carousels' are plain text in their controls (a step falls back to its video's `alt`). A carousel-wide `caption` replaces them. Controls name items by `itemName` (pictures) or `video.alt` (videos). Expansion opens the current item, padded iff the carousel is."
  - renders:
    - `Image` ×n `[pictures]`
    - `− CarouselControls` `[pictures]`
    - `Caption` `[pictures, detached]`
    - `DeviceFrame` `[videos]` (`"interactive"`), plus an `aria-hidden`, `invisible` `"static"` copy that keeps the height steady `[window videos]`
    - `− CarouselVideos` `[videos]`
    - `− StatusBar` `[window videos]`
    - `ProgressSteps` and `ProgressTracks` `[phone or watch videos]`
    - `FloatingExpandButton` `[if expandable]`
  - opens `Lightbox` `[pictures]` and `ScrubbingPlayer` `[window videos]`, each labeled "current item".
  - calls `useCarousel`.
  - `styles with` `PORTRAIT_FRAME_WIDTH_CLASS_NAMES` (phone and watch frames).
- `− «component» CarouselVideos` — stacked `<video>`s that crossfade; only the current and next videos preload.
- `− «component» StatusBar` — the window carousel's bar, in its `DeviceFrame`'s `footer`: the current item's caption and `ProgressTracks`. renders `ProgressTracks`.
- `− «component» CarouselControls` — the picture carousel's row: previous, progress, next, and pause/play. renders `ControlButton` ×3 and `ProgressTracks`.

### `src/app/work/cards.tsx`

- `− «type» Tone` = `"normal" | "inset"`. Footer: "`normal` → `bg-base-200`; `inset` → `bg-base-100`, for cards on a `bg-base-200` surface."
- `«component» Card` — `tone?: Tone = "normal"`, `flush?: boolean = false`, `className?`, `children`. Footer: "→ the card surface (border, background by `tone`, radius, and `p-5 sm:p-6` padding unless `flush`). Callers may override the padding through `className`."
- `«component» CalloutBody`
  - Members: `callout: Callout`, `tone?: Tone = "normal"`.
  - Footer: "`eyebrow` → an `Eyebrow` above plain text; `mark` → a large icon beside a paragraph."
  - renders `Card` and `Eyebrow` `[kind = "eyebrow"]`.
- `«component» TestimonialsBody`
  - Members: `quotes: Quote[]`, `tone?: Tone = "normal"`.
  - Footer: "One quote → one card; several → masonry columns. `featured` per quote. An attributed quote → `<figure>` with its attribution (`mark` beside the linked name and title) as `<figcaption>`; an unattributed quote → `<blockquote>`."
  - renders `Card` ×n.
- `«component» CardsBody`
  - Members: `cards: CardItem[]`, `columns?: 2 | 3`, `headingLevel?: 3 | 4 = 3`, `tone?: Tone = "normal"`.
  - Footer: "→ grid of cards (each in an `<li>`), each with an icon, a title (`<h3>` or `<h4>`, by `headingLevel`), and a body. Its caption is `Figure`'s."
  - renders `Card` ×n.

Draw `typed by` edges from `Tone` to the `tone` members, bundled.

### `src/app/work/dialogs.tsx`

- `«modal» Lightbox` (client)
  - Members: `label: string`, `device?: "window"`, `aspectRatio: number`, `controls?: ReactNode`, `onClose`, `children`.
  - Footer: "→ `<dialog>`; close button, Escape, and backdrop click close it; sized as large as the viewport allows at `aspectRatio`. Chrome: a `"static"` `DeviceFrame` for a window video (`children` on its screen, `controls` in its `footer`); a card with a title bar for a picture (no `device`). The close button sits over the chrome and reads `"Close"`."
  - renders `DeviceFrame` `[if device]`.
- `«component» ScrubbingPlayer` (client)
  - Members: `video: Video`, `initialTime: number`, `initiallyPaused: boolean`, `onClose`.
  - Footer: "→ a `Lightbox` with the `<video>` as `children` and play/pause + a range-input scrubber as `controls`, which share its playback state."
  - renders `Lightbox`, `ControlButton`, and `ProgressTrack`.
  - calls `useConditionalPlayback`, `useEveryAnimationFrame`, `getProgressFraction`, and `showProgress`.

### `src/app/work/atoms.tsx`

- `«component» Caption`
  - Members: `detached?: boolean = false`, `className?`, `children`.
  - Footer: "→ centered, small, muted caption text: a `<figcaption>`, or a `<p>` iff `detached` (for a caption that isn't a `<figure>`'s)."
- `«component» Eyebrow`
  - Members: `icon?: LucideIcon`, `isCaption?: boolean = false`, `highlighted?: boolean = false`, `className?`, `children`.
  - Footer: "→ small, bold, uppercase label: a `<p>`, or a centered `<figcaption>` (`text-box-trim`) iff `isCaption`; `flex` only with an icon. Text `text-base-content/50`, or `text-primary` iff `highlighted`; icon `text-primary`. Its element and size come from internal lookups."

Ghost nodes: `Paragraph` and `ClientLogo`.

### `src/app/work/controls.tsx`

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
- `«hook» useCarousel(ref, numItems, itemDuration: number | null, suspended = false)` — note: "`itemDuration` is `null` for videos, which advance when each ends."
  - Returns `CarouselState`: `{ videoRefs, currentItemIndex, paused, setPaused, showItem }`.
  - calls `usePlaybackState`, `play`, `useEveryAnimationFrame`, `getProgressFraction`, and `showProgress`.

Ghost frame `src/hooks/`: `useEveryAnimationFrame`, `useInView`, `usePrefersReducedMotion`.

### `src/app/work/devices.tsx`

- `«component» DeviceFrame`
  - Members: a shared compartment, then a union of two sub-compartments:
    - Shared: `device: Device`, `aspectRatio: number` (note: "of the screen, from `video.width / video.height`"), `overlay?: ReactNode`, `footer?: ReactNode`, `ref?`, `className?`, `children`
    - `kind: "interactive"` → `label: string`, `paused: boolean`, `tracked?: boolean = false`, `onTogglePlayback`. Note: "inline players."
    - `kind: "static"` → nothing more. Note: "players with their own controls (the `Lightbox`)."
  - Footer: "→ the device's frame (window mockup, phone mockup, or watch bezel) around a screen: a play/pause `<button>` (`group/player`) iff `interactive`, else a `<div>`. `footer` sits inside a window beneath its screen, or beneath any other frame, and beneath the track if `tracked`. The one shell for each device, used by videos, video carousels, and the `Lightbox`."
  - renders `FloatingPlaybackButton` `[interactive]` and `ProgressTrack` `[if tracked]`.
  - `styles with` `− FRAME_CLASS_NAMES`.
- `− «constant» FRAME_CLASS_NAMES: Record<Device, { root?; frame; bezel?; screen? }>`. Note: "no aspect ratios; the phone's corners scale with width alone (`cqw`)." Draw a `styles with` edge from `WINDOW_CLASS_NAMES`.
- `− «constant» WINDOW_CLASS_NAMES`
- `«constant» PORTRAIT_FRAME_WIDTH_CLASS_NAMES: Record<"phone" | "watch", string>` — phone `max-w-80` (a 320px frame), watch `max-w-96` (384px with its bezel).
- `«constant» PHONE_SCREEN_WIDTH = 412` — note: "the width, in pixels, of the phone screen in every recording, and thus of the source of every phone-scaled picture."

`styles with` edges: `WINDOW_CLASS_NAMES` → `FRAME_CLASS_NAMES`; `PORTRAIT_FRAME_WIDTH_CLASS_NAMES` → `VideoBody`, `CarouselBody`, and `PictureBody` (each caps a phone or watch frame, or a phone-scaled picture, at its device's width); `PHONE_SCREEN_WIDTH` → `PictureBody` and `FigureFrame`.

### `src/app/work/sections.tsx`

- `«component» FeatureShowcase` — `feature: Feature`, `paired?: boolean = false`, `reversed?: boolean = false` → `<article>`. renders `Figure` ×n (for `visuals` and `asideVisuals`). Its three layouts are shown in Panel C.
- `«component» FeatureGroupShowcase` — `group: FeatureGroup` → ghost `Subsection`. renders `FeatureShowcase` ×n.

### Route illustrations

Draw two frames: `vibrant-grants/illustrations.tsx` and `rendezvous-and-meet-cute/illustrations.tsx`. Inside, draw compact nodes (name and footer only). Under each frame's title, write: "Each illustration owns its copy, data, and accessibility text." Draw one bundled **renders** edge from the custom branch of `FigureProps` (labeled `children`) to each frame.

- **VG:**
  - `PageFan` — 16 page images fanned out like playing cards. Takes no props: it owns its pages and its accessibility text, and exports `NUM_GRANT_OPPORTUNITY_PAGES`.
  - `StakeholderDiagram` — nested circles of stakeholder groups.
  - `ReceiptComparison` — two receipts side by side, with a private `− ReceiptCard` that renders `Card`.
- **R&MC:**
  - `NearbyIllustration` — an abstract map of nearby people.
  - `RetentionChart` — a chart, with a screen-reader-only table. renders `Card`.
  - `ConnectionStaircase` — a chat's top bar atop a staircase of steps.
  - `FirstDateTimelines` — two timelines; their labels are `Eyebrow`s, the second one `highlighted`. renders `Eyebrow` ×2.
  - `CapabilityTable` — a table of capabilities. renders `Card` `[flush]`.
  - `HesitationBubbles` — chat bubbles of quoted hesitations, each with a reason badge.

## Panel B — Instances

Draw two vertical swimlanes side by side, one per page, titled with its route. Each lane is a column of **instance cards** in page order, grouped under the section labels below. Section labels are plain gray text.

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
  - `carousel` · `videos`: 6 window videos from `VIDEOS` · item captions · `<div>` · `expandable`
- **The Client**
  - `picture` · `PICTURES.nsrTeam` · no caption · `<div>`
  - `cards` · `SERVICES` (3) · `columns: 3` · no caption · `<div>`
- **The Opportunity**
  - `picture` · `PICTURES.dataFlowModel` · asset caption · `<figure>` · `width: medium`
- **Our Strategy**
  - `custom › StakeholderDiagram` · no caption · `<div>` · `width: small`
- **Strategy › System Mapping**
  - `group` · 2 `picture`s (`systemMappingFigurines`, `systemMappingInProgress`) · each: asset caption, `<figure>` · group: `<div>`
- **Strategy › Field Work and SSIs**
  - `carousel` · `pictures`: `CLIENT_NON_PROFIT_PHOTOS` (5) · item captions (linked) · `<div>` · `aspectRatio: 4 / 3` · `itemName: "photo"` · `width: large`
- **Strategy › Card Sorting and Usability Testing**
  - `group` · `align: start` · 2 `picture`s (`dendrogram`, which has `expanded`; `usabilityTesting`) · each: asset caption, `<figure>`, `expandable` · group: `<div>`
- **Insights**
  - `split-picture` · `PICTURES.communityOriented` + `PICTURES.dataDriven` · in-body labels · `<div>`
  - `custom › PageFan` · own caption (`GRANT_OPPORTUNITY_CAPTION`) · `<figure>`
  - `custom › ReceiptComparison` · no caption · `<div>`
- **Solution › Find Relevant Grants**
  - `picture` · `PICTURES.ingestionMechanism` · no caption · `<div>` · `width: small` · `visuals`
  - `video` · `VIDEOS.search` · `noCaption` · `<div>` · `expandable` · `visuals`
- **Solution › Weave Data into Applications**
  - `video` ×3 · `VIDEOS.sources` (`noCaption`), `VIDEOS.analysis` (`noCaption`), `VIDEOS.noWriting` · `<div>` each · `expandable` each · `visuals`
- **Solution › Prove Impact in Reports**
  - `video` · `VIDEOS.conversation` · `noCaption` · `<div>` · `expandable` · `visuals`
- **Our Impact**
  - `testimonials` · 4 quotes · no caption · `<div>`
  - `testimonials` · 1 `featured` quote, attributed (its `mark` is the client logo) · no caption · `<div>`
  - `callout` · `{ kind: "mark", icon: Award, body }` · no caption · `<div>`

### Lane 2: `/work/rendezvous-and-meet-cute`

- **Header**
  - `carousel` · `videos`: 5 phone videos from `VIDEOS` · item captions · `<div>`
- **The Opportunity**
  - `custom › NearbyIllustration` · no caption · `<div>`
  - `callout` · `GUIDING_QUESTION` (`kind: "eyebrow"`) · no caption · `<div>`
- **Approach › Reframe the Challenge**
  - `custom › HesitationBubbles` · own caption (`HESITATIONS_CAPTION`) · `<figure>`
- **Approach › Principles**
  - `cards` · `DESIGN_PRINCIPLES` (4) · `columns: 2` · own caption (`DESIGN_PRINCIPLES_CAPTION`) · `<figure>` · `headingLevel: 4` · `tone: inset`
- **Approach › Outcomes**
  - `carousel` · `pictures`: `USER_FLOWS` (6) · own caption (`USER_FLOWS_CAPTION`) · `<figure>` · `itemDuration: 10000` · `paddingClassName: "p-3 sm:p-5"` · `itemName: "diagram"` · `expandable`
- **Approach › Design System**
  - `picture` · `PICTURES.componentsLockup` · asset caption · `<figure>` · `expandable`
- **Insights**
  - `custom › RetentionChart` · own caption · `<figure>`
  - `custom › ConnectionStaircase` · own caption · `<figure>`
  - `custom › FirstDateTimelines` · no caption · `<div>`
- **Solution › Ask to Swap Locations** (`paired`)
  - two features, each with one `video` (`noCaption`, `<div>`) in `visuals` · `senderPremiumRendezvous`, `senderPremiumMeetCute`
- **Solution › Answer in a Heartbeat** (`paired`)
  - two features, each with a `phone-scaled` `picture` and a `video` (`noCaption`) in `visuals` · `receivedRendezvousRequest` + `receiverRendezvous`; `receivedMeetCuteRequest` + `receiverMeetCute`
- **Solution › Stay on Top of Every Swap**
  - `group` · `label captions` · 2 `phone-scaled` `picture`s (`swapActive`, `swapEndedEarly`) · each: asset caption, `<figure>` · group: `<div>` · `visuals`
  - `picture` · `PICTURES.swapStatuses` (with `compact`) · no caption · `<div>` · `visuals`
- **Solution › Meet Up From Your Wrist**
  - `carousel` · `videos`: 2 watch videos · item captions · `<div>` · `asideVisuals`
  - `phone-scaled` `picture` `almostThereCheckWatch` in `visuals` + `video` `watchReceiverHelpMeFind` in `asideVisuals`
- **Solution › Responsible Service Design**
  - `custom › CapabilityTable` · no caption · `<div>` · `visuals`
  - `phone-scaled` `picture` `nearbyUpsell` in `visuals` + `video` `senderFree` in `asideVisuals`
- **Reception**
  - `testimonials` · 1 `featured` quote, attributed (name + title) · no caption · `<div>`
  - `testimonials` · 4 quotes · no caption · `<div>`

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

Draw three small tables beside the dispatch.

**Caption source and outer element by kind:**

| Kind            | Caption source                                                                                           | Outer element                                                                                    |
| --------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `picture`       | `picture.caption` unless `noCaption`                                                                     | `<figure>` iff captioned, else `<div>`                                                           |
| `video`         | `video.caption` unless `noCaption`                                                                       | `<figure>` iff captioned, else `<div>`                                                           |
| `split-picture` | none; `left.caption` and `right.caption`, unless `noCaption`, render inside the body as `Eyebrow` labels | `<div>`                                                                                          |
| `carousel`      | its own `caption`; otherwise, item captions as plain text in its controls                                | `<figure>` iff it has its own `caption`, else `<div>`                                            |
| `cards`         | its own `caption`                                                                                        | `<figure>` iff captioned, else `<div>`                                                           |
| `group`         | none; each item resolves its own                                                                         | `<div>`                                                                                          |
| `callout`       | none                                                                                                     | `<div>`                                                                                          |
| `testimonials`  | none                                                                                                     | `<div>`; inside it, attributed quotes are `<figure>`s, and unattributed ones are `<blockquote>`s |
| custom          | its own `caption`                                                                                        | `<figure>` iff captioned, else `<div>`                                                           |

Add two notes:

- "An asset's caption can be suppressed (`noCaption`) but never replaced. `noCaption` on a carousel hides its item captions too."
- "`captionStyle: "caption"` → `Caption`; `captionStyle: "label"` → `<Eyebrow isCaption>`."

**Widths:**

- Presets: `full` (728px column), `large` (576px), `medium` (448px), `small` (320px). Each sets a centered max-width and the `sizes` handed to the body.
- `width` exists only on branches whose body fills its `Figure`. Phone and watch videos and carousels take their size from `PORTRAIT_FRAME_WIDTH_CLASS_NAMES`, and phone-scaled pictures from `PHONE_SCREEN_WIDTH`, so that every device of one kind appears at one scale.
- A `group` owns its items' widths: its preset's `sizes`, divided by its column count.

**Framing:**

| Content                    | Frame                                                                                                            |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Picture carousel, unpadded | `aspectRatio` frame (default 16:9), `object-cover`, `bg-base-300`                                                |
| Picture carousel, padded   | `aspectRatio` frame, `paddingClassName`, `object-contain`, `bg-base-100`                                         |
| Video (any body)           | `DeviceFrame` for its `device`                                                                                   |
| `Lightbox`                 | a `"static"` `DeviceFrame` for a window video; a card with a title bar for a picture, padded iff its carousel is |

### 3. Feature layout

Draw this section under the dispatch, as a three-way decision for `FeatureShowcase`:

- `paired` (from `FeatureGroup.paired`) → **subgrid**: the copy takes one row, and each visual takes its own row, aligned with the partner feature and centered in that row. Note: "`asideVisuals` can't exist here (enforced by the types)."
- `!paired && no asideVisuals` → **stacked**: `visuals` beneath the copy.
- `!paired && asideVisuals` → **split**: copy plus `visuals` in one column, `asideVisuals` in the other. `reversed` (every other feature) swaps the sides.

Add a note: "Authors place visuals explicitly; nothing is inferred from a visual's shape."

### 4. Rules

Draw a box titled **"Rules"** listing these invariants, one line each:

1. Every visual renders through `Figure`; bodies never render the outer element or the `Figure`'s caption.
2. A visual is a `<figure>` iff `Figure` renders a caption for it. Only `Figure`, and an attributed quote, make a `<figure>`.
3. A caption belongs to what it captions: assets carry their own, and collections (carousels, card grids) and custom visuals take one directly.
4. `device` always means the screen an asset was captured from. Only phone pictures are drawn at device scale.
5. A carousel holds only pictures, or only videos of one device.
6. Expansion is opt-in per body (`expandable = false`) and always uses the one `Lightbox`. Only pictures and window videos can expand, alone or in carousels.
7. `width` exists only where it has an effect, and a group owns its items' layout.
8. Every small uppercase label is an `Eyebrow`.
9. Copy that's part of an illustration lives in `illustrations.tsx`; all other authored copy lives in `content.tsx`. Imports flow only from `illustrations.tsx` to `content.tsx`.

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

- [ ] Every node, member, default, footer, and tag listed in Panel A is present and spelled verbatim.
- [ ] Every edge listed in Panel A is drawn, and no others are.
- [ ] All thirteen `FigureProps` branches appear in Panels A and C, with their `width` markers and counts.
- [ ] Panel B lists every instance in the given order, with the correct `kind`, data, caption chip, outer-element chip, and flags.
- [ ] Panel C includes the dispatch, the three tables, the three-way feature layout, and the Rules box.
- [ ] The notation key and the out-of-scope box are present.
- [ ] Nothing depicts history, alternatives, decisions, or an earlier design.
