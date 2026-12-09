# Visuals in case studies: target architecture (v2)

This spec describes the target architecture for every **visual** in the case studies under `src/app/work/`. It records the decisions made on 2026-12-08, the API they imply, the file each piece lives in, and how each of today's visuals migrates to it. It builds on `docs/visuals-architecture/v1/enumeration.md`, whose scope definition, `V1`–`V33` IDs, and inconsistencies `#1`–`#14` it reuses. Nothing here is implemented yet. Names and signatures are binding where a decision fixed them and provisional where an [open question](#open-questions) still touches them.

## Decisions

| #   | Decision                                                                                                                                                                                                                                                                                                                   | Rationale                                                                                                                                                                |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| D1  | **One description.** Every visual is described by one `Visual` type, which _is_ `FigureProps`. Pages write `<Figure kind=… />`, and `Feature`s hold `Visual` data that `FeatureShowcase` spreads into `<Figure {...visual} />`. `FeatureMedia` and `renderMedia()` are deleted.                                            | The two entry points (#10) can't drift if they're the same props.                                                                                                        |
| D2  | **`Figure` shell + bodies.** `Figure` owns the `<figure>`, the caption (resolving it and rendering it), the width preset, and dispatch on `kind`. Each body owns its content and interaction state but never a `<figure>` or caption.                                                                                      | Uniform semantics (#3) and one caption pipeline (#1). `Figure` doesn't decide expandability, because some contents (e.g., card grids) can't expand.                      |
| D3  | **Captions are properties of the things they caption.** An asset-backed kind takes its caption from its asset and has **no** `caption` prop; `noCaption` suppresses it. A collection that a caption describes as a whole (a carousel, a card grid) takes `caption?` itself. The custom branch takes an optional `caption`. | No asset currently needs two different captions. Every reuse (8 videos captioned in header carousels, uncaptioned in features) is suppression, which `noCaption` covers. |
| D4  | **Carousel captions.** A carousel-wide `caption` renders as the Figure's caption and suppresses the item captions. Otherwise, the carousel's controls show the item captions, in a place set by its layout. `noCaption` suppresses both kinds.                                                                             | Where item captions belong depends on the carousel's layout (control row vs. steps beside a frame).                                                                      |
| D5  | **Expansion is opt-in per body.** `PictureBody`, `VideoBody`, and `CarouselBody` take `expandable = false` and own their expanded state and content. One shared `Lightbox` owns the modal. Nothing expands unless asked, on any device.                                                                                    | Replaces four expansion rules (#5) and two modals (#7).                                                                                                                  |
| D6  | **One `CarouselBody`** replaces all four carousels. Its items are pictures or videos. Each item drives its own advance (a video advances when it ends; a picture after `itemDuration`), and the controls follow from the items.                                                                                            | One component, and mixed carousels become possible.                                                                                                                      |
| D7  | **`device` has one meaning: the screen an asset was captured from.** It's required on `Video` and optional on `Picture`. A video is framed in its `DeviceFrame`; a picture with a `device` is drawn at that device's screen scale.                                                                                         | Removes the double meaning (#6).                                                                                                                                         |
| D8  | **`Video` replaces `Demo`.** It carries a required intrinsic `alt`, which is its accessible name everywhere, plus `width`, `height`, `device`, and an optional default `caption`.                                                                                                                                          | An asset's name no longer depends on where it's shown (#13). The `Lightbox` stops hard-coding 1920×1200 (#7).                                                            |
| D9  | **Groups are a kind:** `kind: "group"` lays child `Visual`s on a subgrid so their bodies share one row and their captions the next. `captionStyle: "caption" \| "label"` is a Figure prop, and a group can set it for all of its items.                                                                                    | Pages and features both get groups. `labeled-pictures` and the hand-written subgrid pairs fold into it (#2, #12).                                                        |
| D10 | **Cards.** A shared `Card` atom owns the card surface. The text visuals become kinds built on it: `"callout"`, `"testimonials"`, and `"cards"`.                                                                                                                                                                            | Dedupes the card recipe (#11) and the testimonial grids (#12). Features can use text visuals too.                                                                        |
| D11 | **Route illustrations keep their data and AT text in-file.** They're reached through the custom branch, including from `Feature` data (JSX in `content.tsx` there is an accepted exception).                                                                                                                               | That data counts as tuning that belongs with the drawing code.                                                                                                           |
| D12 | **Width presets.** `width?: "full" \| "large" \| "medium" \| "small"` (default `"full"`) sets both the max-width and the images' `sizes`. Groups scale `sizes` by their column count. There's no `sizes` escape hatch.                                                                                                     | Replaces 10 hand-written `sizes` strings and ad hoc max-widths (#8).                                                                                                     |
| D13 | **Art direction on the asset.** `Picture.compact?: Picture` is shown whenever the container is narrower than the main picture's intrinsic width.                                                                                                                                                                           | Generalizes V8 and takes markup out of `content.tsx` (#9).                                                                                                               |
| D14 | **Explicit feature layout.** `Feature` has `visuals?` and `asideVisuals?` (no portrait inference); the layout is split iff `asideVisuals` is non-empty. Paired groups can't have `asideVisuals`, which the types enforce.                                                                                                  | Explicit beats inferred, and `isPortrait()` disappears.                                                                                                                  |
| D15 | **Naming:** bodies are the kind + `Body`. Asset types keep their short names (`Picture`, `Video`).                                                                                                                                                                                                                         | The suffix marks "renders inside a `Figure`" and avoids clashing with the asset types.                                                                                   |
| D16 | **Files:** one plural-noun file per role in `src/app/work/` (see [the file map](#file-map)).                                                                                                                                                                                                                               | Follows the project conventions.                                                                                                                                         |

## Types (`types.ts`)

```ts
/** The screen an asset was captured from. */
export type Device = "window" | "phone" | "watch";

export type Picture = {
  src: string;
  alt: string;
  width: number;
  height: number;
  device?: Device; // a crop of this device's screen, drawn at its scale
  caption?: ReactNode; // the default caption
  expanded?: Picture; // a detail variant shown in the Lightbox
  compact?: Picture; // shown when the container is narrower than `width`
};

export type Video = {
  src: string;
  alt: string; // accessible name everywhere
  width: number;
  height: number;
  device: Device;
  caption?: ReactNode;
};

export type Callout = { heading?: string; icon?: LucideIcon; body: ReactNode }; // see O9
export type CardItem = { icon?: LucideIcon; title: string; body: ReactNode };
export type Quote = {
  text: string;
  attribution?: ReactNode;
  featured?: boolean;
};

export type Feature = {
  eyebrow?: string;
  headline: string;
  description: ReactNode;
  visuals?: Visual[]; // beneath the copy (or beside it, opposite asideVisuals)
  asideVisuals?: Visual[]; // the other column of the split layout
};

export type FeatureGroup = { heading: Heading } & (
  | { paired: true; features: Omit<Feature, "asideVisuals">[] }
  | { paired?: false; features: Feature[] }
);
```

Deleted: `Demo`, `LinkCaptionedPicture` (a linked caption is just a `ReactNode` caption), and `FeatureMedia`.

## `Figure` and the `Visual` union (`figures.tsx`)

```ts
type FigureBase = {
  width?: "full" | "large" | "medium" | "small"; // = "full"
  captionStyle?: "caption" | "label"; // = "caption"
};

export type FigureProps = FigureBase &
  (
    | ({ kind: "picture"; noCaption?: boolean } & PictureBodyProps)
    | ({ kind: "video"; noCaption?: boolean } & VideoBodyProps)
    | ({ kind: "carousel" } & CarouselBodyProps) // caption XOR noCaption
    | ({ kind: "group" } & GroupBodyProps)
    | ({ kind: "callout" } & CalloutBodyProps)
    | ({ kind: "testimonials" } & TestimonialsBodyProps)
    | ({ kind: "cards" } & CardsBodyProps) // caption?
    | { kind?: never; caption?: ReactNode; children: ReactNode }
  );

/** A visual, described as data. */
export type Visual = FigureProps;
```

`Figure` owns:

- **The `<figure>`.** Every visual renders one, so V9–V11, V14, V15, V18, V19, V21, V25, V29, and V30 gain the semantics they lack today.
- **Caption resolution:**
  - `picture.caption`, `video.caption`, or the carousel's or card grid's own `caption`, unless `noCaption` is set.
  - `caption` on the custom branch.
  - Nothing for groups (see O1), callouts, or testimonials.
- **Caption markup:** `Caption` for `"caption"`, and the `Eyebrow` look for `"label"`.
- **The gap between the body and the caption:** one value everywhere (today it's 4, 6, or 8).
- **The width preset:** a centered max-width (`small` 320px, `medium` 448px, `large` 576px, `full` the content column) and the `sizes` string it hands its body.
- **Dispatch:** `kind` → body.

`Figure` itself stays a server component; the bodies that need state are client components.

## Bodies

| Body               | File            | Props (beyond what `Figure` supplies)                                                                                     | Owns                                                                                                                                                                                                                                |
| ------------------ | --------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PictureBody`      | `pictures.tsx`  | `picture: Picture`, `expandable?: boolean = false`                                                                        | `<Image>` (rounded); drawing at device scale when `picture.device` is set (generalizes `PhoneScreenCrop`); the container query that swaps in `picture.compact`; expansion state and `Lightbox` > `picture.expanded ?? picture`      |
| `VideoBody`        | `videos.tsx`    | `video: Video`, `expandable?: boolean = false`                                                                            | `DeviceFrame(video.device)` > `<video>` (muted, looping, plays while in view, paused by default under `prefers-reduced-motion`); a progress track; expansion state and `Lightbox` > a time-synced player with scrubber              |
| `CarouselBody`     | `carousels.tsx` | `items: CarouselItem[]`, `itemDuration?: number = 5000` (ms), `expandable?: boolean = false`, `caption?` XOR `noCaption?` | Current index, paused state, and progress via `useCarousel()`; advance (video items on end, picture items after `itemDuration`); controls chosen by items (see O3 and O4); item-caption display (D4); expansion of the current item |
| `GroupBody`        | `figures.tsx`   | `visuals: Visual[]`                                                                                                       | The subgrid (bodies in one row, captions in the next; stacked on narrow viewports); forwarding `captionStyle`; scaling `sizes` by its column count                                                                                  |
| `CalloutBody`      | `cards.tsx`     | `callout: Callout`                                                                                                        | A `Card` with icon, heading, and body (see O9)                                                                                                                                                                                      |
| `TestimonialsBody` | `cards.tsx`     | `quotes: Quote[]`                                                                                                         | One quote: a single card. Several: masonry columns (`columns-1 sm:columns-2`). `featured` styling per quote; attribution as the quote's `<figcaption>`                                                                              |
| `CardsBody`        | `cards.tsx`     | `cards: CardItem[]`, `columns?: 2 \| 3`, `caption?: ReactNode`                                                            | A grid of `Card`s with icon, title, and body (see O10 and O11)                                                                                                                                                                      |

```ts
export type CarouselItem =
  { kind: "picture"; picture: Picture } | { kind: "video"; video: Video };
```

Each body's props type omits what `Figure` supplies (`sizes`, `captionStyle`) from what callers can pass.

## Shared parts

- **`Lightbox`** (`dialogs.tsx`, client): `({ label, aspectRatio, onClose, children })`. It owns the modal `<dialog>`, the close button, closing on Escape and backdrop clicks, and sizing as large as the viewport allows at `aspectRatio`. It replaces `ExpandedFigure` and `ExpandedVideo`; the scrubbing player becomes content that `VideoBody` and `CarouselBody` put inside it. See O8.
- **`DeviceFrame`** (`videos.tsx`): unchanged in role. Now also used by `CarouselBody` for window recordings, so the window shell exists once (#7).
- **`Card`** (`cards.tsx`): `({ tone?, className?, children })`. It owns the card surface (border, background, radius, padding) for `CalloutBody`, `TestimonialsBody`, `CardsBody`, `ReceiptCard`, `RetentionChart`, and (as a variant) `CapabilityTable`. See O10.
- **Unchanged in role:** `controls.tsx`. In `playback.ts`, `useTimedCarousel` and `useVideoCarousel` merge into `useCarousel`. `devices.ts` gains each device's screen width for device-scaled pictures (see O6). `atoms.tsx` keeps `Caption`, `Eyebrow`, `Paragraph`, and `ClientLogo`.

## Feature layout (`sections.tsx`)

`FeatureShowcase` renders `visuals` and `asideVisuals` with `<Figure {...visual} />` and picks one of three layouts:

- **paired:** a subgrid in which the copy takes one row and each visual takes its own row, lined up with its partner. `asideVisuals` can't occur, because the types forbid it.
- **stacked:** used when there are no `asideVisuals`. Visuals sit beneath the copy.
- **split:** used when there are `asideVisuals`. Copy and `visuals` go in one column, and `asideVisuals` in the other. `reversed` alternates the sides.

Deleted: `isPortrait()`, `renderMedia()`, `PhoneScreenCrop`, `PHONE_SCREEN_CROP_SIZES`, and passing the headline as a video label.

## File map

```
src/app/work/
  types.ts       Device, Picture, Video, Callout, CardItem, Quote, Feature, FeatureGroup, …
  figures.tsx    Figure, Visual (= FigureProps), GroupBody, − width presets
  pictures.tsx   PictureBody
  videos.tsx     VideoBody, DeviceFrame
  carousels.tsx  CarouselBody, CarouselItem
  cards.tsx      Card, CalloutBody, TestimonialsBody, CardsBody
  dialogs.tsx    Lightbox (+ the scrubbing player it shows for videos)
  atoms.tsx      Caption, Eyebrow, Paragraph, ClientLogo
  controls.tsx   ControlButton, Floating…Button, ProgressTrack(s), ProgressSteps
  playback.ts    play, usePlaybackState, useConditionalPlayback, useCarousel, …
  devices.ts     WINDOW_CLASS_NAMES, PORTRAIT_FRAME_WIDTH_CLASS_NAMES, screen widths
  sections.tsx   FeatureShowcase, FeatureGroupShowcase, Section, Subsection, …
  <route>/illustrations.tsx   route illustrations (data in-file, per D11)
  <route>/content.tsx         PICTURES, VIDEOS, carousel items, cards, quotes, FEATURE_GROUPS
```

## Migration

| V#  | Today                             | Becomes                                                                                                                                        |
| --- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `Figure`                          | `<Figure kind="picture" picture={…} expandable? width? />`. The dendrogram + usability pair and the system-mapping pair become `kind: "group"` |
| 2   | `ExpandedFigure`                  | `Lightbox` (`dialogs.tsx`) inside `PictureBody` / `CarouselBody`                                                                               |
| 3   | `FeatureMedia` `"picture"`        | `{ kind: "picture", picture }`. Phone crops set `device: "phone"` on the asset                                                                 |
| 4   | `"labeled-pictures"`              | `{ kind: "group", captionStyle: "label", visuals: [{ kind: "picture", … }, …] }`                                                               |
| 5   | `PhoneScreenCrop`                 | Absorbed into `PictureBody` (device scale, any device)                                                                                         |
| 6   | `SplitPicture`                    | Custom branch; stays a route illustration. See O12                                                                                             |
| 7   | `PageFan`                         | Custom branch with `caption={GRANT_OPPORTUNITY_CAPTION}`                                                                                       |
| 8   | Inline swap between two layouts   | `PICTURES.swapStatuses` with `compact` → `{ kind: "picture" }`                                                                                 |
| 9   | `StakeholderDiagram`              | Custom branch, `width="small"` replaces the caller's `max-w-80`                                                                                |
| 10  | `ReceiptComparison`               | Custom branch; `ReceiptCard` built on `Card`                                                                                                   |
| 11  | `NearbyIllustration`              | Custom branch                                                                                                                                  |
| 12  | `RetentionChart`                  | Custom branch with `caption`; its surface built on `Card`                                                                                      |
| 13  | `ConnectionStaircase`             | Custom branch with `caption`                                                                                                                   |
| 14  | `FirstDateTimelines`              | Custom branch. See O12                                                                                                                         |
| 15  | `CapabilityTable`                 | Custom branch (JSX in `FEATURE_GROUPS`, per D11)                                                                                               |
| 16  | Hesitation bubbles                | Custom branch with `caption` (page JSX). See O15                                                                                               |
| 17  | Principles cards                  | `{ kind: "cards", cards: DESIGN_PRINCIPLES, columns: 2, caption: DESIGN_PRINCIPLES_CAPTION }`                                                  |
| 18  | NSR services cards                | `{ kind: "cards", cards: SERVICES, columns: 3 }`                                                                                               |
| 19  | Award card                        | `{ kind: "callout", callout: { icon: Award, body: … } }`                                                                                       |
| 20  | Testimonial grids                 | `{ kind: "testimonials", quotes: […] }`                                                                                                        |
| 21  | `Callout`                         | `{ kind: "callout", callout: GUIDING_QUESTION }`                                                                                               |
| 22  | Featured `Testimonial`            | `{ kind: "testimonials", quotes: [{ …, featured: true }] }`                                                                                    |
| 23  | `PhotoCarousel`                   | `{ kind: "carousel", items }`. Each photo's linked caption moves to `Picture.caption`                                                          |
| 24  | `DiagramCarousel`                 | `{ kind: "carousel", items, caption: USER_FLOWS_CAPTION, itemDuration: 10000, expandable: true }`                                              |
| 25  | `LoopingVideo`                    | `VideoBody` via `{ kind: "video", video }`                                                                                                     |
| 26  | `DeviceFrame`                     | Unchanged; also used for window carousels                                                                                                      |
| 27  | `ExpandedVideo`                   | The scrubbing player inside `Lightbox`                                                                                                         |
| 28  | `FeatureMedia` `"video"`          | `{ kind: "video", video: VIDEOS.x, noCaption: true }`, because the asset's caption belongs to its header-carousel role                         |
| 29  | `VideoCarousel`                   | `{ kind: "carousel", items: window videos, expandable: true }`                                                                                 |
| 30  | `DeviceVideoCarousel`             | `{ kind: "carousel", items: phone videos }`                                                                                                    |
| 31  | `"video-carousel"`                | `{ kind: "carousel", items: watch videos }` in `asideVisuals`                                                                                  |
| 32  | `"illustration"`                  | Custom branch `{ children }`                                                                                                                   |
| 33  | Hand-built `<figure>` + `Caption` | Custom branch with `caption`                                                                                                                   |

Content moves: `DEMOS` / `WATCH_DEMOS` become `VIDEOS` (a `Record<string, Video>`) plus carousel item lists that reference them. Each feature's `media` becomes `visuals` / `asideVisuals`, put by hand according to today's layout (portrait videos and carousels go in `asideVisuals`). `SERVICES` and `DESIGN_PRINCIPLES` are reshaped into `CardItem`s, and the testimonial strings into `Quote`s.

## The v1 inconsistencies, revisited

| #                                   | Status            | How                                                                           |
| ----------------------------------- | ----------------- | ----------------------------------------------------------------------------- |
| 1 Caption channels                  | Resolved          | One rule (D3, D4); `Figure` renders every caption                             |
| 2 Uppercase labels                  | Partly            | `captionStyle: "label"` covers V4; V6 and V14 keep their own labels (O12)     |
| 3 `<figure>` semantics              | Resolved          | Every visual renders through `Figure`                                         |
| 4 Five ways to handle accessibility | Partly            | `Video.alt` fixes video names; illustration AT strategies are unchanged (O16) |
| 5 Expandability rules               | Resolved          | D5                                                                            |
| 6 `device` meanings                 | Resolved          | D7                                                                            |
| 7 Window shell duplicated           | Resolved          | `DeviceFrame` + `Lightbox`; intrinsic video sizes                             |
| 8 Sizing                            | Resolved          | D12                                                                           |
| 9 Content in illustration files     | Deliberately kept | D11 (V8 is resolved by D13)                                                   |
| 10 `FeatureMedia` covers a subset   | Resolved          | D1: features take any `Visual`                                                |
| 11 Card recipe                      | Resolved          | `Card`                                                                        |
| 12 Page-level duplication           | Resolved          | `"testimonials"` kind; `Figure` owns the gap                                  |
| 13 Video labels                     | Resolved          | D8                                                                            |
| 14 Circular type import             | Open              | `Feature.visuals` makes `types.ts` import `Visual` from `figures.tsx` (O13)   |

## Open questions

These need answers before or during implementation:

- **O1. Group-level caption.** Should `kind: "group"` accept a `caption` for the group as a whole? No current visual needs one.
- **O2. `captionStyle` in groups.** Does a group's `captionStyle` override its items' values or only provide a default? Do items in a group ignore their own `width`?
- **O3. Carousel frame and fit.** Photos are cropped to 4:3 (`object-cover`), while diagrams are contained in 16:9 with padding. Should that be derived from the items, or set by a `fit`/`aspect` prop?
- **O4. Carousel controls.** Window-video carousels have an in-frame status bar; picture carousels have previous/next/pause buttons. Should both be unified? This also covers the open TODO "standardize progress bar positioning for the phone and watch players (including the carousels)".
- **O5. Mixed devices.** May one carousel mix devices or mix pictures with videos, or must its items be uniform?
- **O6. Device screen widths.** Which captured-screen width does each device use for device-scaled pictures? Phone is 412px; window and watch are unknown.
- **O7. Width presets vs. device sizing.** Should `width` be ignored, disallowed by type, or a cap for device-framed videos and device-scaled pictures, which size themselves?
- **O8. `Lightbox` chrome.** Should there be one card with a title bar for everything, or a window-mockup look for videos as today?
- **O9. Callout shapes.** The Guiding Question has an eyebrow (icon + heading) above bold text; the Award card has a large icon beside a paragraph with no heading. Should these be one layout, two variants, or derived from `heading`'s presence?
- **O10. Card tone.** Cards inside an accordion (whose background is `bg-base-200`) currently use `bg-base-100`. Should that be an explicit `tone`, or derived from the host?
- **O11. Card title headings.** Services cards use `<h3>`, principles cards `<h4>`, and the level depends on the host section. Should titles be headings with a level prop, or not headings at all?
- **O12. Labels inside illustrations.** Should `SplitPicture` and `FirstDateTimelines` reuse the `"label"` caption style or `Eyebrow`?
- **O13. Type-only import cycle.** Accept it, or move `Feature` / `FeatureGroup` next to `FeatureShowcase`?
- **O14. `className` on `Figure`.** None is planned, since presets and groups cover today's uses. Confirm.
- **O15. Hesitation bubbles.** Should they stay page JSX, move to `illustrations.tsx`, or become a kind?
- **O16. Accessibility conventions for illustrations** (#4). Should they be addressed in this overhaul or deferred?
