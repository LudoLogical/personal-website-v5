import type { ReactNode } from "react";
import type { default as Subsection } from "@/components/sections/Subsection";
import type { SectionHeading } from "@/components/sections/TableOfContents";
import type { default as PrimaryNav } from "@/components/site/PrimaryNav";
import HyphenSafe from "@/components/text/HyphenSafe";
import { twMerge } from "@/lib/twMerge";

export type SectionProps = {
  /**
   * The {@link SectionHeading} that labels this {@link Section}.
   */
  heading: SectionHeading;

  /**
   * `true` if, on wide viewports, the (smaller) `heading` of this
   * {@link Section} should sit in a column to the left of its content
   * and stick to the top of the viewport (but respect the
   * {@link PrimaryNav}), `false` otherwise (and by default).
   */
  sidebar?: boolean;

  /**
   * `true` if, on wide viewports, the baseline of the `heading` of this
   * {@link Section} should align with that of the first line of its content
   * (rather than their tops aligning), `false` otherwise (and by default).
   * Has no effect unless `sidebar` is `true`.
   */
  baselineAligned?: boolean;

  /**
   * The content of this {@link Section},
   * which may include one or more {@link Subsection}s.
   */
  children: ReactNode;
};

/**
 * Renders a top-level section of a page, labeled by the specified
 * {@link SectionHeading} in the primary color or, if it has an `icon`,
 * by said `icon` (in the secondary color) and its label.
 */
const Section = ({
  heading: { id, label, icon: Icon },
  sidebar = false,
  baselineAligned = false,
  children,
}: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className={twMerge(
      "scroll-mt-28 border-base-content/10 py-12 not-first:border-t",
      sidebar && "lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-10",
      sidebar && baselineAligned && "lg:items-baseline",
    )}
  >
    <h2
      id={`${id}-heading`}
      className={twMerge(
        "mb-8 text-2xl font-bold",
        !sidebar && "leading-tight sm:text-3xl",
        Icon ? "flex items-center gap-3" : "text-primary",
        sidebar &&
          "motion-reduce:transition-none lg:sticky lg:top-[calc(var(--primary-nav-inset,0px)+(--spacing(12)))] lg:mb-0 lg:self-start lg:transition-[top] lg:duration-300 lg:ease-out",
        sidebar && baselineAligned && "lg:self-baseline",
      )}
    >
      {Icon && <Icon aria-hidden className="size-6 shrink-0 text-secondary" />}
      {/* `self-baseline` so that the heading takes its baseline from
          its label rather than from the bottom edge of its icon */}
      <span className="self-baseline">
        <HyphenSafe>{label}</HyphenSafe>
      </span>
    </h2>
    {sidebar ? <div className="min-w-0">{children}</div> : children}
  </section>
);

export default Section;
