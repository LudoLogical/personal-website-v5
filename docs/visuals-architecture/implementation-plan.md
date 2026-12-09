# Visuals Overhaul: Implementation Plan

This plan implements `v3/specification.md`, as refined by the answers in `implementation-questions.md`. It settles the shapes the spec left as sketches and says, phase by phase, what changes, how it's checked, and how the pages should look afterward. Where the documents disagree, this plan wins, followed by the Answered section of `implementation-questions.md`, the spec, and the v3 brief (`v3/diagram-brief.md`).

**Status:** done. All seven phases are implemented, and every question in `implementation-questions.md` is answered.

## Ground rules

These hold in every phase.

- **No commits (I1).** I never commit, stage, or branch, and I move files with `mv`, not `git mv`, so the index stays untouched. You write the commit messages and commit.
- **A pause after each phase (I1).** Each phase ends with a [summary](#phase-summaries) and waits for your go-ahead. You may change anything between phases. The next phase starts by rereading the files it touches and retaking its "before" screenshots.
- **The site works after every phase:** formatting, lint, `tsc`, and `build` pass, and both pages render.
- **Conventions:** AGENTS.md throughout. Before writing code in phase 1, I read the Next 16 docs in `node_modules/next/dist/docs/` that bear on this work: `next/image` (`sizes`, `fill`) and Server and Client Components (what may cross the boundary). I format each touched file (`pnpm exec prettier --write <paths>`, then `pnpm exec eslint --fix <paths>`).
- **Docs stay in sync.** If implementing forces a change to something the spec or brief states, I update both (and the questions file, if the change contradicts an answer) and list it in the phase summary. TODO.md changes only where this plan says.
- **Out of scope:** TODO.md's progress-bar item, and the `Eyebrow` look-alikes outside visuals (TODO.md's Docket).

## Verification (I2)

### Tools

- **Screenshots:** headless Chrome (the system's Chrome 158, via Playwright's `channel: "chrome"`; Playwright comes from the npx cache), driven by `shoot.cjs` in the scratchpad.
- **Image diffs:** `ffprobe` and `ffmpeg`, via `compare.sh` in the scratchpad.
- **Server:** `pnpm build`, then `pnpm start --port 3100`. Next 16 writes `next dev` output to `.next/dev`, so building doesn't disturb a dev server you have running.

### What each run captures

For each route (`/work/vibrant-grants` and `/work/rendezvous-and-meet-cute`, plus the preview route in phases 2–5, I21), at viewport widths of 375, 768, and 1280px (900px tall), with `reducedMotion: "reduce"`:

1. **A full-page screenshot,** taken after:
   - opening every `<details>` (after removing its `name`, so the exclusive accordion allows it), so that the visuals in closed accordion items are captured too;
   - scrolling to the bottom in viewport-sized steps and back, so lazy images load, then waiting for every `<img>` to finish loading and for `document.fonts.ready`;
   - masking every `<video>` with a flat color, since which frame a paused video shows isn't deterministic. The frames, controls, and layout around the videos are still compared.
2. **An ARIA snapshot** of `<main>` (`locator("main").ariaSnapshot()`), as text. It records what screenshots can't: `<figure>` vs. `<div>`, roles, and accessible names.
3. **Console errors and warnings,** hydration warnings included, as text.
4. **`Lightbox` shots** (from phase 6 on, and on the preview route): at 375 and 1280px, each expandable instance's `Lightbox` is opened with its expand button, screenshotted (viewport only), and closed with Escape. The instances: VG's header carousel, `dendrogram`, and the `VIDEOS.search` feature; R&MC's diagram carousel and `componentsLockup`.
5. **Behavior checks** (from phase 6 on, and on the preview route): every expand button opens a `<dialog>` with the expected accessible name, and Escape closes it; selecting a carousel's second track makes it `aria-current`; clicking a player's screen toggles its label between "Play video: …" and "Pause video: …".

Under reduced motion, every player and carousel starts paused on its first item, so the captures are stable.

### Files

Everything lives under `<scratchpad>/verification/`, where `<scratchpad>` is the implementing session's scratchpad directory:

- `shoot.cjs` and `compare.sh`
- `phase-N/before/` and `phase-N/after/`, each holding `<route>-<width>.png`, `<route>.aria.txt`, `console.txt`, and `lightbox/<instance>-<width>.png`
- `phase-N/diff/<route>-<width>.png`

Summaries always give these as full absolute paths.

### Steps in every phase

1. **Before:** build, start, and capture into `before/`. Always retaken, so that anything you changed between phases is part of the baseline.
2. **Implement** the phase.
3. **Check:** `pnpm exec prettier --check <touched paths>`, `pnpm lint`, `pnpm exec tsc --noEmit`, and `pnpm build`. Failures get fixed before going on. If one can't be fixed, the summary says so and shows the output.
4. **After:** start, and capture into `after/`.
5. **Compare:** `compare.sh` reads each pair's sizes with `ffprobe`, pads both to the taller height, and runs the `psnr` filter, which reports `inf` for identical images. For any pair that differs, it writes a difference image (`blend=all_mode=difference`, brightened with `curves` so small changes show) to `diff/`. It also runs `diff -u` on the ARIA snapshots and the console logs.
6. **Review** every difference against the phase's **expected differences.** Unexpected ones get fixed, or reported as unexpected.

### Phase summaries

Each phase ends with a summary that gives:

- what changed, by file (as links);
- the results of the checks;
- the visual differences, each marked expected or unexpected, with links (full absolute paths) to its before, after, and diff images. These appear iff some image differs (I2). Otherwise, one line says the screenshots match;
- the preview route's screenshots, as links, in phases 2–5 (I21);
- the changes in the ARIA snapshots, summarized;
- any deviation from this plan, and any doc synced because of it.

## Coexistence (I1)

Until phase 6 switches the pages over, old and new code live side by side. Only `Figure` clashes by name.

| Legacy                                                                                                                             | Where it lives meanwhile                | Replaced by                              | Deleted in                            |
| ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- | ---------------------------------------- | ------------------------------------- |
| `Figure` and `FigureProps`, renamed `LegacyFigure` and `LegacyFigureProps`                                                         | `legacy-figures.tsx` (moved in phase 2) | `Figure` (`kind: "picture"`)             | 7                                     |
| `ExpandedFigure`                                                                                                                   | `legacy-figures.tsx` (moved in phase 2) | `Lightbox`                               | 7                                     |
| `LoopingVideo` and `ExpandedVideo`                                                                                                 | `videos.tsx`                            | `VideoBody` and `ScrubbingPlayer`        | 7                                     |
| `VideoCarousel`, `DeviceVideoCarousel`, `PhotoCarousel`, `DiagramCarousel`, `PHOTO_PLAYBACK_DURATION`, `DIAGRAM_PLAYBACK_DURATION` | `carousels.tsx`                         | `CarouselBody`                           | 7                                     |
| `useTimedCarousel` and `useVideoCarousel`                                                                                          | `playback.ts`                           | `useCarousel`                            | 7                                     |
| `Callout` and `Testimonial`                                                                                                        | `atoms.tsx`                             | `CalloutBody` and `TestimonialsBody`     | 7                                     |
| `SplitPicture`                                                                                                                     | `vibrant-grants/illustrations.tsx`      | `SplitPictureBody`                       | 7                                     |
| `Demo` and `LinkCaptionedPicture`                                                                                                  | `types.ts`                              | `Video` and `Picture`                    | 7, with the legacy carousels (I39)    |
| `FeatureMedia` and `Feature.media`                                                                                                 | `types.ts`                              | `Visual`, and `visuals` / `asideVisuals` | 6, with the rewrite that orphans them |
| `renderMedia()`, `isPortrait()`, `PhoneScreenCrop`, and `PHONE_SCREEN_CROP_SIZES`                                                  | `sections.tsx`                          | `Figure` and `PictureBody`               | 6, with the rewrite that orphans them |

