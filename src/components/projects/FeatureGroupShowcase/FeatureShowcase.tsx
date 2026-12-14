import type { ReactNode } from "react";
import Figure, { type Visual } from "@/components/media/Figure";
import type { default as Subsection } from "@/components/sections/Subsection";
import Eyebrow from "@/components/text/Eyebrow";
import Paragraph from "@/components/text/Paragraph";
import { twMerge } from "@/lib/twMerge";

/**
 * A single capability of a product presented in a case study.
 */
export type Feature = {
  /**
   * A short label (e.g., the name of the product to which this
   * {@link Feature} belongs) to be displayed above the `headline`.
   * Omitted if no such label is necessary.
   */
  eyebrow?: string;

  /**
   * A sentence fragment summarizing this {@link Feature}.
   */
  headline: string;

  /**
   * An explanation of what this {@link Feature} does and why it matters.
   */
  description: ReactNode;

  /**
   * The {@link Visual}s related to this {@link Feature}, in the order in which
   * they are to be displayed beneath its copy. Omitted if it has none.
   */
  visuals?: Visual[];

  /**
   * The {@link Visual}s to be displayed beside (rather than beneath) the copy
   * and `visuals` of this {@link Feature} on wide viewports (and beneath them
   * otherwise), in the order in which they are to be displayed. Omitted if
   * it has none, in which case nothing is displayed beside its copy.
   */
  asideVisuals?: Visual[];
};

export type FeatureShowcaseProps = {
  /**
   * The {@link Feature} to be rendered in this {@link FeatureShowcase}.
   */
  feature: Feature;

  /**
   * `true` if this {@link FeatureShowcase} is one of a pair laid out side by
   * side in a parent grid, `false` otherwise (and by default). If `true`,
   * this {@link FeatureShowcase} spans one row of that grid for its copy and
   * one for each of its `visuals`, so that those items line up with their
   * counterparts in the other {@link FeatureShowcase} in the pair, and its
   * {@link Feature} can't have `asideVisuals`.
   */
  paired?: boolean;

  /**
   * `true` if the `asideVisuals` of the {@link Feature} should appear to the
   * left of (rather than to the right of) the rest of this
   * {@link FeatureShowcase} on wide viewports, `false` otherwise (and by
   * default). Ignored if this {@link FeatureShowcase} is `paired` or its
   * {@link Feature} has no `asideVisuals`.
   */
  reversed?: boolean;
};

/**
 * Renders the specified {@link Feature}, preceded by its `eyebrow` (if any),
 * with each of its {@link Visual}s in a {@link Figure}. Unless this component
 * is `paired`, its `visuals` sit beneath its copy, and its `asideVisuals` (if
 * any) sit beside both (and beneath them on narrow viewports).
 *
 * Note: This component renders the {@link Feature.headline} as an
 * `<h4>` and as such should be placed within a {@link Subsection}.
 */
const FeatureShowcase = ({
  feature: { eyebrow, headline, description, visuals = [], asideVisuals = [] },
  paired = false,
  reversed = false,
}: FeatureShowcaseProps) => {
  const copy = (
    <div className="flex flex-col gap-3">
      <h4 className="text-lg leading-snug font-semibold">
        {eyebrow && (
          <>
            <Eyebrow as="span" highlighted className="mb-1">
              {eyebrow}
            </Eyebrow>
            {/* Separates the eyebrow from the headline for screen readers */}
            <span className="sr-only">: </span>
          </>
        )}
        {headline}
      </h4>
      <Paragraph>{description}</Paragraph>
    </div>
  );

  if (paired) {
    return (
      // `grid-rows-subgrid` so that each item lines up with its
      // counterpart in the other `FeatureShowcase` in the pair
      <article
        className="grid grid-rows-subgrid gap-y-6"
        style={{ gridRow: `span ${1 + visuals.length}` }}
      >
        {copy}
        {visuals.map((visual, i) => (
          // Centered in its row, which its counterpart may make taller
          <div key={i} className="flex items-center">
            <Figure {...visual} />
          </div>
        ))}
      </article>
    );
  }

  // Keyed by index, since visuals have no stable
  // identity and every list of them is static
  const figures = visuals.map((visual, i) => <Figure key={i} {...visual} />);

  if (!asideVisuals.length) {
    return (
      <article className="flex flex-col gap-4">
        {copy}
        {figures}
      </article>
    );
  }

  return (
    <article className="grid items-center gap-x-10 gap-y-6 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        {copy}
        {figures}
      </div>
      <div
        className={twMerge(
          "flex flex-col items-center gap-6",
          reversed && "sm:order-first",
        )}
      >
        {asideVisuals.map((visual, i) => (
          <Figure key={i} {...visual} />
        ))}
      </div>
    </article>
  );
};

export default FeatureShowcase;
