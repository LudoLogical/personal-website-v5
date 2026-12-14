import type { default as ProgressTrack } from "@/components/media/ProgressTrack";

/**
 * Plays the specified video.
 * @param video the video to be played
 */
export const play = (video: HTMLVideoElement) =>
  // If playback is interrupted (e.g., by a pause)
  // before it starts, simply ignore the rejection
  void video.play().catch(() => {});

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
