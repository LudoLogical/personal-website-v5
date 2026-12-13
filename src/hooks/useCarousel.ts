import { useEffect, useRef, useState, type RefObject } from "react";
import useEveryAnimationFrame from "@/hooks/useEveryAnimationFrame";
import usePlaybackState from "@/hooks/usePlaybackState";
import { getProgressFraction, play, showProgress } from "@/utils/playback";

/**
 * The carousel state tracked and returned by {@link useCarousel}.
 */
export type CarouselState = {
  /**
   * The videos in the carousel (if it holds videos),
   * in the order in which they are to be played.
   */
  videoRefs: RefObject<(HTMLVideoElement | null)[]>;

  /**
   * The index of the item currently being shown.
   */
  currentItemIndex: number;

  /**
   * `true` if the carousel is paused, `false` otherwise.
   */
  paused: boolean;

  /**
   * Pauses or resumes the carousel.
   */
  setPaused: (paused: boolean) => void;

  /**
   * Makes the item at the specified index (wrapping around at either end of
   * the carousel) the one currently being shown, rewinding it if it's a video.
   */
  showItem: (nextItemIndex: number) => void;
};

/**
 * Tracks which of the items in the carousel whose root `Element` is assigned
 * to the specified `ref` is currently being shown, and exposes the progress
 * of the current item via {@link showProgress}. Whenever the carousel should
 * be playing (see {@link usePlaybackState}), it plays the current video (if
 * the carousel holds videos), or else shows each item for `itemDuration`
 * before moving on to the next one (or back to the first one).
 *
 * Note: A video carousel's caller is responsible for assigning each of its
 * videos to the returned `videoRefs` and for advancing the carousel (via
 * `showItem`) when the current video ends.
 * @param ref a `RefObject` for the root `Element` of the carousel
 * @param numItems the number of items in the carousel
 * @param itemDuration the duration, in milliseconds, for which the carousel
 *                     should show each of its items, or `null` if they're
 *                     videos (whose progress is their own)
 * @param suspended `true` if the carousel's playback must be interrupted
 *                  (e.g., because it is covered by a dialog that shows the
 *                  same item), `false` otherwise (and by default)
 * @returns the {@link CarouselState} of the carousel
 */
const useCarousel = (
  ref: RefObject<HTMLElement | null>,
  numItems: number,
  itemDuration: number | null,
  suspended = false,
): CarouselState => {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  // The duration, in milliseconds, for which the current item has been shown
  const elapsedDuration = useRef(0);

  const { paused, playing, setPaused } = usePlaybackState(ref, suspended);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);

  useEffect(() => {
    const video = videoRefs.current[currentItemIndex];
    if (!video || !playing) return;

    play(video);
    return () => video.pause();
  }, [currentItemIndex, playing]);

  const showItem = (nextItemIndex: number) => {
    // Adding `numItems` accounts for the case where `nextItemIndex` is -1
    const itemIndex = (nextItemIndex + numItems) % numItems;

    // The rewind happens here (and not in the effect) so that
    // it applies even when `itemIndex === currentItemIndex`
    const video = videoRefs.current[itemIndex];
    if (video) video.currentTime = 0;
    elapsedDuration.current = 0;
    showProgress(ref.current, 0);
    setCurrentItemIndex(itemIndex);
  };

  useEveryAnimationFrame(playing, (frameDuration) => {
    if (itemDuration === null) {
      const progressFraction = getProgressFraction(
        videoRefs.current[currentItemIndex],
      );
      if (progressFraction === null) return; // wait until the video has loaded
      showProgress(ref.current, progressFraction);
      return;
    }

    elapsedDuration.current += frameDuration;
    if (elapsedDuration.current >= itemDuration) {
      showItem(currentItemIndex + 1);
      return;
    }

    showProgress(ref.current, elapsedDuration.current / itemDuration);
  });

  return { videoRefs, currentItemIndex, paused, setPaused, showItem };
};

export default useCarousel;
