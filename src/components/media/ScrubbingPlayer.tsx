import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ControlButton from "@/components/media/ControlButton";
import type { Video } from "@/components/media/Figure";
import Lightbox from "@/components/media/Lightbox";
import ProgressTrack from "@/components/media/ProgressTrack";
import useConditionalPlayback from "@/hooks/useConditionalPlayback";
import useEveryAnimationFrame from "@/hooks/useEveryAnimationFrame";
import { getProgressFraction, showProgress } from "@/utils/playback";

export type ScrubbingPlayerProps = {
  /**
   * The {@link Video} to be played in this {@link ScrubbingPlayer}.
   */
  video: Video<"window">;

  /**
   * The time, in seconds, from which the video in
   * this {@link ScrubbingPlayer} should begin playback.
   */
  initialTime: number;

  /**
   * `true` if the video in this {@link ScrubbingPlayer}
   * should start out paused, `false` otherwise.
   */
  initiallyPaused: boolean;

  /**
   * The callback to be invoked when this {@link ScrubbingPlayer} is closed.
   */
  onClose: () => void;
};

/**
 * Renders the specified `video` in a {@link Lightbox}, in the frame of the
 * window in which it was recorded. Playback begins from the specified
 * `initialTime`, loops when the video ends, and can be paused or resumed by
 * clicking on either the video itself or a dedicated button. A scrubber
 * beside said button both depicts the progress of the playback and lets
 * the user seek through the video.
 *
 * The {@link Lightbox} opens as soon as this component mounts, and
 * the specified `onClose` callback is invoked when it closes.
 */
const ScrubbingPlayer = ({
  video: { src, alt, width, height },
  initialTime,
  initiallyPaused,
  onClose,
}: ScrubbingPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const controlBarRef = useRef<HTMLDivElement>(null);
  const scrubberRef = useRef<HTMLInputElement>(null);

  const [paused, setPaused] = useState(initiallyPaused);
  const [scrubbing, setScrubbing] = useState(false);
  const playing = !paused && !scrubbing;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = initialTime;
  }, [initialTime]);

  useConditionalPlayback(videoRef, playing);

  // Runs even while `!playing` to support visual feedback when seeking
  useEveryAnimationFrame(true, () => {
    const progressFraction = getProgressFraction(videoRef.current);

    // Wait until the scrubber exists and the video has loaded
    if (!scrubberRef.current || progressFraction === null) return;

    showProgress(controlBarRef.current, progressFraction);
    scrubberRef.current.value = `${progressFraction * 100}`;
  });

  const scrubTo = (progressPercent: number) => {
    const video = videoRef.current;
    if (!video || !video.duration) return; // wait until the video has loaded
    video.currentTime = (progressPercent / 100) * video.duration;
  };

  const PlaybackIcon = paused ? Play : Pause;

  return (
    <Lightbox
      label={`Expanded video: ${alt}`}
      device="window"
      aspectRatio={width / height}
      controls={
        <div ref={controlBarRef} className="flex items-center gap-4 px-4 py-2">
          <ControlButton
            label={paused ? "Play video" : "Pause video"}
            onClick={() => setPaused(!paused)}
          >
            <PlaybackIcon aria-hidden className="size-3.5 fill-current" />
          </ControlButton>

          <div className="group/scrubber relative flex h-8 flex-1 items-center">
            <ProgressTrack
              active
              className="w-full transition-colors group-hover/scrubber:bg-base-content/30 motion-reduce:transition-none"
            />
            <span
              aria-hidden
              className="absolute left-[calc(var(--playback-progress,0)*100%)] size-3 -translate-x-1/2 rounded-full bg-primary shadow-md group-has-focus-visible/scrubber:outline-2 group-has-focus-visible/scrubber:outline-offset-2 group-has-focus-visible/scrubber:outline-primary"
            />
            {/* Invisibly handles all of the scrubber's interactions */}
            <input
              ref={scrubberRef}
              type="range"
              min={0}
              max={100}
              // In Firefox, the arrow keys move the `value` by 1 when
              // `step` is "any", hence the range of [0, 100] above
              step="any"
              defaultValue={0}
              aria-label="Seek"
              // Overhangs the `<ProgressTrack>` by half the width of a
              // typical native thumb (i.e., drag handle) on each side to
              // ensure that the custom thumb (above) can traverse the full
              // width of the `<input>`'s track
              className="absolute -left-2 h-full w-[calc(100%+(--spacing(4)))] cursor-pointer opacity-0"
              onChange={(e) => scrubTo(e.target.valueAsNumber)}
              onPointerDown={(e) => {
                // Captured so that the release is reported
                // even if it happens away from the scrubber
                e.currentTarget.setPointerCapture(e.pointerId);
                setScrubbing(true);
              }}
              onLostPointerCapture={() => setScrubbing(false)}
            />
          </div>
        </div>
      }
      onClose={onClose}
    >
      {/* Not wrapped in a `<button>` like the other players are b/c
          the `ControlButton` in the `controls` already makes the
          playback toggle functionality accessible */}
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="auto"
        className="block size-full cursor-pointer object-cover"
        onClick={() => setPaused(!paused)}
      />
    </Lightbox>
  );
};

export default ScrubbingPlayer;