The old `Figure` moves to its own file because the new `Figure` must be a server component (D2), and `figures.tsx` is `"use client"` today because the old one holds state. `Visual` data carries `LucideIcon`s, which are functions and can't be passed into a client component. Moving the old pieces out lets `figures.tsx` drop the directive.

## Settled in this plan

The spec left these as sketches for this plan, or didn't address them. Each one is final unless you say otherwise.

1. **`useCarousel(ref, numItems, itemDuration, suspended = false)`** (`playback.ts`) returns a `CarouselState`: `{ videoRefs, currentItemIndex, paused, setPaused, showItem }`.
   - `itemDuration: number | null` is the time, in milliseconds, that each picture is shown, or `null` for videos.
   - A video carousel plays its current video while playing, and its progress comes from that video. The caller advances it by wiring each `<video>`'s `onEnded` to `showItem(i + 1)`, as today.
   - A picture carousel advances after `itemDuration`, and its progress is the elapsed fraction of it.
   - `showItem` wraps the index at either end, resets the progress, and rewinds the target video, if any.
2. **What `Figure` supplies to bodies,** which `FigureProps` omits:
   - `sizes: string`, to `PictureBody`, `SplitPictureBody`, and `CarouselBody`.
   - `noCaption`, to `CarouselBody`, set when the carousel has a carousel-wide `caption` too, since D4 suppresses item captions then.
   - `width` and `captionStyle`, to `GroupBody`.
3. **`FigureFrame({ visual, group })`,** where `group?: { width: Width; captionStyle: CaptionStyle; align: "center" | "start"; numColumns: number }` is given iff a `GroupBody` renders the frame. This replaces the brief's sketch (`grouped` and `numColumns`): an item needs its group's width to compute `sizes`, and since a group item can't carry `width` (D22), the frame takes it with the rest of its group's layout. The brief is updated to match.
4. **Width presets** (`WIDTH_PRESETS`, `figures.tsx`), and `sizes` from `getSizes(width, numColumns)`:

   | Preset   | Max-width  | Column | `sizes` (one column)               |
   | -------- | ---------- | ------ | ---------------------------------- |
   | `full`   | none       | 728px  | `(min-width: 1024px) 728px, 100vw` |
   | `large`  | `max-w-xl` | 576px  | `(min-width: 624px) 576px, 100vw`  |
   | `medium` | `max-w-md` | 448px  | `(min-width: 496px) 448px, 100vw`  |
   | `small`  | `max-w-xs` | 320px  | `(min-width: 368px) 320px, 100vw`  |
   - Each threshold is the column plus the page's 48px of horizontal padding. `full` fills its container (the header is wider than the content column), but its column is 728px from `lg` up, beside the table of contents, and that's what its `sizes` assume.
   - In a group of n columns, which sit side by side from `sm` (640px) up, `getSizes` divides each width from 640px up by n and keeps the one-column values below 640px, where groups stack. For example, `full` with 2 columns gives `(min-width: 1024px) 364px, (min-width: 640px) 50vw, 100vw`, and `small` with 2 columns gives `(min-width: 640px) 160px, (min-width: 368px) 320px, 100vw`.
   - A phone-scaled picture always gets `PHONE_SCALED_SIZES`, `(min-width: 368px) 298px, 100vw` (today's `PHONE_SCREEN_CROP_SIZES`: the phone frame's 320px, less its 22px of border and padding).

5. **`Lightbox`** (`dialogs.tsx`) takes exactly the spec's props: `{ label, device?, aspectRatio, controls?, onClose, children }`. Its width is `min(100% − margins, (100dvh − margins − chrome height) × aspectRatio)`, with margins of `clamp(1rem, 5vmin, 4rem)`, as today. The chrome's height is a constant per chrome: 3.125rem for the picture card (its 3rem title bar plus borders), and the same for the window, plus 3rem when `controls` are given. The `ScrubbingPlayer`'s bar is 3rem tall, a contract stated in the `controls` doc.
6. **`ScrubbingPlayer`** (`dialogs.tsx`) takes `{ video: Video<"window">, initialTime, initiallyPaused, onClose }`. It no longer owns the `<dialog>`, so it sets `--playback-progress` on its control bar, the element that holds the track and thumb.
7. **`DeviceFrame`** follows the spec (I17, I18), except that `children` is optional for `"static"` frames (an empty screen), for the window carousel's invisible copy. That copy sits in a `<div aria-hidden className="invisible [grid-area:1/1]">`, so `DeviceFrame` needs no `aria-hidden` prop.
8. **`CarouselBodyProps`** has three branches, one per carousel branch of `FigureProps`, since I5 forbids `expandable` on phone and watch videos:

   ```ts
   export type CarouselBodyProps = {
     noCaption?: boolean; // also set by Figure for a carousel-wide caption
     sizes: string; // supplied by Figure; used by pictures only
   } & (
     | {
         pictures: Picture[];
         itemDuration?: number; // = 5000 (ms)
         aspectRatio?: number; // = 16 / 9
         paddingClassName?: string; // omit for none
         itemName?: string; // = "image"
         expandable?: boolean; // = false
         videos?: never;
       }
     | { videos: Video<"window">[]; expandable?: boolean; pictures?: never }
     | {
         videos: Video<"phone">[] | Video<"watch">[];
         expandable?: never;
         pictures?: never;
       }
   );
   ```

   Members are declared in AGENTS.md's order and documented in full. The video branches also declare the picture-only members (`itemDuration`, `aspectRatio`, `paddingClassName`, and `itemName`) as `?: never`, as `DeviceFrameProps`' `"static"` branch does, so that `CarouselBody` destructures every prop with its default in its parameter list. That destructuring uses the conventional order (`pictures`, `videos`, `itemDuration`, `aspectRatio`, `paddingClassName`, `itemName`, `expandable`, `noCaption`, `sizes`), as I31 allows.

