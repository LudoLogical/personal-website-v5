# Visuals architecture: learnings

This file keeps what the visuals overhaul learned that its spec (`docs/visuals-architecture/v3/specification.md`) doesn't say: why the design is the way it is, the pitfalls found while implementing it, and what it deferred. The spec says what the architecture is, so read it first.

## Why the design is the way it is

- **`Figure` doesn't decide expandability.** Some contents, such as card grids, can't expand, so each body that can expand opts in with `expandable`.
- **Assets have no caption override.** No asset needs two different captions. Every reuse (at the time, eight videos captioned in header carousels and uncaptioned in features) only suppresses the caption, which `noCaption` covers.
- **Groups take no caption.** A visual whose parts share one caption is a component of its own, as `PageFan` is.
- **A visual is a `<figure>` only when it's captioned.** A `<figure>` without a `<figcaption>` has no accessible name, so an uncaptioned visual is a `<div>`.
- **A carousel's item captions aren't `<figcaption>`s.** A `<figcaption>` must be the first or last child of its `<figure>`, which a caption in a status bar or beside a frame can't be, and a figure whose name changes every few seconds isn't announced. Each item is named by its own `alt` instead, and its visible caption is plain text.
- **`Caption` can render a `<p>`.** Its name promises something that's _semantically_ a caption, not a particular element: if a plain `<figcaption>` were all it rendered, there'd be little need for a component.
- **A picture carousel stacks its item captions.** Every caption sits in one grid cell, and all but the current one are `invisible`, as in the phone carousel's narrow layout, so that switching pictures never shifts the content beneath.
- **A phone or watch carousel's step falls back to `alt`.** A step for a video without a caption shows `video.alt`, so that it always has a visible label and an accessible name. The narrow layout's current caption and the window carousel's status bar show nothing instead, since their tracks are named by `alt`.
- **`Figure` takes no `className`.** Width presets and groups cover every use so far.
- **One `CarouselBody`, with uniform items.** Holding only pictures, or only videos of one device, keeps each carousel's frame and controls well defined. Each type's controls already suited its content, so they weren't unified.
- **Picture-carousel framing is set by props.** Photos (4:3, edge to edge) and diagrams (16:9, padded, seen whole) differ in framing, not in behavior, so one picture carousel serves both through `aspectRatio` and `paddingClassName`.
- **Padding is a class name, not a number.** `paddingClassName` keeps padding that varies by breakpoint, such as `sm:p-5`, possible.
- **Only phone-scaled pictures take a `device`.** No window or watch picture needs device scale.
- **`width` is forbidden where it has no effect.** Phone and watch frames and phone-scaled pictures size themselves so that every device of one kind appears at one scale. No preset could change them without breaking that.
- **A group owns its items' layout.** Equal columns stay equal, and a group's `sizes` is simply its preset divided by its column count.
- **`align` is a group prop.** Each of the first two groups would have looked awkward with the other's alignment: the dendrogram pair aligns to the start, and the notification pair centers.
- **A feature's layout is explicit.** Explicit beats inferred: `asideVisuals` replaced inferring a split layout from portrait media.
- **The `Lightbox`'s chrome follows the device.** An expanded video should still look like the device it was shown in.
- **Card tone is explicit.** It's stated where the visual is placed, so it's visible in the data. Use `"inset"` for cards on a `bg-base-200` surface, such as an `ActivityAccordionItem`.
- **Card titles are headings.** That keeps their semantics and heading navigation (WCAG 1.3.1).
- **The `"mark"` callout's name.** "Mark" suggests a larger icon standing on its own, rather than a small icon accompanied by text (the `"eyebrow"` variant).
- **A quote's attribution takes a `mark`, not a client.** A `ReactNode` lets something other than a `ClientLogo`, such as a portrait, sit to the left of the name and title.
- **Copy lives with what it's part of.** An illustration and its words change together, so its labels, quotes, AT text, and data stay in its `illustrations.tsx`. Route illustrations reached from `Feature` data put JSX in `content.tsx`, which is an accepted exception. De-parameterizing `PageFan` this way also gave it the same accessibility strategy as `StakeholderDiagram`, `NearbyIllustration`, and `ConnectionStaircase`.
- **Bodies end in `Body`.** The suffix marks "renders inside a `Figure`" and avoids clashing with the asset types (`Picture`, `Video`).
- **The type-only import cycle is harmless.** `import type` is erased at compile time, so the cycle between `types.ts` and `figures.tsx` costs nothing at runtime, and it matches `types.ts`'s existing type-only cycles.

## Pitfalls found while implementing

- **`text-box-trim` has no effect on flex or grid containers.** In Chrome 158, a flex `<p>` measured 16px tall with it, against 8.25px as a block. That's why `Eyebrow`'s root is `flex` only when it has an icon, and why the old split-picture labels, whose `<figcaption>` was a grid, were never trimmed.
- **`tailwind-merge` mistakes `text-box-trim` for a text color** and drops one of the two. `src/lib/twMerge.ts` exports a `twMerge` built with `extendTailwindMerge` that registers it as its own class group (`"text-box"`), and a `no-restricted-imports` rule makes every module import that one.
- **Destructuring a union member by member loses the union.** `FigureFrame` strips `Figure`'s own keys with a rest pattern (`const { kind, width, captionStyle, ...props } = visual`) and spreads the rest into the body, because destructuring `left` and `right` one by one loses `SplitPictureBodyProps`' both-or-neither caption union. Carousels need the same. `eslint.config.mjs` sets `ignoreRestSiblings: true` on `@typescript-eslint/no-unused-vars`, so the stripped names don't warn.
- **Probes report a video's encoded size, not its display size.** The window recordings are encoded at 1920×1080 with 9:10 pixels, so they display at 1920×1200 (16:10), which the window frames match. Check the pixel aspect ratio before deciding that a frame's aspect ratio is wrong. A `Video`'s `width` and `height` are its display size.

## Deferred work and known limits

- **Phone and watch chrome in the `Lightbox`.** An expanded phone video should get a phone mockup, and a watch video a bezel, as they have outside the `Lightbox`. Neither is built until something needs it. Both will come from a `"static"` `DeviceFrame`, which already draws the window. The `Lightbox`'s doc comment and `docs/visuals-architecture/implementation-plan.md` describe what building them takes.
- **An `Eyebrow` with an icon can't be trimmed,** since its root is then `flex`. No caller combines the two yet.
