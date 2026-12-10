# Visuals in case studies: target architecture (v3)

This spec describes the target architecture for every **visual** in the case studies under `src/app/work/`. It records the decisions made on 2026-12-08 (D1–D16, then D17–D29 from four rounds of answers to the open questions), the API they imply, the file each piece lives in, and how each of today's visuals migrates to it. It builds on `docs/architectures/visuals-v1/enumeration.md`, whose scope definition, `V1`–`V33` IDs, and inconsistencies `#1`–`#14` it reuses. Nothing here is implemented yet. All [open questions](#open-questions) are answered. Names and signatures that a decision fixed are binding. The rest (e.g., the exact shapes of `CarouselBodyProps` and `Lightbox`'s props, and the `useCarousel()` signature) are sketches for the implementation plan to settle.

## Decisions

| #   | Decision                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Rationale                                                                                                                                                                                                                             |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | **One description.** Every visual is described by one `Visual` type, which _is_ `FigureProps`. Pages write `<Figure kind=… />`, and `Feature`s hold `Visual` data that `FeatureShowcase` spreads into `<Figure {...visual} />`. `FeatureMedia` and `renderMedia()` are deleted.                                                                                                                                                                               | The two entry points (#10) can't drift if they're the same props.                                                                                                                                                                     |
| D2  | **`Figure` shell + bodies.** `Figure` owns the outer element (a `<figure>` iff it renders a caption, D27), the caption (resolving it and rendering it), the width preset, and dispatch on `kind`. Each body owns its content and interaction state but never the outer element or the `Figure`'s caption.                                                                                                                                                     | One caption pipeline (#1) and one rule for semantics (#3). `Figure` doesn't decide expandability, because some contents (e.g., card grids) can't expand.                                                                              |
| D3  | **Captions are properties of the things they caption.** An asset-backed kind takes its caption from its asset and has **no** `caption` prop; `noCaption` suppresses it. A collection that a caption describes as a whole (a carousel, a card grid) takes `caption?` itself. The custom branch takes an optional `caption`.                                                                                                                                    | No asset currently needs two different captions. Every reuse (8 videos captioned in header carousels, uncaptioned in features) is suppression, which `noCaption` covers.                                                              |
| D4  | **Carousel captions.** A carousel-wide `caption` renders as the Figure's caption and suppresses the item captions. Otherwise, the carousel's controls show the item captions, in a place set by its layout. `noCaption` suppresses both kinds.                                                                                                                                                                                                                | Where item captions belong depends on the carousel's layout (control row vs. steps beside a frame).                                                                                                                                   |
| D5  | **Expansion is opt-in per body.** `PictureBody`, `VideoBody`, and `CarouselBody` take `expandable = false` and own their expanded state and content. One shared `Lightbox` owns the modal. Nothing expands unless asked, on any device.                                                                                                                                                                                                                       | Replaces four expansion rules (#5) and two modals (#7).                                                                                                                                                                               |
| D6  | **One `CarouselBody`** replaces all four carousels. A carousel holds only pictures, or only videos of a single `device` (O5), which the types enforce through `Video<D>` (D23). Videos advance when they end; pictures advance after `itemDuration`. Each type keeps its own controls: picture carousels keep their previous/next/pause buttons, window-video carousels their in-frame status bar, and phone and watch carousels their current controls (O4). | One component. Uniform items keep each carousel's frame and controls well defined, and each type's controls already suit its content.                                                                                                 |
| D7  | **`device` has one meaning: the screen an asset was captured from.** It's required on `Video`, and a video is framed in its `DeviceFrame`. On `Picture` it's optional and can only be `"phone"`: such a picture (part of a phone's screen) is drawn at the scale of a phone `DeviceFrame` (O6).                                                                                                                                                               | Removes the double meaning (#6). No window or watch picture needs device scale.                                                                                                                                                       |
| D8  | **`Video` replaces `Demo`.** It carries a required intrinsic `alt`, which is its accessible name everywhere, plus `width`, `height`, `device`, and an optional default `caption`.                                                                                                                                                                                                                                                                             | An asset's name no longer depends on where it's shown (#13). The `Lightbox` stops hard-coding 1920×1200 (#7).                                                                                                                         |
| D9  | **Groups are a kind:** `kind: "group"` lays child `Visual`s on a subgrid so their bodies share one row and their captions the next. `captionStyle: "caption" \| "label"` is a Figure prop, and a group can set it for all of its items. Groups take no caption of their own (O1).                                                                                                                                                                             | Pages and features both get groups. `labeled-pictures` and the hand-written subgrid pairs fold into it (#2, #12). A visual whose parts share one caption is a custom illustration, like `SplitPicture`.                               |
| D10 | **Cards.** A shared `Card` atom owns the card surface, including its `tone` (D24). The text visuals become kinds built on it: `"callout"` (one `CalloutBody` with two variants, `"eyebrow"` and `"mark"`, O9, O19), `"testimonials"`, and `"cards"` (whose titles are headings, D25).                                                                                                                                                                         | Dedupes the card recipe (#11) and the testimonial grids (#12). Features can use text visuals too.                                                                                                                                     |
| D11 | **Route illustrations keep their data and AT text in-file** (generalized by D28). They're reached through the custom branch, including from `Feature` data (JSX in `content.tsx` there is an accepted exception).                                                                                                                                                                                                                                             | That data is part of the illustration, so it belongs with the drawing code.                                                                                                                                                           |
| D12 | **Width presets.** `width?: "full" \| "large" \| "medium" \| "small"` (default `"full"`) sets both the max-width and the images' `sizes`. Groups scale `sizes` by their column count. There's no `sizes` escape hatch.                                                                                                                                                                                                                                        | Replaces 10 hand-written `sizes` strings and ad hoc max-widths (#8).                                                                                                                                                                  |
| D13 | **Art direction on the asset.** `Picture.compact?: Picture` is shown whenever the container is narrower than the main picture's intrinsic width.                                                                                                                                                                                                                                                                                                              | Generalizes V8 and takes markup out of `content.tsx` (#9).                                                                                                                                                                            |
| D14 | **Explicit feature layout.** `Feature` has `visuals?` and `asideVisuals?` (no portrait inference); the layout is split iff `asideVisuals` is non-empty. Paired groups can't have `asideVisuals`, which the types enforce.                                                                                                                                                                                                                                     | Explicit beats inferred, and `isPortrait()` disappears.                                                                                                                                                                               |
| D15 | **Naming:** bodies are the kind + `Body`. Asset types keep their short names (`Picture`, `Video`).                                                                                                                                                                                                                                                                                                                                                            | The suffix marks "renders inside a `Figure`" and avoids clashing with the asset types.                                                                                                                                                |
| D16 | **Files:** one plural-noun file per role in `src/app/work/` (see [the file map](#file-map)).                                                                                                                                                                                                                                                                                                                                                                  | Follows the project conventions.                                                                                                                                                                                                      |
| D17 | **`Lightbox` chrome follows its content (O8).** A window video gets a window mockup, a phone video a phone mockup, and a watch video a bezel (as outside the `Lightbox`). A picture gets a plain card with a title bar.                                                                                                                                                                                                                                       | An expanded video still looks like the device it was shown in.                                                                                                                                                                        |
| D18 | **Picture-carousel framing is set by props (O3).** `aspectRatio` is a number that defaults to `16 / 9` (O24). There's no padding unless `paddingClassName` is set (e.g., `"p-3 sm:p-5"`, so that padding can vary by breakpoint, O25). Padding also switches the frame's background from `bg-base-300` to `bg-base-100` and the pictures' fit from `object-cover` to `object-contain` (O26).                                                                  | Photos (4:3, edge to edge) and diagrams (16:9, padded, seen whole) differ in framing, not in behavior.                                                                                                                                |
| D19 | **`Eyebrow` renders every small uppercase label (O12).** `captionStyle: "label"` renders `<Eyebrow isCaption>` (O17), which renders a centered `<figcaption>` with `text-box-trim` (like `Caption`) instead of a `<p>`. `highlighted` switches its text from `text-base-content/50` to `text-primary` (O27). The labels inside `SplitPicture` and `FirstDateTimelines` use `Eyebrow` too.                                                                     | One look, one component (#2).                                                                                                                                                                                                         |
| D20 | **No `className` on `Figure` (O14).**                                                                                                                                                                                                                                                                                                                                                                                                                         | Width presets and groups cover today's uses.                                                                                                                                                                                          |
| D21 | **The hesitation bubbles become an illustration (O15):** `HesitationBubbles` in `rendezvous-and-meet-cute/illustrations.tsx`, reached through the custom branch. `HESITATIONS` (the quotes and their reasons) moves with it (O21, D28).                                                                                                                                                                                                                       | Markup this specific to one page is a route illustration.                                                                                                                                                                             |
| D22 | **A group owns its items' layout (O2).** Items in a group can't set `width` or `captionStyle`, and groups can't nest; the types enforce both (`GroupItem`). To narrow the items, set `width` on the group, which narrows every column.                                                                                                                                                                                                                        | Equal columns stay equal, and `sizes` is simply the group's preset divided by its column count.                                                                                                                                       |
| D23 | **`width` exists only where it has an effect (O7).** `Video` is generic (`Video<D extends Device>`, O22), and the union splits so that `width` is `never` on phone and watch videos and carousels and on phone-scaled pictures. `Figure` takes a phone-scaled picture's `sizes` from its device.                                                                                                                                                              | Phone and watch frames and phone-scaled pictures size themselves so that every device of one kind appears at one scale. No preset could change them without breaking that.                                                            |
| D24 | **Card tone is explicit (O10).** `Card` and the kinds built on it (`"callout"`, `"testimonials"`, `"cards"`) take `tone?: "normal" \| "inset"`, defaulting to `"normal"` (`bg-base-200`). `"inset"` (`bg-base-100`) is for cards on a `bg-base-200` surface, such as an `ActivityAccordionItem`.                                                                                                                                                              | Stated where the visual is placed, so it's visible in the data.                                                                                                                                                                       |
| D25 | **Card titles are headings (O11).** `CardsBody` takes `headingLevel?: 3 \| 4`, defaulting to 3, which sets the title's element.                                                                                                                                                                                                                                                                                                                               | Keeps today's semantics and heading navigation (WCAG 1.3.1).                                                                                                                                                                          |
| D26 | **The type-only import cycle is accepted (O13).** `types.ts` imports `Visual` from `figures.tsx` with `import type`.                                                                                                                                                                                                                                                                                                                                          | Erased at compile time, so it costs nothing at runtime, and it matches `types.ts`'s existing type-only cycles.                                                                                                                        |
| D27 | **A visual is a `<figure>` iff `Figure` renders a caption for it (O16).** Otherwise its outer element is a `<div>`.                                                                                                                                                                                                                                                                                                                                           | A `<figure>` without a `<figcaption>` has no accessible name.                                                                                                                                                                         |
| D28 | **Authored copy lives with what it's part of (O21).** Copy that's part of an illustration (its labels, quotes, AT text, and data) lives in `illustrations.tsx`, which is its preferred home. `content.tsx` holds copy that's not part of an illustration, including the captions that `Figure` renders.                                                                                                                                                       | An illustration and its words change together. `PageFan` follows this rule once TODO.md's "De-parameterize `PageFan`" is done, which also gives it the same AT strategy as V9, V11, and V13.                                          |
| D29 | **Only `Figure` makes a `<figure>`, plus attributed quotes (O23).** `SplitPicture`'s labels stay inside it as plain `Eyebrow`s, so its `Figure` is a `<div>`. In `TestimonialsBody`, an attributed quote is a `<figure>` whose `<figcaption>` is the attribution, and an unattributed quote is a bare `<blockquote>`. A carousel's item captions are never `<figcaption>`s: each item is named by its own `alt`, and its visible caption is plain text.       | D27's rule, applied inside bodies. A `<figcaption>` must be the first or last child of its `<figure>`, which a caption in a status bar or beside a frame can't be, and a figure whose name changes every few seconds isn't announced. |

## Types (`types.ts`)

```ts
/** The screen an asset was captured from. */
export type Device = "window" | "phone" | "watch";

export type Picture = {
  src: string;
  alt: string;
  width: number;
  height: number;
  device?: "phone"; // part of a phone's screen, drawn at its scale (D7)
  caption?: ReactNode; // the default caption
  expanded?: Picture; // a detail variant shown in the Lightbox
  compact?: Picture; // shown when the container is narrower than `width`
};

// Generic so that the types can require one device per carousel (D6)
// and allow `width` only on window videos (D23)
export type Video<D extends Device = Device> = {
  src: string;
  alt: string; // accessible name everywhere
  width: number;
  height: number;
  device: D;
  caption?: ReactNode;
};

// One component, two variants (D10, O19)
export type Callout =
  // The Guiding Question: an eyebrow (icon + heading) above bold text
  | { kind: "eyebrow"; heading: string; icon?: LucideIcon; body: ReactNode }
  // The Award card: a large icon beside a paragraph, no heading
  | { kind: "mark"; icon: LucideIcon; body: ReactNode };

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
type Width = "full" | "large" | "medium" | "small"; // = "full"

// A branch whose body fills its `Figure` (so `width` applies)
// or sizes itself from its device (so `width` is forbidden, D23)
type Sized<T> = T & { width?: Width };
type SelfSized<T> = T & { width?: never };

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
  | Sized<{ kind: "video"; noCaption?: boolean; video: Video<"window"> }>
  | SelfSized<{
      kind: "video";
      noCaption?: boolean;
      video: Video<"phone" | "watch">;
    }>
  | Sized<{ kind: "carousel"; pictures: Picture[] }> // caption XOR noCaption
  | Sized<{ kind: "carousel"; videos: Video<"window">[] }>
  | SelfSized<{ kind: "carousel"; videos: Video<"phone">[] | Video<"watch">[] }>
  | Sized<{ kind: "group" } & GroupBodyProps> // no caption (D9)
  | Sized<{ kind: "callout" } & CalloutBodyProps>
  | Sized<{ kind: "testimonials" } & TestimonialsBodyProps>
  | Sized<{ kind: "cards" } & CardsBodyProps> // caption?
  | Sized<{ kind?: never; caption?: ReactNode; children: ReactNode }>
);

/** A visual, described as data. */
export type Visual = FigureProps;
```

`Figure` owns:

- **The outer element:** a `<figure>` iff it renders a caption, and a `<div>` otherwise (D27). So every captioned visual is a `<figure>`, and no `<figure>` lacks an accessible name.
- **Caption resolution:**
  - `picture.caption`, `video.caption`, or the carousel's or card grid's own `caption`, unless `noCaption` is set.
  - `caption` on the custom branch.
  - Nothing for groups (D9), callouts, or testimonials.
- **Caption markup:** `Caption` for `"caption"`, and `<Eyebrow isCaption>` for `"label"` (D19).
- **The gap between the body and the caption:** one value everywhere (today it's 4, 6, or 8).
- **The width preset,** on the branches that allow one (D23): a centered max-width (`small` 320px, `medium` 448px, `large` 576px, `full` the content column) and the `sizes` string it hands its body. A phone-scaled picture's `sizes` comes from its device instead.
- **Dispatch:** `kind` → body.

`Figure` takes no `className` (D20). It stays a server component; the bodies that need state are client components.

## Bodies

| Body               | File            | Props (beyond what `Figure` supplies)                                                                                                                                                                               | Owns                                                                                                                                                                                                                                                                                                                                                         |
| ------------------ | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `PictureBody`      | `pictures.tsx`  | `picture: Picture`, `expandable?: boolean = false`                                                                                                                                                                  | `<Image>` (rounded); drawing at phone scale when `picture.device` is `"phone"` (replaces `PhoneScreenCrop`); the container query that swaps in `picture.compact`; expansion state and `Lightbox` > `picture.expanded ?? picture`                                                                                                                             |
| `VideoBody`        | `videos.tsx`    | `video: Video`, `expandable?: boolean = false`                                                                                                                                                                      | `DeviceFrame(video.device)` > `<video>` (muted, looping, plays while in view, paused by default under `prefers-reduced-motion`); a progress track; expansion state and `Lightbox` > a time-synced player with scrubber                                                                                                                                       |
| `CarouselBody`     | `carousels.tsx` | `pictures: Picture[]` (with `itemDuration?: number = 5000` ms, `aspectRatio?: number = 16 / 9`, `paddingClassName?: string`) or `videos` of one device; `expandable?: boolean = false`; `caption?` XOR `noCaption?` | Current index, paused state, and progress via `useCarousel()`; advance (videos on end, pictures after `itemDuration`); framing of pictures by `aspectRatio` and `paddingClassName`, with the background and fit following whether there's padding (D18); each type's own controls (D6); item captions as plain text (D4, D29); expansion of the current item |
| `GroupBody`        | `figures.tsx`   | `visuals: GroupItem[]` (D22)                                                                                                                                                                                        | The subgrid (bodies in one row, captions in the next; stacked on narrow viewports); forwarding `captionStyle`; scaling `sizes` by its column count                                                                                                                                                                                                           |
| `CalloutBody`      | `cards.tsx`     | `callout: Callout`, `tone?` = `"normal"`                                                                                                                                                                            | A `Card` in the layout of `callout.kind`: an eyebrow above bold text, or a large icon beside a paragraph (D10)                                                                                                                                                                                                                                               |
| `TestimonialsBody` | `cards.tsx`     | `quotes: Quote[]`, `tone?` = `"normal"`                                                                                                                                                                             | One quote: a single card. Several: masonry columns (`columns-1 sm:columns-2`). `featured` styling per quote; each attributed quote is a `<figure>` with its attribution as `<figcaption>`, and each other quote a bare `<blockquote>` (D29)                                                                                                                  |
| `CardsBody`        | `cards.tsx`     | `cards: CardItem[]`, `columns?: 2 \| 3`, `headingLevel?: 3 \| 4 = 3`, `tone?` = `"normal"`, `caption?: ReactNode`                                                                                                   | A grid of `Card`s, each with an icon, a title (an `<h3>` or `<h4>`, D25), and a body                                                                                                                                                                                                                                                                         |

```ts
// Sketch. Exactly one of `pictures` and `videos`
export type CarouselBodyProps = {
  expandable?: boolean; // = false
} & (
  | {
      pictures: Picture[];
      itemDuration?: number; // = 5000 (ms)
      aspectRatio?: number; // = 16 / 9 (D18)
      paddingClassName?: string; // e.g., "p-3 sm:p-5"; omit for none (D18)
      videos?: never;
    }
  | {
      videos: Video<"window">[] | Video<"phone">[] | Video<"watch">[]; // D6
      pictures?: never;
    }
);
```

```ts
// figures.tsx (D22)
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

/** The card surface that a {@link Card} paints (D24). */
type Tone = "normal" | "inset"; // = "normal"; `bg-base-200` / `bg-base-100`
```

Each body's props type omits what `Figure` supplies (`sizes`, `captionStyle`) from what callers can pass.

## Shared parts

- **`Lightbox`** (`dialogs.tsx`, client): `({ label, device?, aspectRatio, onClose, children })`. It owns the modal `<dialog>`, its chrome, the close button, closing on Escape and backdrop clicks, and sizing as large as the viewport allows at `aspectRatio`. The chrome follows `device` (D17): a window mockup, a phone mockup, or a watch bezel (via `DeviceFrame`), or a plain card with a title bar when `device` is omitted (pictures). It replaces `ExpandedFigure` and `ExpandedVideo`; the scrubbing player becomes content that `VideoBody` and `CarouselBody` put inside it.
- **`DeviceFrame`** (`videos.tsx`): unchanged in role. Now also used by `CarouselBody` for window recordings and by `Lightbox` for its video chrome, so each device's shell exists once (#7).
- **`Card`** (`cards.tsx`): `({ tone = "normal", className?, children })`. It owns the card surface (border, background by `tone`, radius, padding) for `CalloutBody`, `TestimonialsBody`, `CardsBody`, `ReceiptCard`, `RetentionChart`, and (as a variant) `CapabilityTable` (D24).
- **Unchanged in role:** `controls.tsx`. In `playback.ts`, `useTimedCarousel` and `useVideoCarousel` merge into `useCarousel`. `devices.ts` gains `PHONE_SCREEN_WIDTH` (412px) from `sections.tsx`, for phone-scaled pictures (D7). `atoms.tsx` keeps `Caption`, `Eyebrow` (which gains `isCaption` and `highlighted`, D19), `Paragraph`, and `ClientLogo`.
- **`Eyebrow`, looking ahead.** Three look-alikes outside this overhaul's scope will become `Eyebrow`s later (TODO.md): a `Feature`'s eyebrow, a `<span>` in `text-primary` inside the `<h4>` in `FeatureShowcase`; the case-study header's kicker, a `<p>` in `text-sm` and `text-primary`; and `AdditionalActivities`' heading, an `<h3>` in `text-base-content/50`. So the reworked `Eyebrow`'s API should leave room for rendering elements other than `<p>` and `<figcaption>` (a `<span>`, a heading) and for a larger size, even though v2 needs neither. The implementation plan has to account for this.

## Feature layout (`sections.tsx`)

`FeatureShowcase` renders `visuals` and `asideVisuals` with `<Figure {...visual} />` and picks one of three layouts:

- **paired:** a subgrid in which the copy takes one row and each visual takes its own row, lined up with its partner. `asideVisuals` can't occur, because the types forbid it.
- **stacked:** used when there are no `asideVisuals`. Visuals sit beneath the copy.
- **split:** used when there are `asideVisuals`. Copy and `visuals` go in one column, and `asideVisuals` in the other. `reversed` alternates the sides.

Deleted: `isPortrait()`, `renderMedia()`, `PhoneScreenCrop`, `PHONE_SCREEN_CROP_SIZES` (`PHONE_SCREEN_WIDTH` moves to `devices.ts`), and passing the headline as a video label.

## File map

```
src/app/work/
  types.ts       Device, Picture, Video, Callout, CardItem, Quote, Feature, FeatureGroup, …
  figures.tsx    Figure, Visual (= FigureProps), GroupBody, − width presets
  pictures.tsx   PictureBody
  videos.tsx     VideoBody, DeviceFrame
  carousels.tsx  CarouselBody
  cards.tsx      Card, CalloutBody, TestimonialsBody, CardsBody
  dialogs.tsx    Lightbox (+ the scrubbing player it shows for videos)
  atoms.tsx      Caption, Eyebrow (+ isCaption, highlighted), Paragraph, ClientLogo
  controls.tsx   ControlButton, Floating…Button, ProgressTrack(s), ProgressSteps
  playback.ts    play, usePlaybackState, useConditionalPlayback, useCarousel, …
  devices.ts     WINDOW_CLASS_NAMES, PORTRAIT_FRAME_WIDTH_CLASS_NAMES, PHONE_SCREEN_WIDTH
  sections.tsx   FeatureShowcase, FeatureGroupShowcase, Section, Subsection, …
  <route>/illustrations.tsx   route illustrations and all of their copy and data (D28), incl. HesitationBubbles + HESITATIONS
  <route>/content.tsx         copy that isn't part of an illustration: PICTURES, VIDEOS, carousel lists, cards, quotes, captions, FEATURE_GROUPS
```

## Migration

| V#  | Today                             | Becomes                                                                                                                                                                |
| --- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `Figure`                          | `<Figure kind="picture" picture={…} expandable? width? />`. The dendrogram + usability pair and the system-mapping pair become `kind: "group"`                         |
| 2   | `ExpandedFigure`                  | `Lightbox` (`dialogs.tsx`) inside `PictureBody` / `CarouselBody`                                                                                                       |
| 3   | `FeatureMedia` `"picture"`        | `{ kind: "picture", picture }`. Phone crops set `device: "phone"` on the asset                                                                                         |
| 4   | `"labeled-pictures"`              | `{ kind: "group", captionStyle: "label", visuals: [{ kind: "picture", … }, …] }`                                                                                       |
| 5   | `PhoneScreenCrop`                 | Absorbed into `PictureBody` (phone scale, D7)                                                                                                                          |
| 6   | `SplitPicture`                    | Custom branch, uncaptioned, so a `<div>` (D27). It drops its own `<figure>`, and its labels stay inside it as plain `Eyebrow`s (D29)                                   |
| 7   | `PageFan`                         | Custom branch with `caption={GRANT_OPPORTUNITY_CAPTION}`. Once de-parameterized (TODO.md), its pages and AT label live in `illustrations.tsx` (D28)                    |
| 8   | Inline swap between two layouts   | `PICTURES.swapStatuses` with `compact` → `{ kind: "picture" }`                                                                                                         |
| 9   | `StakeholderDiagram`              | Custom branch, `width="small"` replaces the caller's `max-w-80`                                                                                                        |
| 10  | `ReceiptComparison`               | Custom branch; `ReceiptCard` built on `Card`                                                                                                                           |
| 11  | `NearbyIllustration`              | Custom branch                                                                                                                                                          |
| 12  | `RetentionChart`                  | Custom branch with `caption`; its surface built on `Card`                                                                                                              |
| 13  | `ConnectionStaircase`             | Custom branch with `caption`                                                                                                                                           |
| 14  | `FirstDateTimelines`              | Custom branch; its timeline labels use `Eyebrow`, with "A helpful nudge" `highlighted` (D19)                                                                           |
| 15  | `CapabilityTable`                 | Custom branch (JSX in `FEATURE_GROUPS`, per D11)                                                                                                                       |
| 16  | Hesitation bubbles                | `HesitationBubbles` (`illustrations.tsx`, with `HESITATIONS`) via the custom branch with `caption` (D21)                                                               |
| 17  | Principles cards                  | `{ kind: "cards", cards: DESIGN_PRINCIPLES, columns: 2, headingLevel: 4, tone: "inset", caption: DESIGN_PRINCIPLES_CAPTION }`                                          |
| 18  | NSR services cards                | `{ kind: "cards", cards: SERVICES, columns: 3 }`                                                                                                                       |
| 19  | Award card                        | `{ kind: "callout", callout: { kind: "mark", icon: Award, body: … } }`                                                                                                 |
| 20  | Testimonial grids                 | `{ kind: "testimonials", quotes: […] }`                                                                                                                                |
| 21  | `Callout`                         | `{ kind: "callout", callout: GUIDING_QUESTION }`, an `"eyebrow"` callout                                                                                               |
| 22  | Featured `Testimonial`            | `{ kind: "testimonials", quotes: [{ …, featured: true }] }`                                                                                                            |
| 23  | `PhotoCarousel`                   | `{ kind: "carousel", pictures, aspectRatio: 4 / 3 }` (no padding, so `object-cover` on `bg-base-300`). Each photo's linked caption moves to `Picture.caption`          |
| 24  | `DiagramCarousel`                 | `{ kind: "carousel", pictures: USER_FLOWS, itemDuration: 10000, paddingClassName: "p-3 sm:p-5", expandable: true, caption: USER_FLOWS_CAPTION }` (16:9 is the default) |
| 25  | `LoopingVideo`                    | `VideoBody` via `{ kind: "video", video }`                                                                                                                             |
| 26  | `DeviceFrame`                     | Unchanged; also used for window carousels                                                                                                                              |
| 27  | `ExpandedVideo`                   | The scrubbing player inside `Lightbox`                                                                                                                                 |
| 28  | `FeatureMedia` `"video"`          | `{ kind: "video", video: VIDEOS.x, noCaption: true }`, because the asset's caption belongs to its header-carousel role                                                 |
| 29  | `VideoCarousel`                   | `{ kind: "carousel", videos: <window videos>, expandable: true }`                                                                                                      |
| 30  | `DeviceVideoCarousel`             | `{ kind: "carousel", videos: <phone videos> }`                                                                                                                         |
| 31  | `"video-carousel"`                | `{ kind: "carousel", videos: <watch videos> }` in `asideVisuals`                                                                                                       |
| 32  | `"illustration"`                  | Custom branch `{ children }`                                                                                                                                           |
| 33  | Hand-built `<figure>` + `Caption` | Custom branch with `caption`                                                                                                                                           |

Content moves: `DEMOS` / `WATCH_DEMOS` become `VIDEOS` (`satisfies Record<string, Video>`, so that each `device` keeps its literal type for D6 and D23) plus per-carousel arrays that reference them. `PICTURES` uses `satisfies` too, so that phone-scaled pictures are told apart (D23). Each feature's `media` becomes `visuals` / `asideVisuals`, put by hand according to today's layout (portrait videos and carousels go in `asideVisuals`). `SERVICES` and `DESIGN_PRINCIPLES` are reshaped into `CardItem`s, and the testimonial strings into `Quote`s. `HESITATIONS` moves into `illustrations.tsx` (D28).

## The v1 inconsistencies, revisited

| #                                   | Status        | How                                                                                                                                                                                                    |
| ----------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1 Caption channels                  | Resolved      | One rule (D3, D4); `Figure` renders every caption                                                                                                                                                      |
| 2 Uppercase labels                  | Resolved      | `Eyebrow` renders them all: `captionStyle: "label"` (V4) and the labels in V6 and V14 (D19)                                                                                                            |
| 3 `<figure>` semantics              | Resolved      | One rule, applied by `Figure`: a `<figure>` iff captioned (D27)                                                                                                                                        |
| 4 Five ways to handle accessibility | Partly        | `Video.alt` fixes video names (D8), and `PageFan` joins V9, V11, and V13's strategy once de-parameterized (TODO.md). The remaining strategies each suit their content; unifying them is deferred (O16) |
| 5 Expandability rules               | Resolved      | D5                                                                                                                                                                                                     |
| 6 `device` meanings                 | Resolved      | D7                                                                                                                                                                                                     |
| 7 Window shell duplicated           | Resolved      | `DeviceFrame` + `Lightbox`; intrinsic video sizes                                                                                                                                                      |
| 8 Sizing                            | Resolved      | D12                                                                                                                                                                                                    |
| 9 Content in illustration files     | Made the rule | D11, D28 (V8 is resolved by D13)                                                                                                                                                                       |
| 10 `FeatureMedia` covers a subset   | Resolved      | D1: features take any `Visual`                                                                                                                                                                         |
| 11 Card recipe                      | Resolved      | `Card`                                                                                                                                                                                                 |
| 12 Page-level duplication           | Resolved      | `"testimonials"` kind; `Figure` owns the gap                                                                                                                                                           |
| 13 Video labels                     | Resolved      | D8                                                                                                                                                                                                     |
| 14 Circular type import             | Accepted      | D26                                                                                                                                                                                                    |

## Open questions

### Answered

These are answered, and the answers are folded into the spec above (O28 changes nothing).

| #   | Question                                      | Answer                                                                                                                                                                                                              | Now in           |
| --- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| O1  | Group-level caption?                          | No. A visual whose parts share one caption is a custom illustration (e.g., `SplitPicture`).                                                                                                                         | D9               |
| O2  | Item props inside a group                     | The group owns its items' `width` and `captionStyle`; groups don't nest.                                                                                                                                            | D22              |
| O3  | Carousel frame and fit                        | Aspect ratio and padding are props with defaults.                                                                                                                                                                   | D18              |
| O4  | Unify carousel controls?                      | No. Each carousel type keeps its own. (The progress-bar TODO is unrelated to this overhaul.)                                                                                                                        | D6               |
| O5  | Mixed carousels?                              | No. Only pictures, or only videos of a single device.                                                                                                                                                               | D6               |
| O6  | Device screen widths                          | Device-scaled pictures stay phone-only.                                                                                                                                                                             | D7               |
| O7  | Width presets vs. self-sizing                 | Forbid `width` in the types where it has no effect.                                                                                                                                                                 | D23              |
| O8  | `Lightbox` chrome                             | Window mockup, phone mockup, or watch bezel for videos by device; a card with a title bar for pictures.                                                                                                             | D17              |
| O9  | Callout shapes                                | One `Callout` component, two variants.                                                                                                                                                                              | D10 (names: O19) |
| O10 | Card tone                                     | Explicit `tone?: "normal" \| "inset"`, defaulting to `"normal"`.                                                                                                                                                    | D24              |
| O11 | Card title headings                           | Headings, with `headingLevel?: 3 \| 4` defaulting to 3.                                                                                                                                                             | D25              |
| O12 | Labels inside illustrations                   | `Eyebrow` everywhere, including `captionStyle: "label"`.                                                                                                                                                            | D19              |
| O13 | Type-only import cycle                        | Accept it.                                                                                                                                                                                                          | D26              |
| O14 | `className` on `Figure`?                      | Confirmed: none.                                                                                                                                                                                                    | D20              |
| O15 | Hesitation bubbles                            | An illustration in `illustrations.tsx`.                                                                                                                                                                             | D21              |
| O16 | Accessibility of illustrations                | (1) A `<figure>` iff captioned. (2) Nested figures became O23. (3) Settled by O11. (4) Nothing to do. `PageFan`'s strategy goes away with TODO.md's "De-parameterize `PageFan`", and unifying the rest is deferred. | D27, D28, O23    |
| O17 | `Eyebrow`'s caption prop                      | `isCaption`; renders a centered `<figcaption>` with `text-box-trim`.                                                                                                                                                | D19              |
| O18 | Picture-carousel framing details              | 16:9 by default; no padding unless it's set; `bg-base-100` iff padded. The rest became O24–O26.                                                                                                                     | D18, O24–O26     |
| O19 | Callout variant names                         | `kind: "eyebrow" \| "mark"`. "Mark" suggests a larger icon standing on its own, rather than a small icon accompanied by text.                                                                                       | D10              |
| O20 | Labels in illustrations                       | Became O27 (colors) and part of O23 (`SplitPicture`).                                                                                                                                                               | O23, O27         |
| O21 | `HESITATIONS`                                 | Moves into `illustrations.tsx`. As a rule, that's the preferred home for copy that's part of an illustration, and `content.tsx` is for copy that isn't.                                                             | D21, D28         |
| O22 | Uniform video carousels in types              | Make `Video` generic.                                                                                                                                                                                               | D6, D23          |
| O23 | Captions rendered by bodies and illustrations | `SplitPicture`'s labels stay inside it; attributed quotes are `<figure>`s, unattributed ones bare `<blockquote>`s; carousel item captions are never `<figcaption>`s.                                                | D29              |
| O24 | Type of `aspectRatio`                         | A number.                                                                                                                                                                                                           | D18              |
| O25 | Type of `padding`                             | Not a number but `paddingClassName?: string`, which keeps breakpoints like `sm:p-5` possible.                                                                                                                       | D18              |
| O26 | Picture fit                                   | Follows padding: `object-cover` iff unpadded.                                                                                                                                                                       | D18              |
| O27 | `Eyebrow` colors                              | A `highlighted` boolean for `text-primary`. Three out-of-scope look-alikes will become `Eyebrow`s later (TODO.md).                                                                                                  | D19              |
| O28 | `ReceiptCard`'s headline                      | Leave it and "Amount due" as they are: receipt typography, part of the drawing.                                                                                                                                     | —                |

### Still open

None right now. Every open question so far has been answered.
