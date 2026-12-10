# Visuals architecture: spec vs. codebase

An audit of `v3/specification.md` against the code under `src/app/work/` on 2026-12-09, after `implementation-plan.md` reached "done". Nothing has been changed yet.

The items fall into three groups:

- **Claims the code doesn't meet** (1–2): the spec says something the code doesn't do.
- **Out-of-date spec wording** (3–8): the code follows `implementation-plan.md`, whose precedence covers it, but the spec's text no longer describes the code.
- **Noticed in passing** (9–10): not spec issues, but found during the audit.

## Claims the code doesn't meet

### 1. Inconsistency #7 is marked "Resolved", but the screen aspect ratios are still hard-coded

**Spec:** In the table of v1 inconsistencies, #7 says: "`DeviceFrame` owns every device's shell, the `Lightbox`'s included, and videos carry intrinsic sizes". Shared parts says the `Lightbox` sizes itself "as large as the viewport allows at `aspectRatio`".

**Code:** `Video.width` and `Video.height` are used in only one place: `ScrubbingPlayer` turns them into the `Lightbox`'s `aspectRatio` (`src/app/work/dialogs.tsx:252`). Every screen's ratio is fixed in `FRAME_CLASS_NAMES` (`src/app/work/devices.tsx:48`, `:55`, `:61`): `aspect-16/10` for windows, `aspect-[616/1336]` for phones, and `aspect-[1098/1598]` for watches. The `Lightbox` uses `aspectRatio` only to compute its width. The window frame inside it still draws its screen at 16:10, as the comment at `src/app/work/dialogs.tsx:151` admits ("A window's screen is 16:10, like every recording made in one").

**Why it matters:** v1 called out `ExpandedVideo` for assuming 16:10, 1920×1200 recordings. That assumption has moved into `DeviceFrame`; it hasn't gone away. Take a window recording that isn't 16:10, such as a 16:9 one. Inline, it would be cropped by `object-cover`. In the `Lightbox`, the width would be computed for 16:9 while the frame is drawn at 16:10, so the window would be taller than the space set aside for it and would overflow the viewport. Every current recording matches its hard-coded ratio, so nothing is broken today.

**Ways to resolve:** either set each screen's aspect ratio from `video.width / video.height` (inline and in the `Lightbox`), or change #7 to "Partly" and state the 16:10 / 616×1336 / 1098×1598 assumption.

### 2. The `Lightbox`'s `@privateRemarks` point to IDs that no longer exist

**Spec:** Shared parts says "the `Lightbox`'s doc comment carries `@privateRemarks` on how to add" the phone and watch chrome. The plan (Doc comments → `Lightbox`) gives the last step as "Revisit the spec's expansion rules and `Lightbox` chrome, and the brief."

**Code:** The last bullet reads "Revisit D5, D17, and I5 in `docs/visuals-architecture/`" (`src/app/work/dialogs.tsx:95`). None of these resolve:

- The v3 spec has no D-numbers. They were dropped in `a93cc4a`.
- D5 survives only in `v2/specification.md`.
- D17 appears nowhere in `docs/`.
- I5 was in `implementation-questions.md`, which `a93cc4a` deleted.

**Ways to resolve:** replace the IDs with the plan's wording: the spec's expansion rules (Bodies → `PictureBody` / `VideoBody` / `CarouselBody`, and Shared parts → `Lightbox`) and the v3 brief.

## Out-of-date spec wording

### 3. `Tone` is shown in `figures.tsx`, but it lives in `cards.tsx`

**Spec:** The code block headed `// figures.tsx` (after Carousel captions) declares `DistributiveOmit`, `GroupItem`, and `type Tone`. The file map's `cards.tsx` line lists only `Card, CalloutBody, TestimonialsBody, CardsBody`.

**Code:** `Tone` and `TONE_CLASS_NAMES` are file-private in `src/app/work/cards.tsx:15–23`, as plan phase 5 specified. `figures.tsx` never names `Tone`; it gets the type through `CalloutBodyProps`, `TestimonialsBodyProps`, and `CardsBodyProps`.

### 4. Who carries `aria-hidden` and `invisible` on the window carousel's invisible copy

**Spec:** Shared parts → `DeviceFrame` describes the copy as "a `"static"`, `aria-hidden`, `invisible` `DeviceFrame` with every caption stacked in its footer."

**Code:** A plain `"static"` `DeviceFrame` sits inside `<div aria-hidden className="invisible [grid-area:1/1]">` (`src/app/work/carousels.tsx:463–484`), because `DeviceFrame` takes no `aria-hidden` (plan item 7). The copy is also left out entirely under `noCaption` (plan item 11), which the spec doesn't mention.

### 5. "Each body's props type omits what `Figure` supplies" is backwards and incomplete

**Spec:** "Each body's props type omits what `Figure` supplies (`sizes`, `captionStyle`) from what callers can pass." The schematic shows `Sized<{ kind: "group" } & GroupBodyProps>`.

**Code:** The bodies' props types *include* what `Figure` supplies, and `FigureProps` omits it:

| Body props type         | Supplied by `Figure`                         | Omitted in `FigureProps` at          |
| ----------------------- | -------------------------------------------- | ------------------------------------ |
| `PictureBodyProps`      | `sizes`                                      | `src/app/work/figures.tsx:376`, `:390` |
| `SplitPictureBodyProps` | `sizes`                                      | `src/app/work/figures.tsx:394–397`   |
| `CarouselBodyProps`     | `sizes`, `noCaption`                         | `src/app/work/figures.tsx:418–442`   |
| `GroupBodyProps`        | `width`, `captionStyle` (both required here) | `src/app/work/figures.tsx:446`       |

