import type { ReactNode } from "react";
import ProgressTrack from "@/components/ProgressTrack";
import { twMerge } from "@/lib/twMerge";

export type ProgressStepsProps = {
  /**
   * The captions of the items to which the steps in this
   * {@link ProgressSteps} correspond, in the order in which
   * those items are shown. Each one is also the accessible
   * name of its step, so it must contain text.
   */
  labels: ReactNode[];

  /**
   * The index (in `labels`) of the item that corresponds to the active step.
   */
  currentIndex: number;

  /**
   * Classes for the container `<ol>` of this {@link ProgressSteps}.
   */
  className?: string;

  /**
   * The callback to be invoked whenever the user clicks (or taps) on one of
   * the steps in this {@link ProgressSteps}; receives the index (in `labels`)
   * of the item which corresponds to that step.
   */
  onSelect: (index: number) => void;
};

/**
 * Renders a vertical list of selectable steps, each of which corresponds to an
 * item in a carousel and displays that item's caption beneath a
 * {@link ProgressTrack}. Exactly one of the steps must be active at a time,
 * and its caption is emphasized.
 */
const ProgressSteps = ({
  labels,
  currentIndex,
  className,
  onSelect,
}: ProgressStepsProps) => (
  <ol className={twMerge("flex flex-col gap-2", className)}>
    {labels.map((label, i) => (
      // The steps are a static sequence
      <li key={i}>
        {/* Padded to enlarge the tap target */}
        <button
          type="button"
          aria-current={i === currentIndex || undefined}
          className="group/step flex w-full cursor-pointer flex-col gap-3 py-3 text-start"
          onClick={() => onSelect(i)}
        >
          <ProgressTrack
            active={i === currentIndex}
            className="transition-colors group-hover/step:bg-base-content/30 motion-reduce:transition-none"
          />
          <span
            className={twMerge(
              "font-semibold text-balance transition-colors motion-reduce:transition-none",
              i === currentIndex
                ? "text-base-content"
                : "text-base-content/50 group-hover/step:text-base-content/80",
            )}
          >
            {label}
          </span>
        </button>
      </li>
    ))}
  </ol>
);

export default ProgressSteps;
