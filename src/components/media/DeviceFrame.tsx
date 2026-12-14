import type { ReactNode, Ref } from "react";
import type { Video } from "@/components/media/Figure";
import FloatingButton from "@/components/media/FloatingButton";
import ProgressTrack from "@/components/media/ProgressTrack";
import { twMerge } from "@/lib/twMerge";

/**
 * A kind of device from whose screen an asset (a screen recording, or a
 * picture of part of a screen) was captured, and thus the kind of
 * {@link DeviceFrame} in which (or at whose scale) it is presented.
 */
export type Device = "window" | "phone" | "watch";

/**
 * The classes shared by every `mockup-window` in which videos are framed.
 */
const WINDOW_CLASS_NAMES =
  "mockup-window border border-base-content/10 bg-base-200 shadow-lg";

/**
 * The classes that cap the width of the {@link DeviceFrame} of each portrait
 * {@link Device}: a phone's frame at 320px (and thus its screen at 298px,
 * inside the 11px of border and padding on each side of a `mockup-phone`),
 * and a watch's screen at 320px (and thus its frame at 384px). Also used to
 * cap the width of content that lines up with said {@link DeviceFrame}.
 */
export const PORTRAIT_FRAME_WIDTH_CLASS_NAMES: Record<
  Exclude<Device, "window">,
  string
> = {
  phone: "max-w-80",
  // Accounts for the 32px bezel on each side
  watch: "max-w-96",
};

/**
 * The width, in pixels, of the screen of each phone depicted in
 * recordings, and thus the width at which any picture of part of
 * said screen was designed.
 */
export const PHONE_SCREEN_WIDTH = 412;

/**
 * The classes for the container of the frame of each {@link Device} (`root`),
 * for that frame (`frame`), for the bezel that surrounds its screen within
 * that frame (`bezel`), and for the element within that frame which its
 * content fills (`screen`), where any are needed. None depend on the aspect
 * ratio of the screen, which comes from {@link DeviceFrame}'s `aspectRatio`.
 */
const FRAME_CLASS_NAMES: Record<
  Device,
  { root?: string; frame: string; bezel?: string; screen?: string }
> = {
  window: { frame: WINDOW_CLASS_NAMES },
  // daisyUI sizes the phone's corners in px for its 462px maximum width, so
  // they're overridden with `cqw` radii that scale with its width alone:
  // the frame's with the root's width, and the screen's with the frame's
  phone: {
    root: "@container",
    frame:
      "mockup-phone @container aspect-auto rounded-[14cqw] [corner-shape:round]",
    screen: "mockup-phone-display h-auto rounded-[11cqw] [corner-shape:round]",
  },
  // Recordings made on a watch depict the watch itself on a black background
  watch: { frame: "overflow-hidden rounded-box bg-black", bezel: "p-8" },
};