9. **`CarouselBody`'s structure:** one component that holds the state (`useCarousel` and expansion) and returns one of three layouts (pictures, window videos, or phone and watch videos), as `FeatureShowcase` returns one of its three. Its private parts stay the brief's three (`CarouselVideos`, `StatusBar`, and `CarouselControls`).
10. **A picture carousel's own caption** sits 24px beneath its controls, matching I8's gap, up from 16px. Its item captions sit there too, all stacked in one grid cell, with all but the current one `invisible`, so that switching pictures never shifts the content beneath (I33). `Caption` gains `className` for this.
11. **A video carousel with `noCaption`** (or a carousel-wide caption): the window carousel's status bar shows only its tracks, which fill it at every width (with `py-2.5` padding), and it has no invisible copy (I34). Phone and watch carousels use their narrow layout (tracks, no caption) at every width. No instance does this today.
12. **`ProgressSteps`' `labels`** widen to `ReactNode[]`, because video captions are `ReactNode`s now. Its items are keyed by index, since they're a static sequence. A video without a caption gets its `alt` as its step's label, so that every step is named (I35).
13. **`PictureBody` never draws a picture wider than its intrinsic `width`,** and it centers a narrower one. Today, only V8 needs this (the 662px state diagram isn't upscaled); every other picture is wider than its column.
14. **`SplitPictureBody`'s labels** sit 24px beneath the image (I8's gap), up from 16px, matching the label captions of groups.
15. **`CardsBody`:** omitting `columns` gives one column, and `2` and `3` apply from `sm` up (V17 and V18 both set it). Titles keep today's 0.875rem, which they inherit from daisyUI's `card-body` today and will set explicitly. Bodies use `text-base-content/75`, so SERVICES' text (`/70` today) darkens slightly.
16. **`"use client"`:**
    - `pictures.tsx`, `videos.tsx`, and `carousels.tsx` have it, because the server `figures.tsx` imports them.
    - `figures.tsx` drops it.
    - `dialogs.tsx` omits it, because only client modules import it.
    - `devices.tsx` and `cards.tsx` omit it, because they use no hooks.
17. **Accessible names** (I9):

    | Element                                           | Name                                                                                                              |
    | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
    | A picture's expand button and its `Lightbox`      | "Expand image" and "Expanded image"                                                                               |
    | A picture carousel's controls                     | "{ItemName} {i} of {n}" (tracks), "Previous {itemName}", "Next {itemName}", "Pause carousel" or "Resume carousel" |
    | A picture carousel's expand button and `Lightbox` | "Expand {itemName} {i} of {n}" and "Expanded {itemName} {i} of {n}"                                               |
    | A video's screen                                  | "Play video: {alt}" or "Pause video: {alt}"                                                                       |
    | A video carousel's tracks                         | "Video {i} of {n}: {alt}"                                                                                         |
    | A video's expand button and `Lightbox`            | "Expand video: {alt}" and "Expanded video: {alt}"                                                                 |
    | The `ScrubbingPlayer`'s controls                  | "Play video" or "Pause video", and "Seek"                                                                         |
    | Every `Lightbox`'s close button                   | "Close"                                                                                                           |

## Phase 1: Foundations

**Goal:** the shared pieces that later phases build on.

1. **`types.ts`:**
   - `Picture`: add `device?: "phone"` and `compact?: Picture`, and widen `expanded` to `Picture`, each documented as in the spec.
   - Add `Video<D extends Device = Device>`, whose `width` and `height` are documented as its display size, after any non-square pixels are applied (I22: the window recordings are encoded at 1920×1080 with 9:10 pixels and display at 1920×1200), `Callout`, `CardItem`, and `Quote`, with doc comments. `Quote.attribution` is structured (I26): `{ name: string; href: string; title: string; mark?: ReactNode }`, where `mark` is an image (e.g., a `ClientLogo`) to the left of the name and title.
   - Point the `DeviceFrame` doc import at `./devices`.
   - Leave `Demo`, `LinkCaptionedPicture`, `FeatureMedia`, `Feature`, and `FeatureGroup` alone until phase 6.
2. **`devices.ts` → `devices.tsx`** (`mv`):
   - Move `FRAME_CLASS_NAMES` (file-private) and `DeviceFrame` and `DeviceFrameProps` (exported) here from `videos.tsx`.
   - Give `DeviceFrameProps` a shared part (`device`, `overlay?`, `footer?`, `ref?`, `className?`, and `children`) and a union on a required `kind`:
     - `"interactive"`: `label`, `paused`, `tracked?` (= `false`), and `onTogglePlayback`. The screen is the play/pause `<button>` it is today, in a `group/player`.
     - `"static"`: none of those (each `?: never`). The screen is a `<div>` with the same frame, bezel, and screen classes, and `children` is optional (an empty screen).
   - Render `footer` where a tracked frame's track goes (inside a window's frame beneath its screen, or else beneath the frame), and beneath the track when there is one.
   - Move `PHONE_SCREEN_WIDTH` (exported) here from `sections.tsx`, which imports it until phase 6.
   - Update the imports in `videos.tsx`, `carousels.tsx`, `sections.tsx`, and `types.ts`, and pass `kind="interactive"` at the two existing call sites (`LoopingVideo` and `DeviceVideoCarousel`).
   - Destructuring and call sites follow the conventional order rather than the declared one (I31): `ref`, `kind`, `device`, `label`, `paused`, `tracked`, `overlay`, `footer`, `className`, `onTogglePlayback`.
