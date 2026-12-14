import { X } from "lucide-react";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import DeviceFrame, { type Device } from "@/components/media/DeviceFrame";
import type { Video } from "@/components/media/Figure";
import type { default as ScrubbingPlayer } from "@/components/media/ScrubbingPlayer";
import { twMerge } from "@/lib/twMerge";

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
 */
const Lightbox = ({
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

export default Lightbox;
