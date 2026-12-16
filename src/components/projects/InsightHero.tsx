import type { ReactNode } from "react";
import HyphenSafe from "@/components/text/HyphenSafe";
import Paragraph from "@/components/text/Paragraph";

/**
 * A key finding gleaned from the research conducted
 * for a project presented in a case study.
 */
export type Insight = {
  /**
   * A one-sentence summary of this {@link Insight}.
   */
  headline: string;

  /**
   * An elaboration on the nature and significance of this {@link Insight}.
   */
  details: ReactNode;
};

export type InsightHeroProps = {
  /**
   * The {@link Insight} to be rendered in this {@link InsightHero}.
   */
  insight: Insight;
};

/**
 * Renders the specified {@link Insight}.
 *
 * Note: Hyphenated word pairs in the {@link Insight.headline}
 * never break across lines.
 */
const InsightHero = ({ insight: { headline, details } }: InsightHeroProps) => (
  <div className="flex flex-col gap-3 border-s-2 border-secondary ps-5">
    <h3 className="text-xl leading-snug font-semibold">
      <HyphenSafe>{headline}</HyphenSafe>
    </h3>
    <Paragraph>{details}</Paragraph>
  </div>
);

export default InsightHero;
