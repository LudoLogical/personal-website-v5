import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { default as PrimaryNav } from "@/components/PrimaryNav";
import type { default as Subsection } from "@/components/Subsection";
import type { SectionHeading } from "@/components/TableOfContents";
import { twMerge } from "@/lib/twMerge";

export type SectionProps = {
  /**
   * The {@link SectionHeading} that labels this {@link Section}.
   */
  heading: SectionHeading;

  /**
   * The icon to be displayed before the label of the `heading` in the
   * secondary color, in which case the label is displayed in the base
   * color instead of the primary color. Omitted if no icon should be displayed.
   */
  icon?: LucideIcon;

  /**
   * `true` if, on wide viewports, the (smaller) `heading` of this
   * {@link Section} should sit in a column to the left of its content
   * and stick to the top of the viewport (but respect the
   * {@link PrimaryNav}), `false` otherwise (and by default).
   */
  sidebar?: boolean;

  /**
   * The content of this {@link Section},
   * which may include one or more {@link Subsection}s.
   */
  children: ReactNode;
};

/**
 * Renders a top-level section of a page, labeled by the specified
 * {@link SectionHeading} in the primary color or, if an `icon` is
 * specified, by the `icon` (in the secondary color) and the label.
 */
const Section = ({
  heading: { id, label },
  icon: Icon,
  sidebar = false,
  children,
}: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className={twMerge(
      "border-base-content/10 py-12 not-first:border-t",
      sidebar
        ? "scroll-mt-32 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-10"
        : "scroll-mt-28",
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
      )}
    >
      {Icon && <Icon aria-hidden className="size-6 shrink-0 text-secondary" />}
      {label}
    </h2>
    {sidebar ? <div className="min-w-0">{children}</div> : children}
  </section>
);

export default Section;
