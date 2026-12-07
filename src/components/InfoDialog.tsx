"use client";

import { Info, X } from "lucide-react";
import { useRef, type ReactNode } from "react";

export type InfoDialogProps = {
  /**
   * The text of the button that opens this {@link InfoDialog}.
   * Also used as the accessible name of the dialog itself.
   */
  label: string;

  /**
   * The content of the dialog, including its heading (if any).
   */
  children: ReactNode;
};

/**
 * Renders the specified `label` as a text-styled button that is underlined on
 * hover and annotated with an `Info` icon, which never wraps separately from
 * the last word of the `label`.
 *
 * Clicking (or tapping) on the button opens a modal dialog containing the
 * specified `children`. The dialog closes when the user clicks (or taps) on
 * its "X" button, presses Escape, or clicks (or taps) anywhere outside of it.
 */
const InfoDialog = ({ label, children }: InfoDialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const lastWordStart = label.lastIndexOf(" ") + 1;
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className="inline link text-start whitespace-nowrap link-hover"
        onClick={() => dialogRef.current?.showModal()}
      >
        <span className="whitespace-normal">
          {label.slice(0, lastWordStart)}
        </span>
        {label.slice(lastWordStart)}
        <Info
          aria-hidden
          className="ms-[0.2em] inline size-[0.85em] shrink-0 align-baseline"
        />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={label}
        className="modal motion-reduce:transition-none"
      >
        <div className="modal-box flex flex-col gap-3 motion-reduce:transition-none">
          {/* Positioned such that it lines up with
              the first line of the content */}
          <button
            type="button"
            aria-label="Close"
            className="btn absolute top-4 right-4 btn-circle btn-ghost btn-sm"
            onClick={close}
          >
            <X aria-hidden className="size-4" />
          </button>
          {children}
        </div>

        <div aria-hidden className="modal-backdrop" onClick={close} />
      </dialog>
    </>
  );
};

export default InfoDialog;
