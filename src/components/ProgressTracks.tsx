import ProgressTrack from "@/components/ProgressTrack";
import { twMerge } from "@/lib/twMerge";

export type ProgressTracksProps = {
  /**
   * The names of the items to which the {@link ProgressTrack}s in this
   * {@link ProgressTracks} correspond, in the order in which those items
   * are shown. Only exposed to ATs.
   */
  labels: string[];

  /**
   * The index (in `labels`) of the item that
   * corresponds to the active {@link ProgressTrack}.
   */
  currentIndex: number;

  /**
   * Classes for the container `<ol>` of this {@link ProgressTracks}.
   */
  className?: string;

  /**
   * The callback to be invoked whenever the user clicks (or taps) on one of the
   * {@link ProgressTrack}s in this {@link ProgressTracks}; receives the index
   * (in `labels`) of the item which corresponds to that {@link ProgressTrack}.
   */
  onSelect: (index: number) => void;
};

/**
 * Renders a row of selectable {@link ProgressTrack}s, each of which corresponds
 * to an item in a carousel and exactly one of which must be `active` at a time.
 */
const ProgressTracks = ({
  labels,
  currentIndex,
  className,
  onSelect,
}: ProgressTracksProps) => (
  <ol className={twMerge("flex gap-1.5", className)}>
    {labels.map((label, i) => (
      <li key={label} className="flex-1">
        {/* Padded to enlarge the tap target */}
        <button
          type="button"
          aria-label={label}
          aria-current={i === currentIndex || undefined}
          className="group/segment block w-full cursor-pointer py-3"
          onClick={() => onSelect(i)}
        >
          <ProgressTrack
            active={i === currentIndex}
            className="transition-colors group-hover/segment:bg-base-content/30 motion-reduce:transition-none"
          />
        </button>
      </li>
    ))}
  </ol>
);

export default ProgressTracks;
