# Visuals architecture: spec vs. codebase

An audit of `v3/specification.md` against the code under `src/app/work/` on 2026-12-09, after `implementation-plan.md` reached "done". Nothing has been changed yet.

The items fall into three groups:

- **Claims the code doesn't meet** (1–2): the spec says something the code doesn't do.
- **Out-of-date spec wording** (3–8): the code follows `implementation-plan.md`, whose precedence covers it, but the spec's text no longer describes the code.
- **Noticed in passing** (9–10): not spec issues, but found during the audit.

## Claims the code doesn't meet

### 1. Inconsistency #7 is marked "Resolved", but the screen aspect ratios are still hard-coded (FIXED)

### 2. The `Lightbox`'s `@privateRemarks` point to IDs that no longer exist (FIXED)

## Out-of-date spec wording

### 3. `Tone` is shown in `figures.tsx`, but it lives in `cards.tsx` (FIXED)

### 4. Who carries `aria-hidden` and `invisible` on the window carousel's invisible copy (FIXED)

### 5. "Each body's props type omits what `Figure` supplies" is backwards and incomplete (FIXED)

### 6. Where a carousel's `noCaption` comes from (FIXED)

### 7. V23's migration row leaves out `width: "large"` (FIXED)

### 8. `Feature.visuals` is described as sometimes sitting beside the copy (FIXED)

## Noticed in passing

### 9. A window-video carousel with an uncaptioned video would show an empty caption

`src/app/work/carousels.tsx:446–449` passes `<p className="text-box-trim">{currentVideo.caption}</p>` to `StatusBar` whenever `noCaption` is unset. If that video has no caption, the `<p>` is still a truthy `caption`, so `StatusBar` reserves the caption column and leaves it blank. Other carousels handle a missing caption differently: phone and watch carousels fall back to `alt` in their steps, and a picture carousel drops its captions only if _none_ of its pictures has one. No instance hits this today, since all six of `HEADER_VIDEOS` (VG) have captions. Carousel captions rule 1 doesn't say what should happen.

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
