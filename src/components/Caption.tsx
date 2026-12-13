import type { ReactNode } from "react";
import { twMerge } from "@/lib/twMerge";

export type CaptionProps = {
  /**
   * `true` if this {@link Caption} is detached from any `<figure>` and
   * thus rendered as a `<p>`, `false` otherwise (and by default).
   */
  detached?: boolean;

  /**
   * Classes for the `<figcaption>` (or `<p>`) of this {@link Caption}.
   * Applied after (and thus take precedence over) internal defaults.
   */
  className?: string;

  /**
   * The content of this {@link Caption}.
   */
  children: ReactNode;
};

/**
 * Renders the specified `children` as a caption centered beneath the visual
 * that it describes: the `<figcaption>` of the `<figure>` that contains this
 * component, or a `<p>` if it's `detached`.
 *
 * Note: This component uses `text-box-trim` (which clamps the top and bottom
 * of its bounding box to the cap height of the first line and the baseline of
 * the last line, respectively, making vertical spacing easier to optimize).
 */
const Caption = ({ detached = false, className, children }: CaptionProps) => {
  const RootElement = detached ? "p" : "figcaption";
  return (
    <RootElement
      className={twMerge(
        "px-4 text-center text-sm text-balance text-base-content/60 text-box-trim",
        className,
      )}
    >
      {children}
    </RootElement>
  );
};

export default Caption;
