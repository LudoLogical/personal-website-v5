import { useEffect, useRef, useState, type RefObject } from "react";
import useEveryAnimationFrame from "@/hooks/useEveryAnimationFrame";
import useInView from "@/hooks/useInView";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import type { ProgressTrack } from "./controls";

/**
 * Plays the specified video.
 * @param video the video to be played
 */
export const play = (video: HTMLVideoElement) =>
  // If playback is interrupted (e.g., by a pause)
  // before it starts, simply ignore the rejection
  void video.play().catch(() => {});

/**
 * The media player state tracked and returned by {@link usePlaybackState}.
 */
type PlaybackState = {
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
export const usePlaybackState = (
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

/**
 * Plays the `HTMLVideoElement` assigned to
 * the specified `ref` iff `playing` is `true`.
 * @param ref a `RefObject` for the video to be played
 * @param playing `true` if the video should be playing,
 *                `false` if it should be paused instead
 */
export const useConditionalPlayback = (
  ref: RefObject<HTMLVideoElement | null>,
  playing: boolean,
) => {
  useEffect(() => {
    const video = ref.current;
    if (!video || !playing) return;

    play(video);
    return () => video.pause();
  }, [ref, playing]);
};

/**
 * Calculuates the fraction of the duration
 * of the specified video that has been played.
 * @param video the video for which progress is to be computed
 *              (or `null` if it isn't mounted)
 * @returns the fraction, in [0, 1], of the video's duration that has
 *          elapsed, or `null` if that value cannot be determined yet
 */
export const getProgressFraction = (
  video: HTMLVideoElement | null,
): number | null =>
  // `duration` is `NaN` until the video's metadata has loaded
  video?.duration ? video.currentTime / video.duration : null;

/**
 * Exposes the specified `fraction` as the CSS variable
 * `--playback-progress` on the specified media player root element so that
 * a child {@link ProgressTrack} can depict it without having to re-render
 * the player on every frame.
 * @param root the root element of the media player
 *             (or `null` if it isn't mounted)
 * @param fraction the fraction, in [0, 1], of the current
 *                 playback duration that has elapsed
 */
export const showProgress = (root: HTMLElement | null, fraction: number) =>
  root?.style.setProperty("--playback-progress", `${fraction}`);

/**
 * The carousel state tracked and returned by {@link useVideoCarousel}.
 */
type VideoCarouselState = {
  /**
   * The videos in the carousel, in the order in which they are to be played.
   */
  videoRefs: RefObject<(HTMLVideoElement | null)[]>;

  /**
   * The index (in `videoRefs`) of the video currently being shown.
   */
  currentDemoIndex: number;

  /**
   * `true` if the carousel is paused, `false` otherwise.
   */
  paused: boolean;

  /**
   * Pauses or resumes the carousel.
   */
  setPaused: (paused: boolean) => void;

  /**
   * Rewinds the video at the specified index (wrapping around at either
   * end of `videoRefs`) and makes it the one currently being shown.
   */
  showDemo: (nextDemoIndex: number) => void;
};

/**
 * Tracks which of the videos in the carousel whose root `Element` is assigned
 * to the specified `ref` is currently being shown. Plays that video whenever
 * the carousel should be playing (see {@link usePlaybackState}) and exposes
 * its progress via {@link showProgress}.
 *
 * Note: The caller is responsible for assigning each of the carousel's videos
 * to the returned `videoRefs` and for advancing the carousel (via `showDemo`)
 * when the current video ends.
 * @param ref a `RefObject` for the root `Element` of the carousel
 * @param numDemos the number of videos in the carousel
 * @param suspended `true` if the carousel's playback must be interrupted
 *                  (e.g., because it is covered by a dialog that plays the
 *                  same video), `false` otherwise (and by default)
 * @returns the {@link VideoCarouselState} of the carousel
 */
export const useVideoCarousel = (
  ref: RefObject<HTMLElement | null>,
  numDemos: number,
  suspended = false,
): VideoCarouselState => {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const { paused, playing, setPaused } = usePlaybackState(ref, suspended);
  const [currentDemoIndex, setCurrentDemoIndex] = useState(0);

  useEffect(() => {
    const video = videoRefs.current[currentDemoIndex];
    if (!video || !playing) return;

    play(video);
    return () => video.pause();
  }, [currentDemoIndex, playing]);

  useEveryAnimationFrame(playing, () => {
    const progressFraction = getProgressFraction(
      videoRefs.current[currentDemoIndex],
    );
    if (progressFraction === null) return; // wait until the video has loaded
    showProgress(ref.current, progressFraction);
  });

  const showDemo = (nextDemoIndex: number) => {
    // Adding `numDemos` accounts for the case where `nextDemoIndex` is -1
    const demoIndex = (nextDemoIndex + numDemos) % numDemos;

    // The rewind happens here (and not in the effect) so that
    // it applies even when `demoIndex === currentDemoIndex`
    const video = videoRefs.current[demoIndex];
    if (video) video.currentTime = 0;
    showProgress(ref.current, 0);
    setCurrentDemoIndex(demoIndex);
  };

  return { videoRefs, currentDemoIndex, paused, setPaused, showDemo };
};

/**
 * The carousel state tracked and returned by {@link useTimedCarousel}.
 */
type TimedCarouselState = {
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
   * Makes the item at the specified index (wrapping around at either
   * end of the carousel) the one currently being shown.
   */
  showItem: (nextItemIndex: number) => void;
};

/**
 * Tracks which of the items in the carousel whose root `Element` is assigned
 * to the specified `ref` is currently being shown. Whenever the carousel should
 * be playing (see {@link usePlaybackState}), it shows each item for the same
 * fixed duration before moving on to the next one (or back to the first one)
 * and exposes the elapsed fraction of that duration via {@link showProgress}.
 * @param ref a `RefObject` for the root `Element` of the carousel
 * @param numItems the number of items in the carousel
 * @param itemDuration the duration, in milliseconds, for which
 *                     the carousel should show each of its items
 * @param suspended `true` if the carousel's playback must be interrupted
 *                  (e.g., because it is covered by a dialog that shows the
 *                  same item), `false` otherwise (and by default)
 * @returns the {@link TimedCarouselState} of the carousel
 */
export const useTimedCarousel = (
  ref: RefObject<HTMLElement | null>,
  numItems: number,
  itemDuration: number,
  suspended = false,
): TimedCarouselState => {
  // The duration, in milliseconds, for which the current item has been shown
  const elapsedDuration = useRef(0);

  const { paused, playing, setPaused } = usePlaybackState(ref, suspended);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);

  const showItem = (nextItemIndex: number) => {
    elapsedDuration.current = 0;
    showProgress(ref.current, 0);
    // Adding `numItems` accounts for the case where `nextItemIndex` is -1
    setCurrentItemIndex((nextItemIndex + numItems) % numItems);
  };

  useEveryAnimationFrame(playing, (frameDuration) => {
    elapsedDuration.current += frameDuration;
    if (elapsedDuration.current >= itemDuration) {
      showItem(currentItemIndex + 1);
      return;
    }

    showProgress(ref.current, elapsedDuration.current / itemDuration);
  });

  return { currentItemIndex, paused, setPaused, showItem };
};

/**
 * The carousel state tracked and returned by {@link useCarousel}.
 */
type CarouselState = {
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
export const useCarousel = (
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