So the list in the spec should be `sizes`, `noCaption`, `width`, and `captionStyle` (plan item 2), and the group branch of the schematic should be `Omit<GroupBodyProps, "width" | "captionStyle">`.

### 6. Where a carousel's `noCaption` comes from

**Spec:** The `FigureProps` schematic says a carousel's "`noCaption` (from `CarouselBodyProps`) hides them". The carousel branches show only `caption?: ReactNode`.

**Code:** A carousel branch's `noCaption` comes from the file-private `CarouselCaption` union in `figures.tsx` (`src/app/work/figures.tsx:124–144`). That union also makes `caption` and `noCaption` mutually exclusive at the type level. `CarouselBodyProps`' own `noCaption` is omitted from the branches (`"noCaption" | "sizes"`). This agrees with the spec's own Carousel captions section ("`CarouselBody` takes `noCaption` only so that `Figure` can pass it on"), so it's only the schematic's comment that's out of date.

### 7. V23's migration row leaves out `width: "large"`

**Spec:** V23 becomes `{ kind: "carousel", pictures, aspectRatio: 4 / 3, itemName: "photo" }`.

**Code:** `src/app/work/vibrant-grants/page.tsx:161–167` also passes `width="large"`, which keeps the old `max-w-xl` and matches the plan's VG instance table. Without it, the photo carousel would fill the content column.

### 8. `Feature.visuals` is described as sometimes sitting beside the copy

**Spec:** In Types, `visuals?: Visual[]; // beneath the copy (or beside it, opposite asideVisuals)`.

**Code:** `visuals` always sit beneath the copy, in the same column. In the split layout, only `asideVisuals` sit beside it (`src/app/work/sections.tsx:593–609`). The spec's own Feature layout section says the same ("Copy and `visuals` go in one column"), as does the doc comment at `src/app/work/types.ts:398–410`. The parenthetical should probably read "(with `asideVisuals` beside both)".

## Noticed in passing

### 9. A window-video carousel with an uncaptioned video would show an empty caption

`src/app/work/carousels.tsx:446–449` passes `<p className="text-box-trim">{currentVideo.caption}</p>` to `StatusBar` whenever `noCaption` is unset. If that video has no caption, the `<p>` is still a truthy `caption`, so `StatusBar` reserves the caption column and leaves it blank. Other carousels handle a missing caption differently: phone and watch carousels fall back to `alt` in their steps, and a picture carousel drops its captions only if *none* of its pictures has one. No instance hits this today, since all six of `HEADER_VIDEOS` (VG) have captions. Carousel captions rule 1 doesn't say what should happen.

### 10. `FeatureShowcase` builds `figures` even when it doesn't use them

`src/app/work/sections.tsx:563` maps `visuals` to keyed `<Figure>`s before the `paired` branch, which renders its own wrapped copies and ignores them. It's harmless, but the declaration could move below the `if (paired)` block.

## Verified as matching

Everything else in the spec matches the code:

- **Types:** `Device`, `Picture`, `Video`, `Callout`, `CardItem`, `Quote`, `Feature`, and `FeatureGroup`, including the `paired` union.
- **`Figure`:** the `<figure>`-iff-captioned rule, caption resolution and markup, the 24px gap, width presets and `sizes`, `PHONE_SCALED_SIZES`, `Sized` / `SelfSized`, `DistributiveOmit`, `GroupItem`, no `className`, and no `"use client"`.
- **Every body's** props and responsibilities: `PictureBody` (phone scale, `compact` container query, `expanded` in an unpadded `Lightbox`), `SplitPictureBody`, `VideoBody`, `CarouselBody` (three layouts, `useCarousel`, framing, padded expansion), `GroupBody`, `CalloutBody`, `TestimonialsBody`, and `CardsBody`.
- **Shared parts:** `Lightbox` props and chrome, `ScrubbingPlayer`, `DeviceFrame`'s `kind` / `overlay` / `footer`, `Card`'s surface and its six users, `Caption.detached` and `className`, `Eyebrow`'s `isCaption` / `highlighted` / `className` and its internal lookups, and the `@privateRemarks`.
- **`FeatureShowcase`'s** three layouts.
- **The file map,** and the one-way import rule from `illustrations.tsx` to `content.tsx`.
- **All 33 migration rows,** apart from item 7. This covers `VIDEOS` / `PICTURES` with `satisfies`, the `alt` seeding, the `PageFan` de-parameterization, and `HESITATIONS` in `illustrations.tsx`.
- **Leftovers:** none. A sweep for deleted names (`Demo`, `FeatureMedia`, `LinkCaptionedPicture`, `LoopingVideo`, `ExpandedVideo`, `ExpandedFigure`, `Legacy*`, the four old carousels, `useTimedCarousel`, `useVideoCarousel`, `PhoneScreenCrop`, `renderMedia`, `isPortrait`, `HALF_WIDTH_SIZES`, `DEMOS`, `visuals-preview`) finds nothing in `src/`, `AGENTS.md`, or `TODO.md`. TODO.md has the alt-text review item and no longer has the `PageFan` item.
- **Types check:** `pnpm exec tsc --noEmit` passes.
