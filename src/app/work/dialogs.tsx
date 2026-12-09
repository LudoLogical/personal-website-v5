import { X } from "lucide-react";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export type LightboxProps = {
  /**
   * A short description of the content of this {@link Lightbox}
   * (e.g., "Expanded image"). Only exposed to ATs.
   */
  label: string;

  /**
   * The aspect ratio (width divided by height) of
   * the area in which the `children` are shown.
   */
  aspectRatio: number;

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
 * beneath it. They sit beneath an empty title bar in a card that is as large
 * as the viewport allows at the specified `aspectRatio`.
 *
 * The dialog opens as soon as this component mounts. It closes (and invokes
 * the specified `onClose` callback) when the user clicks (or taps) on its
 * "Close" button, presses Escape, or clicks (or taps) anywhere outside of
 * its card.
 */
export const Lightbox = ({
  label,
  aspectRatio,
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
      {/* Math: the card adds 3rem (title bar) + 0.125rem (border)
          = 3.125rem to the height of the `children` */}
      <div
        className="relative w-[min(100%-var(--lightbox-margins),(100dvh-var(--lightbox-margins)-var(--lightbox-chrome-height))*var(--lightbox-aspect-ratio))] [--lightbox-chrome-height:3.125rem] [--lightbox-margins:clamp(1rem,5vmin,4rem)] [grid-area:1/1]"
        style={{ "--lightbox-aspect-ratio": aspectRatio } as CSSProperties}
      >
        {/* 8px inside the chrome's 1px border, which centers it in the title
            bar. Precedes the chrome so that it comes first in focus order */}
        <button
          type="button"
          aria-label="Close"
          className="btn absolute top-2.25 right-2.25 btn-circle btn-ghost btn-sm hover:border-transparent hover:bg-base-content/20"
          onClick={close}
        >
          <X aria-hidden className="size-4" />
        </button>

        <div className="overflow-hidden rounded-box border border-base-content/10 bg-base-200 shadow-lg">
          <div className="h-12" />
          <div className="relative aspect-(--lightbox-aspect-ratio) bg-base-100">
            {children}
          </div>
        </div>
      </div>

      <div aria-hidden className="modal-backdrop" onClick={close} />
    </dialog>
  );
};
