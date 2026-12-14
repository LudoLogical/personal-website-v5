import type { ReactNode } from "react";
import ProgressTrack from "@/components/media/ProgressTrack";
import { twMerge } from "@/lib/twMerge";

export type ProgressTracksProps = {
  /**
   * `true` if each of the `labels` should be shown beneath its
   * {@link ProgressTrack} in a vertical list, `false` otherwise
   * (and by default).
   */
  labeled?: boolean;

  /**
   * The names of the items to which the {@link ProgressTrack}s in this
   * {@link ProgressTracks} correspond, in the order in which those items
   * are shown. Each one is the accessible name of its {@link ProgressTrack},
   * shown beneath it iff `labeled` (and otherwise only exposed to ATs), so
   * it must contain text.
   */
  labels: ReactNode[];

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
 * Renders a row of selectable {@link ProgressTrack}s, or, if `labeled`, a
 * vertical list of them with each one's label beneath it. Each track
 * corresponds to an item in a carousel, and exactly one of them must be
 * `active` at a time. A visible label is emphasized while its track is active.
 */
const ProgressTracks = ({
  labeled = false,
  labels,
  currentIndex,
  className,
  onSelect,
}: ProgressTracksProps) => (
  <ol
    className={twMerge(
      labeled ? "flex flex-col gap-2" : "flex gap-1.5",
      className,
    )}
  >
    {labels.map((label, i) => {
      const isActive = i === currentIndex;
      return (
        // The tracks are a static sequence
        <li key={i} className={twMerge(!labeled && "flex-1")}>
          {/* Padded to enlarge the tap target */}
          <button
            type="button"
            aria-current={isActive || undefined}
            className={twMerge(
              "group/track w-full cursor-pointer py-3",
              labeled ? "flex flex-col gap-3 text-start" : "block",
            )}
            onClick={() => onSelect(i)}
          >
            <ProgressTrack
              active={isActive}
              className="transition-colors group-hover/track:bg-base-content/30 motion-reduce:transition-none"
            />
            <span
              className={
                labeled
                  ? twMerge(
                      "font-semibold text-balance transition-colors motion-reduce:transition-none",
                      isActive
                        ? "text-base-content"
                        : "text-base-content/50 group-hover/track:text-base-content/80",
                    )
                  : "sr-only"
              }
            >
              {label}
            </span>
          </button>
        </li>
      );
    })}
  </ol>
);

export default ProgressTracks;
