import type { ReactNode } from "react";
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

/**
 * A pattern matching any contiguous group of alphanumeric characters joined
 * by hyphens (e.g., "step-by-step"), excluding any adjacent punctuation.
 *
 * @remarks
 *
 * Trailing punctuation must be excluded b/c `text-wrap: balance` won't
 * break after a `<span>` with `whitespace-nowrap` that ends in punctuation
 * (e.g., a comma) in (at least) Chrome
 */
const HYPHENATED_TOKEN = /([\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+)/u;

/**
 * Renders the specified `text` such that every hyphenated
 * word sequence (e.g., "step-by-step") stays on a single line.
 * @param text the text to be rendered
 * @returns a `<span>` containing the `text` in which each hyphenated word
 *          sequence is wrapped in an inner `<span>` with `whitespace-nowrap`
 */
const renderWithoutHyphenBreaks = (text: string): ReactNode =>
  text.split(HYPHENATED_TOKEN).map((part, i) =>
    // Splitting on a capturing group puts the matches at odd indices
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );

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
    <h3 className="text-xl leading-snug font-semibold text-balance">
      {renderWithoutHyphenBreaks(headline)}
    </h3>
    <Paragraph>{details}</Paragraph>
  </div>
);

export default InsightHero;
