import { useState, type RefObject } from "react";
import useInView from "@/hooks/useInView";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";

/**
 * The media player state tracked and returned by {@link usePlaybackState}.
 */
export type PlaybackState = {
  /**
   * `true` if the media player is paused, `false` otherwise.
   */
  paused: boolean;

  /**
   * `true` if the media player should currently be playing (i.e., iff
   * it is in view, not `paused`, and not `suspended`), `false` otherwise.
   */
  playing: boolean;

  /**
   * Pauses or resumes the player.
   */
  setPaused: (paused: boolean) => void;
};

/**
 * Tracks whether the media player whose root `Element` is assigned to the
 * specified `ref` is paused and whether it should currently be playing.
 * A media player starts out paused iff the user `prefers-reduced-motion`
 * and only ever advances while it is in view.
 * @param ref a `RefObject` for the root `Element` of the player
 * @param suspended `true` if the media player's playback must be interrupted
 *                  (e.g., because it is covered by a dialog that plays the
 *                  same video), `false` otherwise (and by default)
 * @returns the {@link PlaybackState} state of the media player
 */
const usePlaybackState = (
  ref: RefObject<Element | null>,
  suspended = false,
): PlaybackState => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const inView = useInView(ref);

  // `null` until initialized by user action
  const [manuallyPaused, setManuallyPaused] = useState<boolean | null>(null);
  const paused = manuallyPaused ?? prefersReducedMotion;

  return {
    paused,
    playing: inView && !paused && !suspended,
    setPaused: setManuallyPaused,
  };
};

export default usePlaybackState;