3. **`atoms.tsx`:**
   - `Caption` gains `detached?: boolean` (= `false`): "`true` if this `Caption` is detached from any `<figure>` and thus rendered as a `<p>`, `false` otherwise (and by default)." (I14)
   - `Eyebrow` gains:
     - `isCaption?: boolean` (= `false`), which renders a centered `<figcaption>` with `text-box-trim` instead of a `<p>` (I29: the root is `flex` only with an `icon`, since `text-box-trim` has no effect on flex containers);
     - `highlighted?: boolean` (= `false`), which switches its text from `text-base-content/50` to `text-primary`;
     - `className?: string`, for its root, applied after its defaults (I24).
   - `Eyebrow` resolves its element (`isCaption ? "figcaption" : "p"`) and its size class (`EYEBROW_SIZE_CLASS_NAMES`, a `Record` with only `xs` for now) internally, and its doc comment gets the `@privateRemarks` [below](#eyebrow-i12) (I12).

4. **`src/lib/twMerge.ts`** (I30): a `twMerge` built with `extendTailwindMerge`, which registers `text-box-trim` as its own class group so that it no longer overrides text colors. Every module that imports `twMerge` imports it from `@/lib/twMerge`, a `no-restricted-imports` rule in `eslint.config.mjs` enforces this, and AGENTS.md's `src/lib/` entry covers it. `globals.css` notes both of `text-box-trim`'s pitfalls.

**Expected differences:** none on either page or in the ARIA snapshots.

## Phase 2: The shell

**Goal:** `Figure`, `FigureFrame`, `GroupBody`, `PictureBody`, `SplitPictureBody`, and the picture `Lightbox`.

1. **Move the old figure out.** Create `legacy-figures.tsx` (`"use client"`) holding `ExpandedFigure` and the old `Figure`, renamed `LegacyFigure` (and `LegacyFigureProps`). Update the imports in both pages, `sections.tsx`, and `carousels.tsx`.
2. **`figures.tsx`** (a server module, without `"use client"`):
   - File-private: `Width`, `CaptionStyle` (`"caption" | "label"`), `WIDTH_PRESETS`, `getSizes()`, `GROUP_COLUMNS_MIN_VIEWPORT_WIDTH` (640), `PHONE_SCALED_SIZES`, `DistributiveOmit`, the spec's `Sized` and `SelfSized`, and `GroupItem` (D22).
   - `GroupBodyProps`: `{ visuals: GroupItem[]; align?: "center" | "start" }`, plus `width` and `captionStyle` from `Figure`. `align` defaults to `"center"` (I28).
   - `FigureProps` and `Visual`, with the branches whose bodies exist so far: the two `"picture"` branches, `"split-picture"`, `"group"`, and the custom branch. Phases 3–5 add the rest. The branches compose the bodies' props types, minus what `Figure` supplies.
   - `FigureFrame` (file-private), which owns:
     - **caption resolution:** `picture.caption` or `video.caption` unless `noCaption`, the carousel's or card grid's own `caption`, the custom branch's `caption`, and nothing for groups, callouts, testimonials, or split pictures;
     - **the outer element:** a `<figure>` iff it renders a caption, else a `<div>`, with `flex flex-col gap-6` (I8);
     - **the caption's markup:** `Caption`, or `<Eyebrow isCaption>` for `"label"`;
     - **the width:** a centered (`mx-auto w-full`) max-width from the preset, and `sizes` from `getSizes()` (or `PHONE_SCALED_SIZES` for a phone-scaled picture);
     - **dispatch on `kind`,** forwarding a branch's props to its body with a rest pattern (`const { kind, width, captionStyle, ...props } = visual`) where a union must survive, as `SplitPictureBodyProps`' caption union must (I32);
     - **grouped layout:** given `group`, it takes its width, `captionStyle`, and `align` from the group, spans the group's two subgrid rows from `sm` up (`sm:row-span-2 sm:grid sm:grid-rows-subgrid`), aligns its body by `align` (`self-center` or `self-start`), and start-aligns its caption.
   - `GroupBody`: a grid with `gap-6` that stacks below `sm` and, from `sm` up, has equal columns (`sm:grid-cols-[repeat(var(--group-columns),minmax(0,1fr))]`, with `--group-columns` set to its item count) and two rows. It renders each item as `<FigureFrame visual={item} group={…} />`.
   - `Figure`: `(visual: FigureProps) => <FigureFrame visual={visual} />`.
3. **`pictures.tsx`** (`"use client"`):
   - `PictureBody({ picture, expandable = false, sizes })`:
     - A rounded `Image`, drawn no wider than `picture.width` and centered.
     - At phone scale iff `picture.device` (absorbing `PhoneScreenCrop`): as wide as a phone frame (`PORTRAIT_FRAME_WIDTH_CLASS_NAMES.phone`), less its 22px of border and padding, times `picture.width / PHONE_SCREEN_WIDTH`.
     - Given `picture.compact`, both images, plus a `<style>` scoped by `useId()` (I20): the root is an `@container` that carries the ID in a `data-*` attribute, and the style hides the main image below `picture.width` pixels and the compact one from there up.
     - Iff `expandable`, a `FloatingExpandButton` in the image's top-right corner, which opens a `Lightbox` showing `picture.expanded ?? picture` (`object-contain`, never padded, I10).
   - `SplitPictureBody({ left, right, noCaption, sizes })`, from `SplitPicture`: the two images overlapping in one grid cell, clipped to their halves and rounded together. Unless `noCaption`, their captions follow as two plain `Eyebrow`s, centered under their halves, 24px beneath the image (I24, I29: `className="text-center text-box-trim"`). Its props keep `SplitPicture`'s both-or-neither caption union.
4. **`dialogs.tsx`** (no directive): `Lightbox` with the picture chrome only (`label`, `aspectRatio`, `onClose`, and `children`). It owns:
   - the `<dialog>`, opened with `showModal()` on mount (guarded for strict mode), with `aria-label={label}`;
   - closing on the close button, Escape, and backdrop clicks, then calling `onClose`;
   - the sizing described in [Settled in this plan](#settled-in-this-plan), through `--lightbox-margins`, `--lightbox-aspect-ratio`, and `--lightbox-chrome-height`;
   - the card: a bordered `bg-base-200` box with an empty 3rem title bar, above a `bg-base-100` area at `aspectRatio` that holds `children`;
   - the close button, in a positioned wrapper around the chrome, at its top right (`top-2.25 right-2.25`: 8px inside the chrome's 1px border, which centers it in the title bar, exactly where `ExpandedFigure` puts it).
5. **The preview route** (I21), `src/app/work/visuals-preview/page.tsx`, with `metadata.robots` set to `noindex`. It has the pages' `<main>` and content-column layout (an empty 13rem column beside the content from `lg` up), and one labeled block per instance. This phase adds every picture, group, and split-picture instance from both pages, plus every custom-branch instance apart from the hesitation bubbles, with content adapted inline where needed: `device: "phone"` on the notification pictures, and `compact` for the state diagram.

**Expected differences:** none on either page or in the ARIA snapshots. Only `LegacyFigure` was renamed and moved.

## Phase 3: Videos

**Goal:** `VideoBody`, `ScrubbingPlayer`, and the `Lightbox`'s window chrome.

1. **`dialogs.tsx`:**
   - `Lightbox` gains `device?: "window"` and `controls?: ReactNode`. With `device`, its chrome is `<DeviceFrame kind="static" device="window" footer={controls}>` holding `children`, with the window's chrome height. Without `device`, the card holds any `controls` beneath its content area, so that the prop is never dropped. The close button stays in the positioned wrapper, over the title bar, which a `mockup-window` draws as padding (I17). It takes `z-1`, since the window's frame is positioned and follows it (for focus order), so it would otherwise paint over the button. Its doc comment gets the `@privateRemarks` [below](#lightbox-i5) (I5).
   - `ScrubbingPlayer({ video, initialTime, initiallyPaused, onClose })`, from `ExpandedVideo`: it renders a `Lightbox` with `device="window"`, an `aspectRatio` of `video.width / video.height`, and the label "Expanded video: {alt}", passing its `<video>` as `children` and its control bar as `controls`. It keeps `ExpandedVideo`'s playback state, scrubbing, and progress loop, but sets `currentTime` in its own effect.
2. **`videos.tsx`:** `VideoBodyProps` is `{ video: Video<"window">; expandable?: boolean } | { video: Video<"phone" | "watch">; expandable?: never }`. `VideoBody`, from `LoopingVideo`:
   - an `"interactive"`, `tracked` `DeviceFrame` labeled `video.alt`;
   - phone and watch frames sized `w-full`, plus their `PORTRAIT_FRAME_WIDTH_CLASS_NAMES`, and centered;
   - iff `expandable`, a `FloatingExpandButton` in its `overlay`, which opens a `ScrubbingPlayer` and suspends this player while it's open.
3. **`figures.tsx`:** add the two `"video"` branches and dispatch them.
4. **The preview route** adds every video instance (VG's five feature videos, and R&MC's six phone and watch feature videos), with `alt`, sizes, and `device` built from today's data in two module constants, `VG_VIDEOS` and `RMC_VIDEOS`, shaped as phase 6's `VIDEOS` will be.

**Expected differences:** none on either page.

## Phase 4: Carousels

**Goal:** `useCarousel` and `CarouselBody`.

1. **`playback.ts`:** `useCarousel` and its `CarouselState` (see [Settled in this plan](#settled-in-this-plan)), built from `useTimedCarousel` and `useVideoCarousel`, which stay until phase 7.
2. **`controls.tsx`:** `ProgressSteps`' `labels` widen to `ReactNode[]`, keyed by index.
3. **`carousels.tsx`:**
   - `CarouselVideos` takes `videos: Pick<Video, "src">[]`, which still fits the legacy carousels' `Demo`s.
   - `CarouselBodyProps` and `CarouselBody`, with three layouts:
     - **Pictures:** an `aspectRatio` frame (`rounded-box`; `object-cover` on `bg-base-300`, or, with `paddingClassName`, `object-contain` on `bg-base-100` with the padding applied to each image, D18). Its pictures crossfade, and all but the current one are `aria-hidden`. Then `CarouselControls`, named by `itemName`. Then, unless `noCaption`, every picture's caption as a `<Caption detached>`, stacked so that only the current one shows (I33), 24px below. Iff `expandable`, a `FloatingExpandButton` in the frame opens a `Lightbox` with `picture.expanded ?? picture`, padded iff the carousel is (I10).
     - **Window videos:** an `"interactive"` `DeviceFrame` holding `CarouselVideos`, with the `StatusBar` (the current caption and the tracks, which it renders) in its `footer`. Beneath it in the same grid cell sits its invisible copy: a `"static"` frame with every caption stacked in its footer's `StatusBar` (I18). Iff `expandable`, the frame's `overlay` holds a `FloatingExpandButton` that opens a `ScrubbingPlayer` with the current video.
     - **Phone and watch videos:** as in `DeviceVideoCarousel`: `ProgressSteps` beside the frame when the container is wide enough, and otherwise tracks and the current caption beneath it.
4. **`figures.tsx`:** add the three `"carousel"` branches, each with `caption?: ReactNode` XOR `noCaption?: boolean`, and dispatch them.
5. **The preview route** adds the four carousels: VG's header videos and photos, and R&MC's header videos, user flows, and watch videos, built inline.

**Expected differences:** none on either page.

## Phase 5: Text kinds

**Goal:** `Card` and the three text bodies, in `cards.tsx` (no directive).

1. **`Tone`** (`"normal" | "inset"`) and **`TONE_CLASS_NAMES`** (`bg-base-200` and `bg-base-100`).
2. **`Card({ tone = "normal", flush = false, className, children })`:** one element with `flex flex-col rounded-box border border-base-content/10` and the tone's background. It pads `p-5 sm:p-6` unless `flush`, and `className` comes last, so that illustrations can set their own padding (I25) and bodies their own gap and layout (I38). Card text that inherited `card-body`'s 0.875rem gets it explicitly.
3. **`CalloutBody({ callout, tone })`:**
   - `"eyebrow"`: an `Eyebrow` (with its icon) above the body, in plain text, as the Guiding Question looks today (I36).
   - `"mark"`: a `size-8` `text-primary` icon beside the body in a `Paragraph`, as the Award card looks today. The row comes from the `Card`'s `className` (`flex-row items-center gap-5`, I38).
4. **`TestimonialsBody({ quotes, tone })`:** one quote is a single `Card`, and several are `<ul className="columns-1 gap-4 sm:columns-2">` items with today's spacing (`mb-4 break-inside-avoid last:mb-0`). Each card holds the quote icon, then:
   - an attributed quote: a `<figure>` holding its `<blockquote>` and a `<figcaption>`. That holds the `mark` (if any) to the left of the linked name (`text-base`, bold) and the title (`text-sm`, muted) beneath it, laid out as today's two attributions are (I26).
   - an unattributed quote: a bare `<blockquote>`.

   `featured` gives a quote `border-primary/40` and larger text, as today.

5. **`CardsBody({ cards, columns, headingLevel = 3, tone })`:** a `<ul>` grid (`gap-4`, with columns as [settled](#settled-in-this-plan)) of `<li>`s, each wrapping an `h-full` `Card` (I37). Each card holds the icon (if any) (`size-6 text-primary`), the title as an `<h3>` or `<h4>`, and the body. Its `caption` goes to `Figure`.
6. **`figures.tsx`:** add the `"callout"`, `"testimonials"`, and `"cards"` branches and dispatch them.
7. **The preview route** adds every text instance, with the quotes, cards, and callouts built inline.

**Expected differences:** none on either page.

## Phase 6: Pages

**Goal:** both pages and `FeatureShowcase` move onto `Figure`, and the content moves to its new shapes.

1. **`types.ts`:** `Feature` takes `visuals?` and `asideVisuals?` instead of `media`, and `FeatureGroup` becomes the spec's `paired` union. Delete `FeatureMedia`, along with the import of `DeviceVideoCarouselProps`. `Demo` and `LinkCaptionedPicture` stay until phase 7, since the legacy carousels still use them (I39). `types.ts` imports `Visual` with `import type` (D26).
2. **`sections.tsx`:**
   - `FeatureShowcase` renders each visual as `<Figure {...visual} />` and picks its layout:
     - paired: a subgrid, as today, spanning one row for the copy plus one per visual, with each visual wrapped in a `<div className="flex items-center">` so that it stays centered in its row (I40);
     - stacked: no `asideVisuals`; the visuals go beneath the copy (`gap-4`);
     - split: there are `asideVisuals`; the copy and `visuals` go in one column, and `asideVisuals` in the other (`items-center`), with `reversed` swapping the sides.
   - Delete `renderMedia()`, `isPortrait()`, `PhoneScreenCrop`, and `PHONE_SCREEN_CROP_SIZES`, along with the imports they alone used.
3. **VG `content.tsx`:** see [Content](#content-vibrant-grants). `DEMOS` becomes `VIDEOS` plus `HEADER_VIDEOS`; `CLIENT_NON_PROFIT_PHOTOS` becomes `Picture[]` with linked captions; `SERVICES` becomes `CardItem[]`; the testimonials become `Quote`s; the Award card's copy moves here as `PARTIAL_FUNDING_CALLOUT` (with its `TODO` comment); and `FEATURE_GROUPS` takes visuals.
4. **VG `page.tsx`:** every visual becomes a `<Figure>` (see [Instances](#instances-vibrant-grants)). Delete `HALF_WIDTH_SIZES`, and trim the imports.
5. **R&MC `content.tsx`:** see [Content](#content-rendezvous-and-meet-cute). `DEMOS` and `WATCH_DEMOS` become `VIDEOS`, `HEADER_VIDEOS`, and `WATCH_VIDEOS`; six `PICTURES` gain `device: "phone"`; `swapStatuses` gains `compact`; `GUIDING_QUESTION` becomes a `Callout`; `DESIGN_PRINCIPLES` becomes `CardItem[]`; the testimonials become `Quote`s; and `FEATURE_GROUPS` takes visuals. The `next/image` import goes.
6. **R&MC `page.tsx`:** every visual becomes a `<Figure>` (see [Instances](#instances-rendezvous-and-meet-cute)). For now, the hesitation bubbles stay inline JSX inside `<Figure caption={HESITATIONS_CAPTION}>` (phase 7 extracts them).
7. **TODO.md (I3):** add this item right after the one about `dendrogram-full.png`'s alt text: "- Review the alt text that Claude seeded for each `Video` in `VIDEOS` (in `/work/vibrant-grants` and `/work/rendezvous-and-meet-cute`) from its caption, or else its feature's headline".
8. **Delete the preview route** (I21).

**Expected differences.** The `Lightbox` shots and behavior checks start here.

- **The body↔caption gap becomes 24px (I8).** From 16px: `dataFlowModel`, both picture pairs in the strategy section, the user-flow carousel, `RetentionChart`, and `PageFan`. From 32px: the hesitation bubbles. The photo carousel's caption also sits 24px under its controls, and the split picture's labels 24px under the image.
- **The notification pair** (Persistent Notifications) gets equal half-width columns instead of 20rem columns centered together, so the two pictures sit farther apart. Their labels move from 16px to 24px below. The pictures stay centered in their row (by default, I28).
- **Cards:** SERVICES' and the principles' cards gain 4px of padding from `sm` up, and SERVICES' descriptions darken from `/70` to `/75`.
- **Unchanged:** every video and carousel frame, the dendrogram pair's alignment (via `align="start"`, I23), the phone-scaled pictures, the state diagram's swap, the testimonials, both callouts, and every illustration.
- **ARIA snapshot changes:**
  - Uncaptioned pictures (e.g., `nsrTeam`) become `<div>`s instead of `<figure>`s.
  - The photo carousel becomes a `<div>`, and its caption a paragraph.
  - The split picture becomes a `<div>` whose labels are paragraphs.
  - Unattributed quotes lose their `<figure>`.
  - VG's feature videos are named by their `alt`s instead of their features' headlines (e.g., "Pause video: Find the perfect grant opportunity").
  - The expanded video's close button reads "Close".

## Phase 7: Illustrations and cleanup

**Goal:** the illustrations follow D28 and use the shared parts, and everything the spec removes is gone.

1. **R&MC `illustrations.tsx`:**
   - `HesitationBubbles` (D21), with `HESITATIONS` moved here from `content.tsx`. The page renders `<Figure caption={HESITATIONS_CAPTION}><HesitationBubbles /></Figure>`.
   - `FirstDateTimelines`' two labels become `Eyebrow`s. `highlighted: true` on the second timeline replaces its `labelClassName`, and the first timeline drops its `labelClassName` without stating `highlighted` (I42).
   - `RetentionChart` is built on `<Card className="p-4 sm:p-6 …">`, and `CapabilityTable` on `<Card flush className="overflow-x-auto">` (I25).
2. **VG `illustrations.tsx`:**
   - `PageFan` takes no props (I13). It owns its pages (built from the exported `NUM_GRANT_OPPORTUNITY_PAGES` = 16, I16) and its AT label. `content.tsx` imports `NUM_GRANT_OPPORTUNITY_PAGES` for `GRANT_OPPORTUNITY_CAPTION` and drops `GRANT_OPPORTUNITY_PAGES` and `GRANT_OPPORTUNITY_LABEL`. The page renders `<PageFan />`.
   - `ReceiptCard` is built on `<Card className="… sm:p-5">`, keeping its 20px of padding (I25). `twMerge` resolves conflicts per variant, so a bare `p-5` would leave `Card`'s `sm:p-6` in place (I41).
   - Delete `SplitPicture` and `SplitPictureProps`.
   - `StakeholderDiagram` drops its `className` prop, which `width="small"` replaced.
3. **Delete the legacy code:**
   - `legacy-figures.tsx`;
   - `LoopingVideo`, `ExpandedVideo`, and their props types;
   - the four old carousels, their props types, and `PHOTO_PLAYBACK_DURATION` and `DIAGRAM_PLAYBACK_DURATION`;
   - `Demo` and `LinkCaptionedPicture` in `types.ts`, which only the old carousels used (I39);
   - `useTimedCarousel`, `useVideoCarousel`, and their state types;
   - `atoms.tsx`'s `Callout` and `Testimonial`, with their props types and the imports they alone used;
   - the `export` on `devices.tsx`'s `WINDOW_CLASS_NAMES`, which only the legacy players imported (I43).
4. **TODO.md (I13):** remove "- De-parameterize PageFan".
5. **Docs:** the spec's intro says it's implemented, and the questions file and this plan say they're done.
6. **A final sweep** with `grep` for leftovers: `Demo`, `FeatureMedia`, `LinkCaptionedPicture`, `LoopingVideo`, `Legacy`, `media:`, `HALF_WIDTH_SIZES`, `devices.ts"`, and `visuals-preview`.

**Expected differences:** none on either page or in the ARIA snapshots.

## Doc comments this plan requires

### `Lightbox` (I5)

`@privateRemarks` covering what building the phone and watch chrome would take, leaving out what AGENTS.md covers:

- Widen `device` to `Device`, and draw a `"static"` `DeviceFrame` for it, as for windows. `FRAME_CLASS_NAMES` already holds both shells.
- These frames are portrait, so the viewport's height bounds them. A phone's mockup adds fixed border and padding (11px a side), and a watch adds its 32px bezel (`p-8`) on every side. So the width can't come from `aspectRatio` alone: take the height left after the margins, the vertical chrome, and any `controls`; multiply by the screen's ratio; and add the horizontal chrome.
- Put the close button outside the frame (e.g., at the dialog's top right, beside the frame). Neither shell has a title bar, and an `overlay` would cover the screen.
- `controls` go in the frame's `footer`, which renders beneath any frame other than a window.
- Lift the `expandable?: never` restrictions: the phone and watch branches of `VideoBodyProps`, `CarouselBodyProps`, and `FigureProps`. Widen `ScrubbingPlayer`'s `video` to `Video`.
- Revisit D5, D17, and I5 in the spec, and the brief.

### `Eyebrow` (I12)

`@privateRemarks` covering how to add the general element and size props without changing any existing caller:

- **Element:** add `as?: "p" | "span" | "h3"` (default `"p"`) as the other branch of a union with `isCaption`, so a caption is always a `<figcaption>`, and resolve it where the element is resolved now.
- **Size:** add `size?: "xs" | "sm"` (default `"xs"`), keyed into `EYEBROW_SIZE_CLASS_NAMES`.
- **The callers waiting for them** (TODO.md's Docket):
  - the feature eyebrow in `FeatureShowcase`: `as="span"` and `highlighted`, inside its `<h4>`;
  - the case-study header's kicker: `size="sm"` and `highlighted`;
  - `AdditionalActivities`' heading: `as="h3"`.

## Reference: content and instances

### Content: Vibrant Grants

**`VIDEOS`** (`satisfies Record<string, Video>`). Every video is `device: "window"` and 1920×1200 (its display size, I22), with `src` at `/case-studies/vibrant-grants/demos/<file>`. Each `alt` is seeded per I3.

| Key             | File                 | `caption` (and `alt`)                                                  |
| --------------- | -------------------- | ---------------------------------------------------------------------- |
| `search`        | `search.webm`        | "Find the perfect grant opportunity"                                   |
| `collaboration` | `collaboration.webm` | "Team up with other like-minded organizations"                         |
| `sources`       | `sources.webm`       | "Draw from curated and familiar data sources"                          |
| `conversation`  | `conversation.webm`  | "Convert simple conversations into usable impact data"                 |
| `analysis`      | `analysis.webm`      | "Understand relevant data and use it to strengthen grant applications" |
| `tracking`      | `tracking.webm`      | "Stay on top of every grant from start to finish"                      |
| `noWriting`     | `no-writing.webm`    | none; `alt`: "Leave the Writing to the Experts" (its headline)         |

**Other content:**

- `HEADER_VIDEOS: Video<"window">[]`: `search`, `collaboration`, `sources`, `conversation`, `analysis`, and `tracking`, in that order (as `DEMOS` is today).
- `CLIENT_NON_PROFIT_PHOTOS: Picture[]`: each `caption` becomes `<ExternalLink kind="underline" href={…}>{…}</ExternalLink>`, and `href` goes.
- `SERVICES: CardItem[]`: `{ icon, title, body }`, from `{ name, description, icon }`.
- `ACCEPTANCE_TESTING_TESTIMONIALS: Quote[]`: `{ text }` each.
- `EXECUTIVE_DIRECTOR_TESTIMONIAL: Quote`: `{ text, attribution: { name, href, title: `Executive Director, ${CLIENT.name}`, mark: <ClientLogo client={CLIENT} /> }, featured: true }` (I26), with the name and link taken from `CLIENT_EXECUTIVE_DIRECTOR`. `content.tsx` imports `ClientLogo` from `@/app/work/atoms`.
- `PARTIAL_FUNDING_CALLOUT: Callout`: `{ kind: "mark", icon: Award, body }`, with the Award card's copy.

**`FEATURE_GROUPS`:** each feature's `media` becomes `visuals`:

| Feature                          | `visuals`                                                                          |
| -------------------------------- | ---------------------------------------------------------------------------------- |
| Multi-Modal Ingestion            | `{ kind: "picture", picture: PICTURES.ingestionMechanism, width: "small" }`        |
| Holistic Relevance Assessments   | `{ kind: "video", video: VIDEOS.search, noCaption: true, expandable: true }`       |
| Leverage Existing Sources        | `{ kind: "video", video: VIDEOS.sources, noCaption: true, expandable: true }`      |
| Generate Step-by-Step Guidance   | `{ kind: "video", video: VIDEOS.analysis, noCaption: true, expandable: true }`     |
| Leave the Writing to the Experts | `{ kind: "video", video: VIDEOS.noWriting, expandable: true }`                     |
| Conversational Data Gathering    | `{ kind: "video", video: VIDEOS.conversation, noCaption: true, expandable: true }` |

### Instances: Vibrant Grants

| Section                    | Today                                                     | Becomes                                                                                                                                                                                            |
| -------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header                     | `<VideoCarousel demos={DEMOS} />`                         | `<Figure kind="carousel" videos={HEADER_VIDEOS} expandable />`                                                                                                                                     |
| The Client                 | `<Figure picture={PICTURES.nsrTeam} />`                   | `<Figure kind="picture" picture={PICTURES.nsrTeam} />`                                                                                                                                             |
| The Client                 | the SERVICES `<ul>`                                       | `<Figure kind="cards" cards={SERVICES} columns={3} />`                                                                                                                                             |
| The Opportunity            | `dataFlowModel`, `max-w-md`                               | `<Figure kind="picture" picture={PICTURES.dataFlowModel} width="medium" />`                                                                                                                        |
| Our Strategy               | `<StakeholderDiagram className="mx-auto max-w-80" />`     | `<Figure width="small"><StakeholderDiagram /></Figure>`                                                                                                                                            |
| System Mapping             | two `Figure`s in a grid                                   | `<Figure kind="group" visuals={[{ kind: "picture", picture: PICTURES.systemMappingFigurines }, { kind: "picture", picture: PICTURES.systemMappingInProgress }]} />`                                |
| Field Work and SSIs        | `<PhotoCarousel … className="mx-auto w-full max-w-xl" />` | `<Figure kind="carousel" pictures={CLIENT_NON_PROFIT_PHOTOS} aspectRatio={4 / 3} itemName="photo" width="large" />`                                                                                |
| Card Sorting and Usability | two expandable `Figure`s in a subgrid                     | `<Figure kind="group" align="start" visuals={[{ kind: "picture", picture: PICTURES.dendrogram, expandable: true }, { kind: "picture", picture: PICTURES.usabilityTesting, expandable: true }]} />` |
| What We Learned            | `<SplitPicture left={…} right={…} />`                     | `<Figure kind="split-picture" left={PICTURES.communityOriented} right={PICTURES.dataDriven} />`                                                                                                    |
| What We Learned            | `<figure>` with `PageFan` and `Caption`                   | `<Figure caption={GRANT_OPPORTUNITY_CAPTION}><PageFan pages={…} label={…} /></Figure>` (`<PageFan />` from phase 7)                                                                                |
| What We Learned            | `<ReceiptComparison />`                                   | `<Figure><ReceiptComparison /></Figure>`                                                                                                                                                           |
| Our Impact                 | the testimonial `<ul>`                                    | `<Figure kind="testimonials" quotes={ACCEPTANCE_TESTING_TESTIMONIALS} />`                                                                                                                          |
| Our Impact                 | the featured `Testimonial`                                | `<Figure kind="testimonials" quotes={[EXECUTIVE_DIRECTOR_TESTIMONIAL]} />`                                                                                                                         |
| Our Impact                 | the Award card                                            | `<Figure kind="callout" callout={PARTIAL_FUNDING_CALLOUT} />`                                                                                                                                      |

### Content: Rendezvous and Meet-Cute

**`VIDEOS`** (`satisfies Record<string, Video>`), with `src` at `/case-studies/rendezvous-and-meet-cute/demos/<file>`. Phone videos are 616×1336, and watch videos 1098×1598. Each `alt` is seeded per I3.

| Key                       | File                               | `device` | `caption` (and `alt`)                                 |
| ------------------------- | ---------------------------------- | -------- | ----------------------------------------------------- |
| `senderPremiumRendezvous` | `sender-premium-rendezvous.webm`   | phone    | "Ask a match to meet up right from your chat"         |
| `receiverRendezvous`      | `receiver-rendezvous.webm`         | phone    | "Agree to see each other on a map for 30 minutes"     |
| `senderPremiumMeetCute`   | `sender-premium-meet-cute.webm`    | phone    | "Swipe right on someone nearby and ask to meet up"    |
| `receiverMeetCute`        | `receiver-meet-cute.webm`          | phone    | "See who wants to meet you IRL, even without Premium" |
| `config`                  | `config.webm`                      | phone    | "Stay in control with opt-in location permissions"    |
| `senderFree`              | `sender-free.webm`                 | phone    | none; `alt`: "Upsell in Context" (its headline)       |
| `watchSenderRendezvous`   | `watch-sender-rendezvous.webm`     | watch    | "Sending a Rendezvous request"                        |
| `watchReceiverRendezvous` | `watch-receiver-rendezvous.webm`   | watch    | "Responding to a Rendezvous request"                  |
| `watchReceiverHelpMeFind` | `watch-receiver-help-me-find.webm` | watch    | none; `alt`: "Close the Distance" (its headline)      |

**Other content:**

- `HEADER_VIDEOS: Video<"phone">[]`: the first five, in that order.
- `WATCH_VIDEOS: Video<"watch">[]`: `watchSenderRendezvous` and `watchReceiverRendezvous`.
- `PICTURES`:
  - `device: "phone"` on `receivedRendezvousRequest`, `receivedMeetCuteRequest`, `swapActive`, `swapEndedEarly`, `almostThereCheckWatch`, and `nearbyUpsell`.
  - `swapStatusesHorizontal` and `swapStatusesVertical` become `swapStatuses`: the horizontal picture, with the vertical one as its `compact`.
- `GUIDING_QUESTION: Callout`: `{ kind: "eyebrow", heading, icon: Compass, body }`.
- `DESIGN_PRINCIPLES: CardItem[]`: `{ title, body }`, from `{ name, rule }`.
- `FEATURED_INSTRUCTOR_TESTIMONIAL: Quote`: `{ text, attribution: { name, href, title }, featured: true }` (I26), taken from `INSTRUCTOR`, with no `mark`.
- `INSTRUCTOR_TESTIMONIALS: Quote[]`: `{ text }` each.

**`FEATURE_GROUPS`** (`media` becomes `visuals` unless marked "aside"):

| Feature                              | Visuals                                                                                                                                                         |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Meet Up With Current Matches         | `{ kind: "video", video: VIDEOS.senderPremiumRendezvous, noCaption: true }`                                                                                     |
| Meet Up With Potential Matches       | `{ kind: "video", video: VIDEOS.senderPremiumMeetCute, noCaption: true }`                                                                                       |
| Requests You Can't Miss              | `{ kind: "picture", picture: PICTURES.receivedRendezvousRequest }`, `{ kind: "video", video: VIDEOS.receiverRendezvous, noCaption: true }`                      |
| Requests That Skip the Paywall       | `{ kind: "picture", picture: PICTURES.receivedMeetCuteRequest }`, `{ kind: "video", video: VIDEOS.receiverMeetCute, noCaption: true }`                          |
| Persistent Notifications             | `{ kind: "group", captionStyle: "label", visuals: [{ kind: "picture", picture: PICTURES.swapActive }, { kind: "picture", picture: PICTURES.swapEndedEarly }] }` |
| Swap Statuses                        | `{ kind: "picture", picture: PICTURES.swapStatuses }`                                                                                                           |
| Ask and Answer                       | aside: `{ kind: "carousel", videos: WATCH_VIDEOS }`                                                                                                             |
| Close the Distance                   | `{ kind: "picture", picture: PICTURES.almostThereCheckWatch }`; aside: `{ kind: "video", video: VIDEOS.watchReceiverHelpMeFind }`                               |
| Paywall Proposals, Not Participation | `{ children: <CapabilityTable /> }`                                                                                                                             |
| Upsell in Context                    | `{ kind: "picture", picture: PICTURES.nearbyUpsell }`; aside: `{ kind: "video", video: VIDEOS.senderFree }`                                                     |

### Instances: Rendezvous and Meet-Cute

| Section                          | Today                                                  | Becomes                                                                                                                                                          |
| -------------------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header                           | `<DeviceVideoCarousel demos={DEMOS} device="phone" />` | `<Figure kind="carousel" videos={HEADER_VIDEOS} />`                                                                                                              |
| The Opportunity                  | `<NearbyIllustration />`                               | `<Figure><NearbyIllustration /></Figure>`                                                                                                                        |
| The Opportunity                  | `<Callout …>`                                          | `<Figure kind="callout" callout={GUIDING_QUESTION} />`                                                                                                           |
| Reframe the Challenge            | `<figure>` with the bubbles and `Caption`              | `<Figure caption={HESITATIONS_CAPTION}>…</Figure>` (`<HesitationBubbles />` from phase 7)                                                                        |
| Establish Design Principles      | `<figure>` with the cards and `Caption`                | `<Figure kind="cards" cards={DESIGN_PRINCIPLES} columns={2} headingLevel={4} tone="inset" caption={DESIGN_PRINCIPLES_CAPTION} />`                                |
| Consider Every Outcome           | `<DiagramCarousel … expandable />`                     | `<Figure kind="carousel" pictures={USER_FLOWS} itemDuration={10000} paddingClassName="p-3 sm:p-5" itemName="diagram" expandable caption={USER_FLOWS_CAPTION} />` |
| Replicate Bumble's Design System | `<Figure … expandable className="gap-6" />`            | `<Figure kind="picture" picture={PICTURES.componentsLockup} expandable />`                                                                                       |
| Key Insights                     | `<figure>` with `RetentionChart` and `Caption`         | `<Figure caption={RETENTION_CAPTION}><RetentionChart /></Figure>`                                                                                                |
| Key Insights                     | `<figure>` with `ConnectionStaircase` and `Caption`    | `<Figure caption={CONNECTION_STAIRCASE_CAPTION}><ConnectionStaircase /></Figure>`                                                                                |
| Key Insights                     | `<FirstDateTimelines />`                               | `<Figure><FirstDateTimelines /></Figure>`                                                                                                                        |
| Reception                        | the featured `Testimonial`                             | `<Figure kind="testimonials" quotes={[FEATURED_INSTRUCTOR_TESTIMONIAL]} />`                                                                                      |
| Reception                        | the testimonial `<ul>`                                 | `<Figure kind="testimonials" quotes={INSTRUCTOR_TESTIMONIALS} />`                                                                                                |
