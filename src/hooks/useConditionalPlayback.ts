import { useEffect, type RefObject } from "react";
import { play } from "@/utils/playback";

/**
 * Plays the `HTMLVideoElement` assigned to
 * the specified `ref` iff `playing` is `true`.
 * @param ref a `RefObject` for the video to be played
 * @param playing `true` if the video should be playing,
 *                `false` if it should be paused instead
 */
const useConditionalPlayback = (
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

export default useConditionalPlayback;
