import { Pause, Play, X } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import useEveryAnimationFrame from "@/hooks/useEveryAnimationFrame";
import { twMerge } from "@/lib/twMerge";
import { ControlButton, ProgressTrack } from "./controls";
import { DeviceFrame } from "./devices";
import {
  getProgressFraction,
  showProgress,
  useConditionalPlayback,
} from "./playback";
import type { Device, Video } from "./types";

export type LightboxProps = {
  /**
   * A short description of the content of this {@link Lightbox}
   * (e.g., "Expanded image"). Only exposed to ATs.
   */
  label: string;

  /**
   * The {@link Device} on which the `children` were recorded, whose
   * (non-interactive) {@link DeviceFrame} surrounds them. Omitted for
   * content that wasn't recorded on a {@link Device} (e.g., an image),
   * which sits in a card beneath an empty title bar instead.
   */
  device?: Extract<Device, "window">;

  /**
   * The aspect ratio (width divided by height) of the area in which the
   * `children` are shown: the screen of the {@link DeviceFrame}, if any.
   */
  aspectRatio: number;

  /**
   * Controls for the `children` (e.g., a play/pause button), to be rendered
   * in a bar beneath them that must be 3rem tall. Omitted if no such
   * controls are necessary.
   */
  controls?: ReactNode;

  /**
   * The callback to be invoked when this {@link Lightbox} is closed.
   */
  onClose: () => void;

  /**
   * The content of this {@link Lightbox} (e.g., an image), which should fill
   * the area it is given. Said area is the containing block for any
   * absolutely positioned content.
   */
  children: ReactNode;
};

/**
 * Renders the specified `children` in a modal dialog that darkens everything
 * beneath it. They sit in the {@link DeviceFrame} of the specified `device`,
 * or else in a card beneath an empty title bar, with the specified `controls`
 * (if any) beneath them. This chrome is as large as the viewport allows with
 * the `children` at the specified `aspectRatio`.
 *
 * The dialog opens as soon as this component mounts. It closes (and invokes
 * the specified `onClose` callback) when the user clicks (or taps) on its
 * "Close" button, presses Escape, or clicks (or taps) anywhere outside of
 * its chrome.
 *
 * @privateRemarks
 *
 * Videos recorded on a phone or a watch can't be expanded yet. To support
 * them:
 *
 * - Widen `device` to {@link Device}. The `"static"` {@link DeviceFrame}
 *   already draws every device's shell, but {@link ScrubbingPlayer} must
 *   pass its video's `device` instead of `"window"`.
 * - Size the chrome differently. These frames are portrait, so the height
 *   of the viewport bounds them, and their chrome is fixed on every side
 *   (a phone's border and padding are 11px a side, and a watch's bezel is
 *   32px), so the width can't come from `aspectRatio` alone. Instead, take
 *   the height left after the margins, the vertical chrome, and any
 *   `controls` (plus the frame's 0.75rem gap above them); multiply it by
 *   the screen's aspect ratio; and add the horizontal chrome.
 * - Move the close button outside of the frame (e.g., beside it, at the
 *   top right of the dialog). Neither frame has a title bar, and an
 *   `overlay` would cover the screen.
 * - `controls` can stay in the frame's `footer`, which renders beneath
 *   the frame of any {@link Device} other than a window. The look and
 *   feel of those `controls` is an unresolved design question.
 * - Lift the `expandable?: never` restrictions in the phone and watch
 *   branches of `VideoBodyProps` and `CarouselBodyProps`, and widen
 *   the `video` of {@link ScrubbingPlayer} to {@link Video}. Then drop the
 *   `device === "window"` checks that guard {@link ScrubbingPlayer} in
 *   `VideoBody` and `CarouselBody`, and give the latter's phone and watch
 *   layout the expand button and {@link ScrubbingPlayer} of its window
 *   layout.
 * - Revisit D5, D17, and I5 in `docs/visuals-architecture/`.
 */
export const Lightbox = ({
  label,
  device,
  aspectRatio,
  controls,
  onClose,
  children,
}: LightboxProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Guarded b/c this effect gets run twice when in strict mode
    if (!dialog.open) dialog.showModal();
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      className="modal motion-reduce:transition-none"
      onClose={onClose}
    >
      {/* The chrome is as wide as the `--lightbox-margins` (which are sized
          based on the viewport's smaller dimension) allow, capped to prevent
          the sum of its height and those margins from exceeding the height
          of the viewport */}
      {/* Math: either chrome adds 3rem (title bar) + 0.125rem (border)
          = 3.125rem to the height of the `children`, plus 3rem for any
          `controls` */}
      <div
        className={twMerge(
          "relative w-[min(100%-var(--lightbox-margins),(100dvh-var(--lightbox-margins)-var(--lightbox-chrome-height))*var(--lightbox-aspect-ratio))] [--lightbox-chrome-height:3.125rem] [--lightbox-margins:clamp(1rem,5vmin,4rem)] [grid-area:1/1]",
          controls && "[--lightbox-chrome-height:6.125rem]",
        )}
        style={{ "--lightbox-aspect-ratio": aspectRatio } as CSSProperties}
      >
        {/* 8px inside the chrome's 1px border, which centers it in the title
            bar. Precedes the chrome so that it comes first in focus order,
            hence `z-1` to stay above a positioned chrome (e.g., a window) */}
        <button
          type="button"
          aria-label="Close"
          className="btn absolute top-2.25 right-2.25 z-1 btn-circle btn-ghost btn-sm hover:border-transparent hover:bg-base-content/20"
          onClick={close}
        >
          <X aria-hidden className="size-4" />
        </button>

        {device ? (
          <DeviceFrame
            kind="static"
            device={device}
            aspectRatio={aspectRatio}
            footer={controls}
          >
            {children}
          </DeviceFrame>
        ) : (
          <div className="overflow-hidden rounded-box border border-base-content/10 bg-base-200 shadow-lg">
            <div className="h-12" />
            <div className="relative aspect-(--lightbox-aspect-ratio) bg-base-100">
              {children}
            </div>
            {controls}
          </div>
        )}
      </div>

      <div aria-hidden className="modal-backdrop" onClick={close} />
    </dialog>
  );
};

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
export const ScrubbingPlayer = ({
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
