import type { ReactNode } from "react";
import type { default as Subsection } from "@/components/Subsection";
import type { SectionHeading } from "@/components/TableOfContents";

export type SectionProps = {
  /**
   * The {@link SectionHeading} that labels this {@link Section}.
   */
  heading: SectionHeading;

  /**
   * The content of this {@link Section},
   * which may include one or more {@link Subsection}s.
   */
  children: ReactNode;
};

/**
 * Renders a top-level section of a page, labeled by
 * the specified {@link SectionHeading} in the primary color.
 */
const Section = ({ heading: { id, label }, children }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className="scroll-mt-28 border-base-content/10 py-12 not-first:border-t"
  >
    <h2
      id={`${id}-heading`}
      className="mb-8 text-2xl leading-tight font-bold text-primary sm:text-3xl"
    >
      {label}
    </h2>
    {children}
  </section>
);

export default Section;
