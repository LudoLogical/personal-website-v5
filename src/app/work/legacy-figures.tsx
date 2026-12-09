"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { twMerge } from "@/lib/twMerge";
import { Caption } from "./atoms";
import { FloatingExpandButton } from "./controls";
import type { Picture } from "./types";

export type ExpandedFigureProps = {
  /**
   * The {@link Picture} to be rendered in this {@link ExpandedFigure}.
   */
  picture: Omit<Picture, "caption" | "expanded">;

  /**
   * A short description of this {@link ExpandedFigure}
   * (e.g., "Expanded image"). Only exposed to ATs.
   */
  label: string;

  /**
   * `true` if the {@link Picture} should be inset from the edges of this
   * {@link ExpandedFigure} (e.g., to give a diagram some breathing room),
   * `false` otherwise (and by default).
   */
  padded?: boolean;

  /**
   * The callback to be invoked when this {@link ExpandedFigure} is closed.
   */
  onClose: () => void;
};

/**
 * Renders the specified {@link Picture} in a modal dialog that darkens
 * everything beneath it. The {@link Picture} sits beneath a title bar in a
 * card that is as large as the viewport allows without cropping or distorting
 * the {@link Picture}.
 *
 * The dialog closes (and invokes the specified `onClose` callback) when
 * the user clicks (or taps) on its "X" button, presses Escape, or clicks
 * (or taps) anywhere outside of its card.
 */
export const ExpandedFigure = ({
  picture: { src, alt, width, height },
  label,
  padded = false,
  onClose,
}: ExpandedFigureProps) => {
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
      {/* The card is as wide as the `--expanded-figure-margins` (which are
          sized based on the viewport's smaller dimension) allow, capped to
          prevent the sum of its height and those margins from exceeding
          the height of the viewport */}
      {/* Math: the rest of the card adds 3rem (title bar) + 0.125rem
          (border) = 3.125rem to the height of the picture */}
      <div
        className="w-[min(100%-var(--expanded-figure-margins),(100dvh-var(--expanded-figure-margins)-3.125rem)*var(--expanded-figure-aspect-ratio))] overflow-hidden rounded-box border border-base-content/10 bg-base-200 shadow-lg [--expanded-figure-margins:clamp(1rem,5vmin,4rem)] [grid-area:1/1]"
        style={
          { "--expanded-figure-aspect-ratio": width / height } as CSSProperties
        }
      >
        <div className="flex h-12 items-center justify-end px-2">
          <button
            type="button"
            aria-label="Close"
            className="btn btn-circle btn-ghost btn-sm hover:border-transparent hover:bg-base-content/20"
            onClick={close}
          >
            <X aria-hidden className="size-4" />
          </button>
        </div>

        <div className="relative aspect-(--expanded-figure-aspect-ratio) bg-base-100">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="100vw"
            className={twMerge("object-contain", padded && "p-3 sm:p-5")}
          />
        </div>
      </div>

      <div aria-hidden className="modal-backdrop" onClick={close} />
    </dialog>
  );
};

export type LegacyFigureProps = {
  /**
   * The {@link Picture} to be rendered in this {@link LegacyFigure}.
   */
  picture: Picture;

  /**
   * `true` if this {@link LegacyFigure} should feature a button that
   * opens an {@link ExpandedFigure} version of its {@link Picture},
   * `false` otherwise (and by default).
   */
  expandable?: boolean;

  /**
   * The `sizes` attribute of the `<img>` in this {@link LegacyFigure}.
   * Defaults to a value that assumes a {@link LegacyFigure}
   * as wide as the page's content.
   */
  sizes?: string;

  /**
   * Classes for the container `<figure>` of this {@link LegacyFigure}.
   */
  className?: string;

  /**
   * Classes for the `<img>` in this {@link LegacyFigure}. Applied
   * after (and thus take precedence over) internal defaults.
   */
  imageClassName?: string;
};

/**
 * Renders the specified {@link Picture} with
 * rounded corners and above its `caption` (if any).
 *
 * If this component is `expandable`, a {@link FloatingExpandButton} in the
 * top-right corner of the {@link Picture} opens an {@link ExpandedFigure}
 * version of it (or of its `expanded` counterpart, if any) when clicked
 * (or tapped).
 */
export const LegacyFigure = ({
  picture: { src, alt, width, height, caption, expanded: expandedPicture },
  expandable = false,
  sizes = "(min-width: 1024px) 728px, 100vw",
  className,
  imageClassName,
}: LegacyFigureProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <figure className={twMerge("relative flex flex-col gap-4", className)}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        className={twMerge("h-auto w-full rounded-box", imageClassName)}
      />

      {/* Positioned relative to the `<figure>`, whose top-right corner
          is the image's, since the image spans its width at the top */}
      {expandable && (
        <FloatingExpandButton
          label="Expand image"
          visible
          onClick={() => setExpanded(true)}
        />
      )}

      {/* Precedes the `Caption` b/c a `<figcaption>`
          must be the first or last child of its `<figure>` */}
      {expanded && (
        <ExpandedFigure
          picture={expandedPicture ?? { src, alt, width, height }}
          label="Expanded image"
          onClose={() => setExpanded(false)}
        />
      )}

      {caption && <Caption>{caption}</Caption>}
    </figure>
  );
};
