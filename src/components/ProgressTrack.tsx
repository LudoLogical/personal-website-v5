import { twMerge } from "@/lib/twMerge";

export type ProgressTrackProps = {
  /**
   * `true` if this {@link ProgressTrack} should depict the current value
   * of `--playback-progress`, `false` if it should be empty instead.
   */
  active: boolean;

  /**
   * Classes for the container `<span>` of this {@link ProgressTrack}.
   */
  className?: string;
};

/**
 * Renders a thin horizontal track which, while `active`, is filled from left
 * to right according to the `--playback-progress` of the media player that
 * contains it.
 *
 * Note: This component is hidden from ATs, so its parent is
 * responsible for supplying an `aria-label` if one is necessary.
 */
const ProgressTrack = ({ active, className }: ProgressTrackProps) => (
  <span
    aria-hidden
    className={twMerge(
      "block h-1 overflow-hidden rounded-full bg-base-content/15",
      className,
    )}
  >
    {active && (
      <span className="block size-full origin-left scale-x-(--playback-progress,0) bg-primary" />
    )}
  </span>
);

export default ProgressTrack;
