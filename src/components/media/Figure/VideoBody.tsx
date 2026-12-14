"use client";

import { useRef, useState } from "react";
import DeviceFrame, {
  PORTRAIT_FRAME_WIDTH_CLASS_NAMES,
  type Device,
} from "@/components/media/DeviceFrame";
import FloatingButton from "@/components/media/FloatingButton";
import ScrubbingPlayer from "@/components/media/ScrubbingPlayer";
import useConditionalPlayback from "@/hooks/useConditionalPlayback";
import useEveryAnimationFrame from "@/hooks/useEveryAnimationFrame";
import usePlaybackState from "@/hooks/usePlaybackState";
import { twMerge } from "@/lib/twMerge";
import { getProgressFraction, showProgress } from "@/utils/playback";
import type { Video } from "./types";

export type VideoBodyProps =
  | {
      /**
       * The {@link Video} to be played in this {@link VideoBody}.
       */
      video: Video<"window">;

      /**
       * `true` if this {@link VideoBody} should offer to expand its video
       * into a {@link ScrubbingPlayer}, `false` otherwise (and by default).
       * Only allowed for videos recorded in a window.
       */
      expandable?: boolean;
    }
  | {
      // Props inherit doc comments from the other branch
      video: Video<"phone" | "watch">;
      expandable?: never;
    };

/**
 * Renders the specified `video` in the {@link DeviceFrame} of the
 * {@link Device} on which it was recorded. A window's frame is as wide as
 * its container, and any other frame is centered and no wider than its
 * full size.
 *
 * The video plays automatically whenever it is in view and can be paused or
 * resumed by clicking on it. Playback loops when the video ends. A bar beneath
 * the video shows how much of it has played. The video is paused by default if
 * the user `prefers-reduced-motion`.
 *
 * If this component is `expandable`, hovering over the video reveals a button
 * in its top-right corner that, when clicked, opens a {@link ScrubbingPlayer}
 * version of the video that pauses its progenitor until it is closed and
 * immediately begins playback where the original video left off.
 */
const VideoBody = ({ video, expandable = false }: VideoBodyProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // `null` iff the `ScrubbingPlayer` is not visible
  const [timeWhenExpanded, setTimeWhenExpanded] = useState<number | null>(null);
  const { paused, playing, setPaused } = usePlaybackState(
    rootRef,
    timeWhenExpanded !== null,
  );

  useConditionalPlayback(videoRef, playing);

  useEveryAnimationFrame(playing, () => {
    const progressFraction = getProgressFraction(videoRef.current);
    if (progressFraction === null) return; // wait until the video has loaded
    showProgress(rootRef.current, progressFraction);
  });

  return (
    <>
      <DeviceFrame
        ref={rootRef}
        kind="interactive"
        device={video.device}
        aspectRatio={video.width / video.height}
        label={video.alt}
        paused={paused}
        tracked
        overlay={
          expandable && (
            <FloatingButton
              kind="expand"
              label={`Expand video: ${video.alt}`}
              visible={paused}
              onClick={() =>
                setTimeWhenExpanded(videoRef.current?.currentTime ?? 0)
              }
            />
          )
        }
        className={
          video.device === "window"
            ? undefined
            : twMerge(
                "mx-auto w-full",
                PORTRAIT_FRAME_WIDTH_CLASS_NAMES[video.device],
              )
        }
        onTogglePlayback={() => setPaused(!paused)}
      >
        <video
          ref={videoRef}
          src={video.src}
          muted
          loop
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          preload="metadata"
          className="block size-full object-cover"
        />
      </DeviceFrame>

      {/* Only a window video is `expandable`, but
          only its `device` narrows its type to one */}
      {timeWhenExpanded !== null && video.device === "window" && (
        <ScrubbingPlayer
          video={video}
          initialTime={timeWhenExpanded}
          initiallyPaused={paused}
          onClose={() => setTimeWhenExpanded(null)}
        />
      )}
    </>
  );
};

export default VideoBody;