export type DeviceFrameProps = {
  /**
   * The {@link Device} whose frame is to be rendered.
   */
  device: Device;

  /**
   * The aspect ratio (width divided by height) of the screen of this
   * {@link DeviceFrame}, which its content should fill (e.g., a
   * {@link Video}'s `width` divided by its `height`).
   */
  aspectRatio: number;

  /**
   * Content to be overlaid on the screen of this {@link DeviceFrame} beside
   * (rather than within) its playback button (if any), e.g., an `"expand"`
   * {@link FloatingButton}. Its containing block spans the screen and its
   * bezel (if any).
   */
  overlay?: ReactNode;

  /**
   * Content to be rendered beneath the screen of this {@link DeviceFrame}
   * (e.g., a status bar): inside the frame of a window, and beneath the
   * frame of any other {@link Device}. Follows the {@link ProgressTrack}
   * of a `tracked` frame. Omitted if no such content is necessary.
   */
  footer?: ReactNode;

  /**
   * A ref to be applied to the container `<div>` of this {@link DeviceFrame}.
   */
  ref?: Ref<HTMLDivElement>;

  /**
   * Classes for the container `<div>` of this {@link DeviceFrame}.
   * Used to set its width (which determines its height).
   */
  className?: string;
} & (
  | {
      /**
       * The mode of this {@link DeviceFrame}:
       * - `"interactive"`: the screen is a button that toggles the
       *                    playback of its content (as in an inline player)
       * - `"static"`: the screen is inert (e.g., in a modal dialog
       *               whose own controls handle playback)
       */
      kind: "interactive";

      /**
       * A short description of the content of this {@link DeviceFrame}.
       * Only exposed to ATs, as part of the label of its playback button.
       */
      label: string;

      /**
       * `true` if the playback of the content of this
       * {@link DeviceFrame} is paused, `false` otherwise.
       */
      paused: boolean;

      /**
       * `true` if this {@link DeviceFrame} should be accompanied by a
       * {@link ProgressTrack} that depicts its `--playback-progress`,
       * `false` otherwise (and by default).
       */
      tracked?: boolean;

      /**
       * The callback to be invoked whenever the user clicks (or taps) on
       * the screen of this {@link DeviceFrame} or on its bezel (if any).
       */
      onTogglePlayback: () => void;

      /**
       * The content of the screen of this {@link DeviceFrame} (e.g., a video),
       * which should fill it. The screen is the containing block for any
       * absolutely positioned content. Must be phrasing content without any
       * interactive elements, since the screen is part of a `<button>`.
       */
      children: ReactNode;
    }
  | {
      // Apart from `children`, props inherit doc comments from the other `kind`
      kind: "static";
      label?: never;
      paused?: never;
      tracked?: never;
      onTogglePlayback?: never;

      /**
       * The content of the screen of this {@link DeviceFrame} (e.g., a video),
       * which should fill it. The screen is the containing block for any
       * absolutely positioned content. Omit to leave the screen empty.
       */
      children?: ReactNode;
    }
);

/**
 * Renders the specified `children` in the screen of the frame of
 * the specified {@link Device}: a `mockup-window` for a window, a
 * `mockup-phone` (without a camera, which recordings already depict)
 * for a phone, and a black box with rounded corners and a 32px
 * bezel for a watch. The screen is drawn at the specified `aspectRatio`.
 *
 * If this frame is `"interactive"`, its screen and bezel (if any) form a
 * button that, when clicked (or tapped), invokes the specified
 * `onTogglePlayback` callback, and a `"playback"` {@link FloatingButton}
 * sits in the bottom-right corner of said button. If this frame is `"static"`,
 * its screen is inert. Either way, the specified `overlay` (if any) sits
 * above the screen.
 *
 * The {@link ProgressTrack} of a `tracked` frame, followed by the specified
 * `footer` (if any), spans the bottom of a window or sits beneath the frame
 * of any other {@link Device}.
 */
const DeviceFrame = ({
  kind,
  device,
  aspectRatio,
  label,
  paused,
  tracked = false,
  overlay,
  footer,
  ref,
  className,
  onTogglePlayback,
  children,
}: DeviceFrameProps) => {
  const isWindow = device === "window";
  const { root, frame, bezel, screen } = FRAME_CLASS_NAMES[device];
  const belowScreen = (
    <>
      {tracked && (
        <ProgressTrack
          active
          className={isWindow ? "rounded-none" : undefined}
        />
      )}
      {footer}
    </>
  );

  return (
    <div ref={ref} className={twMerge("flex flex-col gap-6", root, className)}>
      <div className={frame}>
        {/* `w-full` b/c a `mockup-phone` is a grid that centers its items */}
        <div className="group/player relative w-full">
          {kind === "interactive" ? (
            <button
              type="button"
              aria-label={`${paused ? "Play" : "Pause"} video: ${label}`}
              className={twMerge("block w-full cursor-pointer", bezel)}
              onClick={onTogglePlayback}
            >
              <span
                className={twMerge("relative block", screen)}
                style={{ aspectRatio }}
              >
                {children}
              </span>
              <FloatingButton kind="playback" paused={paused} />
            </button>
          ) : (
            <div className={bezel}>
              <div
                className={twMerge("relative", screen)}
                style={{ aspectRatio }}
              >
                {children}
              </div>
            </div>
          )}
          {overlay}
        </div>
        {isWindow && belowScreen}
      </div>
      {!isWindow && belowScreen}
    </div>
  );
};

export default DeviceFrame;
