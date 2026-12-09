# Doc comment wording

`AGENTS.md` covers when a doc comment is required and its basic form. This file holds the standard wording to reuse and the rules for tags and cross-file links. For the wording of `options` props, see `agents/options.md`.

## Openers by kind

- **Components** open with "Renders …" and call inputs "the specified `text`" or "the specified {@link Skill}". Later paragraphs cover interaction, exposed state, and caveats.
- **Hooks and functions** open with a third-person verb ("Tracks …", "Computes …", "Creates …", "While enabled, invokes …"). A hook that tracks a changing value says when it updates ("Updates whenever …").
- **Types** open with a noun phrase ("A link in the {@link SiteFooter}.", "One end of an {@link Arrow}.").
- **Members and constants** are noun phrases that give units between commas ("The duration, in seconds, over which …", "The month, in YYYY-MM format, in which …"). Callable members are the exception and open with a verb ("Registers …").

## Standard sentences for components

Reuse these where they apply:

- "Motionless if the user `prefers-reduced-motion`."
- "The animation triggers on hover, except on touch screens, for which it toggles on tap and can be dismissed by tapping anywhere."
- "While active, the root element carries a `data-active` attribute so that surrounding content can react."
- "Animated using CSS alone and thus valid as a server component."
- "Note: This component is hidden from ATs, so its parent is responsible for supplying an `aria-label` label if one is necessary."

## Props and members

- Booleans: "`true` if …, `false` otherwise (and by default)." When the default is `true`: "… `false` otherwise. Defaults to `true`."
- Other defaults: "Defaults to `"underline"`." or "Defaults to "Present" if omitted."
- Spell omission out: "Omitted if said role is ongoing.", "omit if the toggle button should be omitted".
- `className`: "Classes for the container `<div>` of this {@link Name}.", naming the actual element, plus notes on anything the classes control or can't override.
- Classes for internal elements (`xClassName`, `childClassNames`) add "Applied after (and thus take precedence over) internal defaults."

## Asides

- Give a reason with "Exists to …", a secondary role with "Also used as …", and a caveat with "Note:" or "Note that".
- Put longer asides under `@remarks`, with a blank ` *` line on each side.
- Point to related settings with `@see`.

## Common phrasing

"the specified", "said", "iff", "i.e.,", "e.g.,", "(s)" plurals ("role(s)"), interval notation ("[0, 1)", "Not constrained to [0, 1]."), `*emphasis*` with asterisks, "ATs" for assistive technologies, and "touch screens".

## `@param` and `@returns`

- Document every parameter with `@param name description` and any return value with `@returns description`. Components take no tags, since their props carry the docs.
- Tag text is lowercase, opens with an article ("the", "a", or "`true` if"), and has no final period or types. It wraps with a hanging indent under its first character.
- Add a blank ` *` line before the tags only when the description has more than one paragraph.

```ts
/**
 * Generates random vertical positions for the specified number of dots.
 * @param count the number of positions to be generated
 * @param margin the minimum vertical distance, in ems, between
 *               each position and the edges of the bounding box
 *               of the {@link ConnectingDotsText} to which the
 *               dots will be assigned
 * @returns the generated positions, in ems from the top of the bounding box
 */
```

## Linking names from elsewhere

- A doc comment may `{@link}` a name that its file doesn't otherwise use. Bring that name into scope with an `import type`, since a JSDoc `@import` has no effect in `.ts`/`.tsx` files. `jsdoc/no-undefined-types` counts such imports as used and flags `{@link}`s to names that aren't in scope.
- TypeScript resolves member links only one level deep (`Type.member`). For deeper targets, link the deepest resolvable member and name the rest in a code span (e.g., `` `snapDistance` in {@link DiagramAnimationOptions.precision} ``).
