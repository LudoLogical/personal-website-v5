# CSS modules

Ordinary styling stays in Tailwind utilities. Component-specific custom CSS (keyframes, descendant or parent-state selectors, effects that only one component uses) goes in a CSS module colocated with its component, which keeps components decoupled and reusable. `globals.css` holds only shared tokens (the daisyUI theme, breakpoints, font) and generic utilities that are meant to be shared.

## Layout

- A component with a module lives in its own folder with an `index.ts` barrel (e.g., `WaveText/`), as `Name/Name.module.css`.
- Import the module last among the component's imports, and interpolate its classes into static utilities with a template literal, or with `twMerge()` when classes are conditional or come from a caller.

## Writing rules

- Select states and parts with `data-*` attributes (`.root[data-hidden]`, `& [data-arrowhead]`) rather than extra classes, and nest with `&`.
- Use `@starting-style` for enter transitions.
- Wrap animations in `@media (prefers-reduced-motion: no-preference)`.
- Put `@keyframes` after the rules.

## Caller-tunable values

- When callers need to tune a component per breakpoint, expose the tunable as a CSS variable that the module reads with a `var()` fallback, and have callers set it with an arbitrary property (e.g., `sm:[--wave-height:0.15em]`).
- Give such variables their defaults only as `var()` fallbacks; never declare them in the module, for the reason below.

## Pitfall: specificity and import order

A module rule and a Tailwind utility of equal specificity resolve by stylesheet order, which follows import order (e.g., `layout.tsx` imports components before `globals.css`). Never let a module rule and a utility set the same property on the same element.

## Naming

- Module classes are short (`.root`, `.char`).
- Keyframes are kebab-case (`strike-arrowhead`).
- Custom properties are kebab-case and prefixed with their component or feature (`--wave-height`), as everywhere else.

## Comments

- Use `/* … */` for one-liners and star-prefixed blocks for longer notes.
- Open a module with a block saying what it does or which variables it reads.
- Conditions can be spelled out as `IF … AND … THEN …` (`PrimaryNav.module.css`), and timelines as aligned tables (`AnimatedLogo.module.css`).
