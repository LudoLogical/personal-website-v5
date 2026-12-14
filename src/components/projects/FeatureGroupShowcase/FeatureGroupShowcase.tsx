import Subsection from "@/components/sections/Subsection";
import type { Heading } from "@/components/sections/TableOfContents";
import FeatureShowcase, { type Feature } from "./FeatureShowcase";

/**
 * A collection of related {@link Feature}s.
 */
export type FeatureGroup = {
  /**
   * The {@link Heading} that labels this {@link FeatureGroup}.
   */
  heading: Heading;
} & (
  | {
      /**
       * `true` if the {@link Feature}s in this {@link FeatureGroup} parallel
       * one another and should thus be laid out side by side in pairs,
       * `false` otherwise (and by default). Paired {@link Feature}s can't
       * have `asideVisuals`.
       */
      paired: true;

      /**
       * The {@link Feature}s in this {@link FeatureGroup},
       * in the order in which they are to be displayed.
       */
      features: Omit<Feature, "asideVisuals">[];
    }
  | {
      // Props inherit doc comments from the other branch
      paired?: false;
      features: Feature[];
    }
);

export type FeatureGroupShowcaseProps = {
  /**
   * The {@link FeatureGroup} to be rendered
   * in this {@link FeatureGroupShowcase}.
   */
  group: FeatureGroup;
};

/**
 * Renders the specified {@link FeatureGroup} as a {@link Subsection} that
 * contains a {@link FeatureShowcase} for each of its {@link Feature}s. If the
 * {@link FeatureGroup} is `paired`, its {@link Feature}s are laid out side by
 * side in pairs (except on narrow viewports); otherwise, they're stacked, and
 * any `asideVisuals` alternate between their right and left sides.
 */
const FeatureGroupShowcase = ({
  group: { heading, features, paired = false },
}: FeatureGroupShowcaseProps) => (
  <Subsection heading={heading}>
    {paired ? (
      // The `FeatureShowcase`s' own `gap-y-*` overrides this
      // one, which thus only applies between them when stacked
      <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
        {features.map((feature) => (
          <FeatureShowcase key={feature.headline} feature={feature} paired />
        ))}
      </div>
    ) : (
      features.map((feature, i) => (
        <FeatureShowcase
          key={feature.headline}
          feature={feature}
          reversed={i % 2 === 1}
        />
      ))
    )}
  </Subsection>
);

export default FeatureGroupShowcase;
