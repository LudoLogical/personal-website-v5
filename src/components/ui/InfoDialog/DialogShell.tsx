"use client";

import { Info, X } from "lucide-react";
import { useRef, type ReactNode } from "react";
import type { default as InfoDialog } from "./InfoDialog";

export type DialogShellProps = {
  /**
   * The text of the button that opens this {@link DialogShell}.
   */
  label: string;

  /**
   * The `id` of the heading among the `children`,
   * which is used as the accessible name of the dialog.
   */
  headingID: string;

  /**
   * The content of the dialog, including its heading.
   */
  children: ReactNode;
};

/**
 * Renders the interactive parts of an {@link InfoDialog}: the specified
 * `label` as a text-styled button that is underlined on hover and annotated
 * with an `Info` icon, which never wraps separately from the last word of
 * the `label`, and a modal dialog containing the specified `children`.
 *
 * Exists so that {@link InfoDialog} can stay a server component. Its `icon`
 * is a component, i.e., a function, which React can't pass from a server
 * component to a client component, so the client-only state lives here,
 * and the heading is rendered on the server and passed in as `children`.
 */
const DialogShell = ({ label, headingID, children }: DialogShellProps) => {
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
        aria-labelledby={headingID}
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

export default DialogShell;
