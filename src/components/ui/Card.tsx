import type { ReactNode } from "react";
import type { default as ActivityAccordionItem } from "@/components/projects/ActivityAccordionItem";
import { twMerge } from "@/lib/twMerge";

/**
 * The surface on which a {@link Card} sits, which sets its background:
 * `"normal"` (`bg-base-200`) for the page itself, or `"inset"` (`bg-base-100`)
 * for a `bg-base-200` surface, such as an {@link ActivityAccordionItem}.
 */
export type Tone = "normal" | "inset";

/**
 * The background class of a {@link Card}, by {@link Tone}.
 */
const TONE_CLASS_NAMES: Record<Tone, string> = {
  normal: "bg-base-200",
  inset: "bg-base-100",
};

export type CardProps = {
  /**
   * The {@link Tone} of this {@link Card}. Defaults to `"normal"`.
   */
  tone?: Tone;

  /**
   * `true` if this {@link Card} should have no padding (e.g., because its
   * content pads itself), `false` otherwise (and by default).
   */
  flush?: boolean;

  /**
   * Classes for the container `<div>` of this {@link Card} (e.g., its
   * gap, or padding of its own). Applied after (and thus take precedence
   * over) internal defaults.
   */
  className?: string;

  /**
   * The content of this {@link Card}, which is laid out in a column.
   */
  children: ReactNode;
};

/**
 * Renders the specified `children` in a column on a bordered, rounded card
 * whose background follows its `tone`. It's padded by 20px (24px from `sm`
 * up), unless it's `flush`. Unlike daisyUI's `card-body`, it doesn't shrink
 * its text.
 */
const Card = ({
  tone = "normal",
  flush = false,
  className,
  children,
}: CardProps) => (
  <div
    className={twMerge(
      "flex flex-col rounded-box border border-base-content/10",
      TONE_CLASS_NAMES[tone],
      !flush && "p-5 sm:p-6",
      className,
    )}
  >
    {children}
  </div>
);

export default Card;
