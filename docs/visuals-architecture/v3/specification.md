# Visuals in case studies: target architecture (v3)

This spec describes the target architecture for every **visual** in the case studies under `src/app/work/`: the decisions made on 2026-12-08 and 2026-12-09, the API they imply, the file each piece lives in, and how each of today's visuals migrates to it. It builds on `docs/visuals-architecture/v1/enumeration.md`, whose scope definition, `V1`–`V33` IDs, and inconsistencies `#1`–`#14` it reuses. It's implemented: `implementation-plan.md` carried it out in seven phases, finished on 2026-12-09. The names and signatures it gives are binding, apart from sketches (e.g., the exact shapes of `CarouselBodyProps` and `Lightbox`'s props, and the `useCarousel()` signature), which `implementation-plan.md` settles. Where the documents disagree, this order of precedence applies, from highest to lowest: `implementation-plan.md`, this spec, and the v3 brief (`diagram-brief.md`).

## Types (`types.ts`)

```ts
/** The screen an asset was captured from. */
export type Device = "window" | "phone" | "watch";

export type Picture = {
  src: string;
  alt: string;
  width: number;
  height: number;
  device?: "phone"; // part of a phone's screen, drawn at its scale
  caption?: ReactNode; // the default caption
  expanded?: Picture; // a detail variant shown in the Lightbox
  compact?: Picture; // shown when the container is narrower than `width`
};

// Generic so that the types can require one device per carousel
// and allow `width` only on window videos
export type Video<D extends Device = Device> = {
  src: string;
  alt: string; // accessible name everywhere
  width: number; // display size, after any non-square pixels; with `height`,
  // sets the aspect ratio of the screen of its `DeviceFrame`
  height: number;
  device: D;
  caption?: ReactNode;
};

// One component, two variants
export type Callout =
  // The Guiding Question: an eyebrow (icon + heading) above plain text
  | { kind: "eyebrow"; heading: string; icon?: LucideIcon; body: ReactNode }
  // The Award card: a large icon beside a paragraph, no heading
  | { kind: "mark"; icon: LucideIcon; body: ReactNode };

export type CardItem = { icon?: LucideIcon; title: string; body: ReactNode };
export type Quote = {
  text: string;
  // The mark (e.g., a `ClientLogo`) sits to the left of the name and title
  attribution?: { name: string; href: string; title: string; mark?: ReactNode };
  featured?: boolean;
};

export type Feature = {
  eyebrow?: string;
  headline: string;
  description: ReactNode;
  visuals?: Visual[]; // beneath the copy (with asideVisuals beside both)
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
type Width = "full" | "large" | "medium" | "small"; // = "full"

// A branch whose body fills its `Figure` (so `width` applies)
// or sizes itself from its device (so `width` is forbidden)
type Sized<T> = T & { width?: Width };
type SelfSized<T> = T & { width?: never };

// A carousel's own `caption` replaces its items' captions, and `noCaption`
// hides them; a carousel takes one or neither
type CarouselCaption =
  | { caption?: ReactNode; noCaption?: never }
  | { caption?: never; noCaption?: boolean };

// Schematic: each branch also takes the rest of its body's props
// (`expandable`, `itemDuration`, `tone`, …), elided here
export type FigureProps = { captionStyle?: "caption" | "label" } & ( // = "caption"
  | Sized<{
      kind: "picture";
      noCaption?: boolean;
      picture: Picture & { device?: never };
    }>
  | SelfSized<{
      kind: "picture";
      noCaption?: boolean;
      picture: Picture & { device: "phone" };
    }>
  // Both captioned or neither; captions render inside the body
  | Sized<{
      kind: "split-picture";
      noCaption?: boolean;
      left: Picture;
      right: Picture;
    }>
  | Sized<{ kind: "video"; noCaption?: boolean; video: Video<"window"> }>
  | SelfSized<{
      kind: "video";
      noCaption?: boolean;
      video: Video<"phone" | "watch">;
      expandable?: never;
    }>
  | Sized<{ kind: "carousel"; pictures: Picture[] } & CarouselCaption>
  | Sized<{ kind: "carousel"; videos: Video<"window">[] } & CarouselCaption>
  | SelfSized<
      {
        kind: "carousel";
        videos: Video<"phone">[] | Video<"watch">[];
        expandable?: never;
      } & CarouselCaption
    >
  // No caption, since its items have their own
  | Sized<{ kind: "group" } & Omit<GroupBodyProps, "width" | "captionStyle">>
  | Sized<{ kind: "callout" } & CalloutBodyProps>
  | Sized<{ kind: "testimonials" } & TestimonialsBodyProps>
  | Sized<{ kind: "cards"; caption?: ReactNode } & CardsBodyProps>
  | Sized<{ kind?: never; caption?: ReactNode; children: ReactNode }>
);

/** A visual, described as data. */
export type Visual = FigureProps;
```

`Figure` owns:

- **The outer element:** a `<figure>` iff it renders a caption, and a `<div>` otherwise. So every captioned visual is a `<figure>`, and no `<figure>` lacks an accessible name.
- **Caption resolution:**
  - `picture.caption` or `video.caption`, unless `noCaption` is set.
  - A carousel's or card grid's own `caption`.
  - `caption` on the custom branch.
  - Nothing for any other visual: groups, callouts, testimonials, split pictures, and carousels without a `caption` of their own. Some of these show captions inside their bodies instead: a group's items, a split picture's labels, a quote's attribution, and a carousel's item captions (see [Carousel captions](#carousel-captions)).
- **Caption markup:** `Caption` for `"caption"`, and `<Eyebrow isCaption>` for `"label"`.
- **The gap between the body and the caption:** 24px (`gap-6`) everywhere. Today it's 16px, 24px, or 32px.
- **The width preset,** on the branches that allow one: a centered max-width (`small` 320px, `medium` 448px, `large` 576px, `full` the content column) and the `sizes` string it hands its body. A phone-scaled picture's `sizes` comes from its device instead.
- **Dispatch:** `kind` → body.

`Figure` takes no `className`. It stays a server component; the bodies that need state are client components.

## Bodies

| Body               | File            | Props (beyond what `Figure` supplies)                                                                                                                                                                                                                                                                   | Owns                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------ | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PictureBody`      | `pictures.tsx`  | `picture: Picture`, `expandable?: boolean = false`                                                                                                                                                                                                                                                      | `<Image>` (rounded); drawing at phone scale when `picture.device` is `"phone"` (replaces `PhoneScreenCrop`); the container query that swaps in `picture.compact` (a `<style>` scoped by `useId()`, whose container query's threshold is `picture.width`); expansion state and `Lightbox` > `picture.expanded ?? picture`, never padded                                                                                                                                                                                                                                                                                                                                      |
| `SplitPictureBody` | `pictures.tsx`  | `left: Picture`, `right: Picture` (both captioned or neither, with matching intrinsic sizes)                                                                                                                                                                                                            | The left half of `left` and the right half of `right` as one rounded image; their captions, unless `noCaption`, as plain `Eyebrow` labels centered beneath their halves                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `VideoBody`        | `videos.tsx`    | `video: Video`, `expandable?: boolean = false` (window videos only)                                                                                                                                                                                                                                     | `DeviceFrame(video.device)` > `<video>` (muted, looping, plays while in view, paused by default under `prefers-reduced-motion`); a progress track; expansion state and a `ScrubbingPlayer` (a time-synced player with a scrubber), which renders the `Lightbox`                                                                                                                                                                                                                                                                                                                                                                                                             |
| `CarouselBody`     | `carousels.tsx` | `pictures: Picture[]` (with `itemDuration?: number = 5000` ms, `aspectRatio?: number = 16 / 9`, `paddingClassName?: string`, `itemName?: string = "image"`) or `videos` of one device and one aspect ratio; `expandable?: boolean = false` (not on phone or watch videos); `noCaption?` (from `Figure`) | Current index, paused state, and progress via `useCarousel()`; advance (videos on end, pictures after `itemDuration`); framing of pictures by `aspectRatio` and `paddingClassName`: an unpadded frame is `bg-base-300` with `object-cover` pictures, and a padded one `bg-base-100` with `object-contain` pictures; each type's own controls: previous, next, and pause buttons for pictures, an in-frame status bar for window videos, and their existing controls for phone and watch videos; item captions that aren't `<figcaption>`s, the picture carousel's being a `<Caption detached>`; expansion of the current item, padded in the `Lightbox` iff the carousel is |
| `GroupBody`        | `figures.tsx`   | `visuals: GroupItem[]`, `align?: "center" \| "start"` (defaults to `"center"`)                                                                                                                                                                                                                          | The subgrid (bodies in one row, aligned by `align`, and captions in the next; stacked on narrow viewports); forwarding `captionStyle`; scaling `sizes` by its column count. It renders each item through `FigureFrame`, a file-private part of `Figure` that takes the layout context authors can't write                                                                                                                                                                                                                                                                                                                                                                   |
| `CalloutBody`      | `cards.tsx`     | `callout: Callout`, `tone?` = `"normal"`                                                                                                                                                                                                                                                                | A `Card` in the layout of `callout.kind`: an eyebrow above plain text, or a large icon beside a paragraph                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `TestimonialsBody` | `cards.tsx`     | `quotes: Quote[]`, `tone?` = `"normal"`                                                                                                                                                                                                                                                                 | One quote: a single card. Several: masonry columns (`columns-1 sm:columns-2`). `featured` styling per quote; each attributed quote is a `<figure>` with its attribution (its `mark`, if any, beside the linked name and the title) as `<figcaption>`, and each other quote a bare `<blockquote>`                                                                                                                                                                                                                                                                                                                                                                            |
| `CardsBody`        | `cards.tsx`     | `cards: CardItem[]`, `columns?: 2 \| 3`, `headingLevel?: 3 \| 4 = 3`, `tone?` = `"normal"`; its `caption?: ReactNode` is `Figure`'s                                                                                                                                                                     | A grid of `Card`s (each in an `<li>`), each with an icon, a title (an `<h3>` or `<h4>`), and a body                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

```ts
// As settled in implementation-plan.md. Exactly one of `pictures` and
// `videos`, one branch per carousel branch of `FigureProps`
export type CarouselBodyProps = {
  noCaption?: boolean; // also set by Figure for a carousel-wide caption
  sizes: string; // supplied by Figure; used by pictures only
} & (
  | {
      pictures: Picture[];
      itemDuration?: number; // = 5000 (ms)
      aspectRatio?: number; // = 16 / 9
      paddingClassName?: string; // e.g., "p-3 sm:p-5"; omit for none
      itemName?: string; // = "image"; e.g., "photo", "diagram"
      expandable?: boolean; // = false
      videos?: never;
    }
  // Each video branch also declares the picture-only members `?: never`,
  // and its `videos` share one aspect ratio, which `videos[0]` sets
  | { videos: Video<"window">[]; expandable?: boolean; pictures?: never }
  | {
      videos: Video<"phone">[] | Video<"watch">[]; // one device
      expandable?: never;
      pictures?: never;
    }
);
```

### Carousel captions

A carousel's captions follow four rules:

1. By default, its controls show the `caption` of the current `Picture` or `Video`, in a place set by its type.
2. `noCaption` on its `Figure` hides those item captions.
3. A `caption` on its `Figure` replaces them with one caption for the whole carousel, which `Figure` renders and which stays the same whichever item is shown. `Figure` passes `noCaption` to the `CarouselBody` to hide the item captions.
4. An item without a `caption` leaves its caption's place blank, so that the layout doesn't change between items. There are three exceptions. A window carousel's status bar drops its caption column for that item, and its tracks fill the bar. A phone or watch carousel's step falls back to the video's `alt`, so that every step is named. And a picture carousel none of whose pictures has a caption drops its caption row.

A carousel takes `caption`, `noCaption`, or neither, never both. `CarouselBody` takes `noCaption` only so that `Figure` can pass it on.

```ts
// figures.tsx
/**
 * Like `Omit`, but applied to each member of a union separately
 * (plain `Omit` would collapse the union to its common keys).
 */
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown
  ? Omit<T, K>
  : never;

/** A {@link Visual} laid out by a {@link GroupBody}. */
type GroupItem = DistributiveOmit<
  Exclude<Visual, { kind: "group" }>,
  "width" | "captionStyle"
>;

// cards.tsx (file-private, with `TONE_CLASS_NAMES`; `figures.tsx`
// gets it only through `CalloutBodyProps`, `TestimonialsBodyProps`,
// and `CardsBodyProps`)
/** The card surface that a {@link Card} paints. */
type Tone = "normal" | "inset"; // = "normal"; `bg-base-200` / `bg-base-100`
```

Each body's props type includes what `Figure` supplies to it, and `FigureProps` omits those members from what callers can pass: `sizes` from the picture, split-picture, and carousel branches, `noCaption` from the carousel branches (which take `CarouselCaption`'s instead), and `width` and `captionStyle` from the group branch (`GroupBodyProps` requires both).

## Shared parts

- **`Lightbox`** (`dialogs.tsx`, client): `({ label, device?, aspectRatio, controls?, onClose, children })`. It owns the modal `<dialog>`, the close button, closing on Escape and backdrop clicks, and sizing as large as the viewport allows at `aspectRatio`. Its chrome follows `device`. For a window video, it's a `"static"` `DeviceFrame` with `children` on its screen and `controls` in its `footer`, to which it forwards its `aspectRatio`. With `device` omitted (pictures), it's a plain card with a title bar. The close button sits in a positioned wrapper over the chrome, since a window's title bar is padding that `DeviceFrame`'s `overlay` can't reach. For now, `device` can only be `"window"`: the phone mockup and watch bezel are deferred until something needs them, and the `Lightbox`'s doc comment carries `@privateRemarks` on how to add them. The close button reads "Close" whatever the `Lightbox` shows, and a video's labels use `video.alt`. It replaces `ExpandedFigure` and `ExpandedVideo`. `PictureBody` and picture carousels render it directly. Videos go through `ScrubbingPlayer` (`dialogs.tsx`, client), which renders the `Lightbox` itself because its `<video>` and control bar share state but go in separate slots. `VideoBody` and window-video carousels render the `ScrubbingPlayer`.
- **`DeviceFrame`** (`devices.tsx`): it owns every device's chrome (`FRAME_CLASS_NAMES`), so it moves with that chrome from `videos.tsx` into `devices.ts`, which is renamed `devices.tsx`. `VideoBody`, video carousels, and the `Lightbox` all use it, so each device's shell exists once (#7). It takes a required `aspectRatio`, the ratio of its screen, which each caller derives from `video.width / video.height`: `VideoBody` from its video, video carousels from `videos[0]`, and the `Lightbox` by forwarding its own `aspectRatio` (which `ScrubbingPlayer` derives likewise). So no class in `FRAME_CLASS_NAMES` depends on a video's size or ratio. In particular, the phone's corners scale with its width alone, in `cqw` (its frame's root and the frame itself are size containers). A required `kind` discriminates its props. An `"interactive"` frame (inline players) has a play/pause `<button>` for a screen and takes `label`, `paused`, `tracked?`, and `onTogglePlayback`. A `"static"` frame (the `Lightbox`) has a `<div>` for a screen and takes none of them. Both take `overlay?` and `footer?: ReactNode`. The footer renders where a `tracked` frame's track does (inside a window beneath its screen, else beneath the frame), and beneath the track when there is one. The window carousel puts its status bar in the footer. It also keeps today's invisible copy, which stops the page from shifting as captions change: a plain `"static"` `DeviceFrame` with every caption stacked in its footer, inside an `aria-hidden`, `invisible` `<div>` (`DeviceFrame` takes no `aria-hidden`). Under `noCaption`, or when no video has a caption, there are no captions to shift, so the copy is left out.
- **`Card`** (`cards.tsx`): `({ tone = "normal", flush = false, className?, children })`. It owns the card surface (border, background by `tone`, radius, and `p-5 sm:p-6` padding) for `CalloutBody`, `TestimonialsBody`, `CardsBody`, `ReceiptCard`, `RetentionChart`, and `CapabilityTable`. `ReceiptCard` and `RetentionChart` keep their own padding through `className`, since it's part of each drawing, and `CapabilityTable`, whose table pads its own cells, is `flush` (no padding).
- **Unchanged in role:** `controls.tsx`. In `playback.ts`, `useTimedCarousel` and `useVideoCarousel` merge into `useCarousel`. `devices.tsx` gains `PHONE_SCREEN_WIDTH` (412px) from `sections.tsx`, for phone-scaled pictures. `atoms.tsx` keeps `Caption` (which gains `detached`, which renders a `<p>` instead of a `<figcaption>` for a caption that isn't a `<figure>`'s, and `className`, which a picture carousel uses to stack its item captions), `Eyebrow` (below), `Paragraph`, and `ClientLogo`.
- **`Eyebrow`** (`atoms.tsx`) renders every small uppercase label: a `<p>` by default, or, with `isCaption` (which `captionStyle: "label"` sets), a centered `<figcaption>` with `text-box-trim`, like `Caption`'s. Its root is `flex` only when it has an icon, since `text-box-trim` has no effect on flex containers. Its text is `text-base-content/50`, or `text-primary` iff `highlighted`. Besides `isCaption` and `highlighted`, it gains `className`, which `SplitPictureBody` uses to center and trim its labels.
- **`Eyebrow`, looking ahead.** Three look-alikes outside this overhaul's scope will become `Eyebrow`s later (TODO.md): a `Feature`'s eyebrow, a `<span>` in `text-primary` inside the `<h4>` in `FeatureShowcase`; the case-study header's kicker, a `<p>` in `text-sm` and `text-primary`; and `AdditionalActivities`' heading, an `<h3>` in `text-base-content/50`. So the reworked `Eyebrow`'s API should leave room for rendering elements other than `<p>` and `<figcaption>` (a `<span>`, a heading) and for a larger size, even though v2 needs neither. So this overhaul adds only `isCaption` and `highlighted`, but takes `Eyebrow`'s element and size from internal lookups, so that adding those props later changes no existing caller. `@privateRemarks` in its doc comment explain how to add them.

## Feature layout (`sections.tsx`)

`FeatureShowcase` renders `visuals` and `asideVisuals` with `<Figure {...visual} />` and picks one of three layouts:

- **paired:** a subgrid in which the copy takes one row and each visual takes its own row, lined up with its partner and centered in that row. `asideVisuals` can't occur, because the types forbid it.
- **stacked:** used when there are no `asideVisuals`. Visuals sit beneath the copy.
- **split:** used when there are `asideVisuals`. Copy and `visuals` go in one column, and `asideVisuals` in the other. `reversed` alternates the sides.

Deleted: `isPortrait()`, `renderMedia()`, `PhoneScreenCrop`, `PHONE_SCREEN_CROP_SIZES` (`PHONE_SCREEN_WIDTH` moves to `devices.tsx`), and passing the headline as a video label.

## File map

```
src/app/work/
  types.ts       Device, Picture, Video, Callout, CardItem, Quote, Feature, FeatureGroup, …
  figures.tsx    Figure, Visual (= FigureProps), GroupBody, − FigureFrame, − width presets
  pictures.tsx   PictureBody, SplitPictureBody
  videos.tsx     VideoBody
  carousels.tsx  CarouselBody
  cards.tsx      Card, CalloutBody, TestimonialsBody, CardsBody, − Tone, − TONE_CLASS_NAMES
  dialogs.tsx    Lightbox, ScrubbingPlayer (which renders the Lightbox for videos)
  atoms.tsx      Caption (+ detached), Eyebrow (+ isCaption, highlighted), Paragraph, ClientLogo
  controls.tsx   ControlButton, Floating…Button, ProgressTrack(s), ProgressSteps
  playback.ts    play, usePlaybackState, useConditionalPlayback, useCarousel, …
  devices.tsx    DeviceFrame, − FRAME_CLASS_NAMES, − WINDOW_CLASS_NAMES, PORTRAIT_FRAME_WIDTH_CLASS_NAMES, PHONE_SCREEN_WIDTH
  sections.tsx   FeatureShowcase, FeatureGroupShowcase, Section, Subsection, …
  <route>/illustrations.tsx   route illustrations and all of their copy and data, incl. HesitationBubbles + HESITATIONS
  <route>/content.tsx         copy that isn't part of an illustration: PICTURES, VIDEOS, carousel lists, cards, quotes, captions, FEATURE_GROUPS
```

Imports flow only from a route's `illustrations.tsx` to its `content.tsx`, never back (e.g., `NUM_GRANT_OPPORTUNITY_PAGES`, V7).

## Migration

| V#  | Today                             | Becomes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `Figure`                          | `<Figure kind="picture" picture={…} expandable? width? />`. The dendrogram + usability pair (with `align: "start"`) and the system-mapping pair become `kind: "group"`                                                                                                                                                                                                                                                                                                                                   |
| 2   | `ExpandedFigure`                  | `Lightbox` (`dialogs.tsx`) inside `PictureBody` / `CarouselBody`                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 3   | `FeatureMedia` `"picture"`        | `{ kind: "picture", picture }`. Phone crops set `device: "phone"` on the asset                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 4   | `"labeled-pictures"`              | `{ kind: "group", captionStyle: "label", visuals: [{ kind: "picture", … }, …] }`                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 5   | `PhoneScreenCrop`                 | Absorbed into `PictureBody` (phone scale)                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 6   | `SplitPicture`                    | Moves to `pictures.tsx` as a shared component, since nothing in it is specific to VG; its labels are still its pictures' captions in `PICTURES`. It drops its own `<figure>`, and its labels stay inside it as plain `Eyebrow`s, so its `Figure` is uncaptioned and thus a `<div>`. It becomes the `"split-picture"` kind, rendered by `SplitPictureBody`, which gets its `sizes` from `Figure` like any body: `{ kind: "split-picture", left: PICTURES.communityOriented, right: PICTURES.dataDriven }` |
| 7   | `PageFan`                         | Custom branch with `caption={GRANT_OPPORTUNITY_CAPTION}`. De-parameterized in this overhaul: its pages and AT label move into `illustrations.tsx`, and TODO.md's line goes. `illustrations.tsx` exports `NUM_GRANT_OPPORTUNITY_PAGES` (16), from which it builds the pages, and `content.tsx` imports it for the caption                                                                                                                                                                                 |
| 8   | Inline swap between two layouts   | `PICTURES.swapStatuses` with `compact` → `{ kind: "picture" }`                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 9   | `StakeholderDiagram`              | Custom branch, `width="small"` replaces the caller's `max-w-80`                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 10  | `ReceiptComparison`               | Custom branch; `ReceiptCard` built on `Card`                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 11  | `NearbyIllustration`              | Custom branch                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 12  | `RetentionChart`                  | Custom branch with `caption`; its surface built on `Card`                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 13  | `ConnectionStaircase`             | Custom branch with `caption`                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 14  | `FirstDateTimelines`              | Custom branch; its timeline labels use `Eyebrow`, with "A helpful nudge" `highlighted`                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 15  | `CapabilityTable`                 | Custom branch (JSX in `FEATURE_GROUPS`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 16  | Hesitation bubbles                | `HesitationBubbles` (`illustrations.tsx`, with `HESITATIONS`) via the custom branch with `caption`                                                                                                                                                                                                                                                                                                                                                                                                       |
| 17  | Principles cards                  | `{ kind: "cards", cards: DESIGN_PRINCIPLES, columns: 2, headingLevel: 4, tone: "inset", caption: DESIGN_PRINCIPLES_CAPTION }`                                                                                                                                                                                                                                                                                                                                                                            |
| 18  | NSR services cards                | `{ kind: "cards", cards: SERVICES, columns: 3 }`                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 19  | Award card                        | `{ kind: "callout", callout: { kind: "mark", icon: Award, body: … } }`                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 20  | Testimonial grids                 | `{ kind: "testimonials", quotes: […] }`                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 21  | `Callout`                         | `{ kind: "callout", callout: GUIDING_QUESTION }`, an `"eyebrow"` callout                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 22  | Featured `Testimonial`            | `{ kind: "testimonials", quotes: [{ …, featured: true }] }`                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 23  | `PhotoCarousel`                   | `{ kind: "carousel", pictures, aspectRatio: 4 / 3, itemName: "photo", width: "large" }` (no padding, so `object-cover` on `bg-base-300`). Each photo's linked caption moves to `Picture.caption`                                                                                                                                                                                                                                                                                                         |
| 24  | `DiagramCarousel`                 | `{ kind: "carousel", pictures: USER_FLOWS, itemDuration: 10000, paddingClassName: "p-3 sm:p-5", itemName: "diagram", expandable: true, caption: USER_FLOWS_CAPTION }` (16:9 is the default)                                                                                                                                                                                                                                                                                                              |
| 25  | `LoopingVideo`                    | `VideoBody` via `{ kind: "video", video }`                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 26  | `DeviceFrame`                     | Moves to `devices.tsx` and gains `kind` (`"interactive"` or `"static"`) and `footer`; also used for window carousels and the `Lightbox`                                                                                                                                                                                                                                                                                                                                                                  |
| 27  | `ExpandedVideo`                   | `ScrubbingPlayer` (`dialogs.tsx`), which renders the `Lightbox` with its `<video>` as `children` and its control bar as `controls`                                                                                                                                                                                                                                                                                                                                                                       |
| 28  | `FeatureMedia` `"video"`          | `{ kind: "video", video: VIDEOS.x, noCaption: true }`, because the asset's caption belongs to its header-carousel role. The five window videos in VG's features (`search`, `sources`, `analysis`, `noWriting`, and `conversation`) also take `expandable: true`, which keeps today's expand buttons                                                                                                                                                                                                      |
| 29  | `VideoCarousel`                   | `{ kind: "carousel", videos: <window videos>, expandable: true }`                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 30  | `DeviceVideoCarousel`             | `{ kind: "carousel", videos: <phone videos> }`                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 31  | `"video-carousel"`                | `{ kind: "carousel", videos: <watch videos> }` in `asideVisuals`                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 32  | `"illustration"`                  | Custom branch `{ children }`                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 33  | Hand-built `<figure>` + `Caption` | Custom branch with `caption`                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

Content moves: `DEMOS` / `WATCH_DEMOS` become `VIDEOS` (`satisfies Record<string, Video>`, so that each `device` keeps its literal type, which the one-device carousels and the `width` restrictions rely on) plus per-carousel arrays that reference them. `PICTURES` uses `satisfies` too, so that phone-scaled pictures are told apart. Each feature's `media` becomes `visuals` / `asideVisuals`, put by hand according to today's layout (portrait videos and carousels go in `asideVisuals`). `SERVICES` and `DESIGN_PRINCIPLES` are reshaped into `CardItem`s, and the testimonial strings into `Quote`s. `HESITATIONS` moves into `illustrations.tsx`. Each `Video`'s `alt` is seeded from its accessible name today (its caption, else its feature's headline), and TODO.md flags the alts for review.

## The v1 inconsistencies, revisited

| #                                   | Status        | How                                                                                                                                                                               |
| ----------------------------------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 Caption channels                  | Resolved      | One rule; `Figure` renders every caption                                                                                                                                          |
| 2 Uppercase labels                  | Resolved      | `Eyebrow` renders them all: `captionStyle: "label"` (V4) and the labels in V6 and V14                                                                                             |
| 3 `<figure>` semantics              | Resolved      | One rule, applied by `Figure`: a `<figure>` iff captioned                                                                                                                         |
| 4 Five ways to handle accessibility | Partly        | `Video.alt` fixes video names, and `PageFan` joins V9, V11, and V13's strategy once de-parameterized. The remaining strategies each suit their content; unifying them is deferred |
| 5 Expandability rules               | Resolved      | Opt-in `expandable` on three bodies; one `Lightbox`                                                                                                                               |
| 6 `device` meanings                 | Resolved      | `device` is the screen an asset was captured from                                                                                                                                 |
| 7 Window shell duplicated           | Resolved      | `DeviceFrame` owns every device's shell, the `Lightbox`'s included, and videos carry intrinsic sizes, from which each screen takes its aspect ratio                               |
| 8 Sizing                            | Resolved      | `width` presets set the max-width and `sizes`                                                                                                                                     |
| 9 Content in illustration files     | Made the rule | Copy that's part of an illustration lives in `illustrations.tsx`; V8 is resolved by `Picture.compact`                                                                             |
| 10 `FeatureMedia` covers a subset   | Resolved      | Features take any `Visual`                                                                                                                                                        |
| 11 Card recipe                      | Resolved      | `Card`                                                                                                                                                                            |
| 12 Page-level duplication           | Resolved      | `"testimonials"` kind; `Figure` owns the gap                                                                                                                                      |
| 13 Video labels                     | Resolved      | `Video.alt` is each video's accessible name everywhere                                                                                                                            |
| 14 Circular type import             | Accepted      | `types.ts` imports `Visual` from `figures.tsx` with `import type`                                                                                                                 |
