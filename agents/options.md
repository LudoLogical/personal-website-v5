# Components with an `options` prop

A component with many non-boolean tunables (durations, sizes, gaps, curves) takes them in a single `options` prop instead of as separate props. `CharCodeText`, `ConnectingDotsText`, `DiagramAnimation`, and `IcebergExplainerText` follow this pattern, and the general conventions in `AGENTS.md` still apply on top of it.

## Shape

- Group the tunables by concern: `options?: { appearance?: {…}; animation?: {…} }`. A component with only a few tunables may use a flat `options?: {…}` instead.
- `options` sits after the behavior and variant props and before `className` in the props type.
- Within a group, order related members logically (`forwardDuration` before `backwardSpeedup`, which is defined relative to it) and alphabetize the rest, as in `DiagramAnimation`'s `appearance` options.

## Types, defaults, and file order

- After `export type NameProps`, declare, in this order:
  1. `type Groups = Required<NonNullable<NameProps["options"]>>;`
  2. `NameOptions`, the resolved options, in which the prop, every group, and every setting are required: `{ [G in keyof Groups]: Required<Groups[G]> }`.
  3. `export const DEFAULT_OPTIONS: NameOptions`, fully populated, with its members in the props type's order.
- Copy `Groups` and `NameOptions`, doc comments included, from an existing component such as `IcebergExplainerText`.
- Export `DEFAULT_OPTIONS`, and re-export it from the component's barrel. Export `NameOptions` only when another module imports it (`ConnectingDotsTextOptions` is exported for `timing.ts`, but `CharCodeTextOptions` isn't).

## Resolving

- Flat options merge as `{ ...DEFAULT_OPTIONS, ...options }`.
- Grouped options merge group by group in a `useMemo` keyed on `const serializedOptions = JSON.stringify(options ?? {});`, so that a caller passing a fresh but identical object doesn't trigger a re-merge. Name the result `resolvedOptions`, and put it with the refs at the top of the component body.

## Doc comments

Reuse the standard wording:

- The `options` prop: "Optional settings for this {@link Name}. Unspecified values are set according to {@link DEFAULT_OPTIONS}."
- Each group: "Optional settings that control how …"
- `DEFAULT_OPTIONS`: "The values used for any settings that are omitted from the `options` prop."
- To refer to a setting more than one level deep, link the deepest resolvable member and name the rest in a code span (e.g., `` `snapDistance` in {@link DiagramAnimationOptions.precision} ``), since TypeScript resolves member links only one level deep.
