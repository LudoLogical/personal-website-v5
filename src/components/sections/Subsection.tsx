import type { ReactNode } from "react";
import type { default as Section } from "@/components/sections/Section";
import type { Heading } from "@/components/sections/TableOfContents";
import Logo from "@/components/site/Logo";
import HyphenSafe from "@/components/text/HyphenSafe";

export type SubsectionProps = {
  /**
   * The {@link Heading} that labels this {@link Subsection}.
   */
  heading: Heading;

  /**
   * The content of this {@link Subsection},
   * which should not contain any nested {@link Subsection}s.
   */
  children: ReactNode;
};

/**
 * Renders a subsection of a {@link Section}, labeled by the arrow
 * from the {@link Logo} (displayed in the secondary color) and the
 * specified {@link Heading}. The two elements are vertically aligned
 * such that arrowhead is vertically centered on the first line of
 * the {@link Heading.label}.
 */
const Subsection = ({ heading: { id, label }, children }: SubsectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className="flex scroll-mt-44 flex-col gap-10"
  >
    <h3
      id={`${id}-heading`}
      className="flex items-start gap-3 text-xl leading-snug font-bold"
    >
      {/* The new `viewBox` crops the `Logo` to the bounds of the arrow;
          the margin aligns the center of the arrowhead with the middle of
          the (capital letter(s) in the) title */}
      {/* Math: `text-xl` yields a `font-size` of 20px, so the new `viewBox`
          is intrinsically 1.2em tall and the the center of the arrowhead is
          located 16 units -> 0.8em from the top */}
      <Logo
        viewBox="4 9 18 24"
        className="mt-[calc(0.5cap-0.8em)] h-[1.2em] w-auto shrink-0 **:fill-secondary **:data-dot:hidden **:data-letter-d:hidden"
      />
      {/* `text-box-trim` to clamp the top of the bounding
          box to the cap height of the first line of text */}
      <span className="text-box-trim">
        <HyphenSafe>{label}</HyphenSafe>
      </span>
    </h3>
    {children}
  </section>
);

export default Subsection;
