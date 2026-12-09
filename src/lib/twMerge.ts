import { extendTailwindMerge } from "tailwind-merge";

/**
 * Merges the specified Tailwind classes like `twMerge()` from
 * `tailwind-merge`, but also recognizes this project's custom utilities.
 *
 * Exists to keep `tailwind-merge` from mistaking `text-box-trim` for a
 * text color, which would make it drop either that class or the color
 * that it's merged with.
 */
export const twMerge = extendTailwindMerge<"text-box">({
  // Each class group is named for the CSS property that its utilities set
  extend: { classGroups: { "text-box": ["text-box-trim"] } },
});
