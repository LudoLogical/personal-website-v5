"use client";

import Image from "next/image";
import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { twMerge } from "@/lib/twMerge";
import { Eyebrow } from "./atoms";
import { FloatingExpandButton } from "./controls";
import {
  PHONE_SCREEN_WIDTH,
  PORTRAIT_FRAME_WIDTH_CLASS_NAMES,
  type DeviceFrame,
} from "./devices";
import { Lightbox } from "./dialogs";
import type { Figure } from "./figures";
import type { Picture } from "./types";

/**
 * Renders the specified `picture` with rounded corners, centered and no wider
 * than its intrinsic `width`, or at the scale of a phone {@link DeviceFrame}
 * in the same column if its `device` is `"phone"`. The specified `children`
 * (e.g., a {@link FloatingExpandButton}) are positioned relative to it.
 */
const ScaledImage = ({
  picture: { src, alt, width, height, device },
  sizes,
  compact = false,
  children,
}: {
  picture: Picture;
  sizes: string;
  compact?: boolean;
  children?: ReactNode;
}) => {
  const image = (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      className="h-auto w-full rounded-box"
    />
  );

  return device ? (
    // As wide as a phone `DeviceFrame` in the same column, so
    // `100%` below is the width of said frame, bezel included
    <div
      data-image
      data-compact={compact || undefined}
      className={twMerge(
        "mx-auto w-full",
        PORTRAIT_FRAME_WIDTH_CLASS_NAMES.phone,
      )}
    >
      <div
        // 22px is the `mockup-phone`'s border plus padding on both sides
        className="relative mx-auto w-[calc((100%-22px)*var(--phone-screen-fraction))]"
        style={
          {
            "--phone-screen-fraction": width / PHONE_SCREEN_WIDTH,
          } as CSSProperties
        }
      >
        {image}
        {children}
      </div>
    </div>
  ) : (
    <div
      data-image
      data-compact={compact || undefined}
      className="relative mx-auto w-full"
      style={{ maxWidth: width }}
    >
      {image}
      {children}
    </div>
  );
};

export type PictureBodyProps = {
  /**
   * The {@link Picture} to be rendered in this {@link PictureBody}.
   */
  picture: Picture;

  /**
   * `true` if this {@link PictureBody} should feature a button that opens a
   * {@link Lightbox} version of its {@link Picture}, `false` otherwise (and
   * by default).
   */
  expandable?: boolean;

  /**
   * The `sizes` attribute of the `<img>` (or each `<img>`) in this
   * {@link PictureBody}, which its {@link Figure} supplies.
   */
  sizes: string;
};

/**
 * Renders the specified {@link Picture} with rounded corners, centered and
 * no wider than its intrinsic `width`. If its `device` is `"phone"`, it's
 * drawn at the scale of a phone {@link DeviceFrame} in the same column
 * instead, so that it keeps its proportions relative to the screen
 * recordings that it accompanies. If it has a `compact` counterpart, said
 * counterpart is shown in its place whenever this component is narrower
 * than its `width`.
 *
 * If this component is `expandable`, a {@link FloatingExpandButton} in the
 * top-right corner of the {@link Picture} opens a {@link Lightbox} version
 * of it (or of its `expanded` counterpart, if any) when clicked (or tapped).
 */
export const PictureBody = ({
  picture,
  expandable = false,
  sizes,
}: PictureBodyProps) => {
  const id = useId();
  const [expanded, setExpanded] = useState(false);

  const { compact } = picture;
  const expandButton = expandable && (
    <FloatingExpandButton
      label="Expand image"
      visible
      onClick={() => setExpanded(true)}
    />
  );
  const shownPicture = picture.expanded ?? picture;

  return (
    <div
      data-picture-id={compact ? id : undefined}
      className={compact ? "@container" : undefined}
    >
      {/* A container query can't read a variable, so the threshold
          is written into a stylesheet scoped to this component */}
      {compact && (
        <style>
          {`@container (width < ${picture.width}px) { [data-picture-id="${id}"] > [data-image]:not([data-compact]) { display: none; } }
@container (width >= ${picture.width}px) { [data-picture-id="${id}"] > [data-compact] { display: none; } }`}
        </style>
      )}

      <ScaledImage picture={picture} sizes={sizes}>
        {expandButton}
      </ScaledImage>
      {compact && (
        <ScaledImage picture={compact} sizes={sizes} compact>
          {expandButton}
        </ScaledImage>
      )}

      {expanded && (
        <Lightbox
          label="Expanded image"
          aspectRatio={shownPicture.width / shownPicture.height}
          onClose={() => setExpanded(false)}
        >
          <Image
            src={shownPicture.src}
            alt={shownPicture.alt}
            fill
            sizes="100vw"
            className="object-contain"
          />
        </Lightbox>
      )}
    </div>
  );
};

export type SplitPictureBodyProps = {
  /**
   * The {@link Picture} whose left half is rendered in this
   * {@link SplitPictureBody}. Its intrinsic dimensions must match those
   * of its partner, and it must have a `caption` iff its partner does.
   */
  left: Picture;

  /**
   * The {@link Picture} whose right half is rendered in this
   * {@link SplitPictureBody}. Its intrinsic dimensions must match those
   * of its partner, and it must have a `caption` iff its partner does.
   */
  right: Picture;

  /**
   * `true` if the `caption`s of the {@link Picture}s should be
   * omitted, `false` otherwise (and by default).
   */
  noCaption?: boolean;

  /**
   * The `sizes` attribute of each `<img>` in this
   * {@link SplitPictureBody}, which its {@link Figure} supplies.
   */
  sizes: string;
} & (
  | { left: { caption: ReactNode }; right: { caption: ReactNode } }
  | { left: { caption?: never }; right: { caption?: never } }
);

/**
 * Renders the left half of the specified `left` {@link Picture} and the right
 * half of the specified `right` {@link Picture} as a single image with rounded
 * corners and no visible boundary between the halves. Unless `noCaption` is
 * set, the `caption`s of the {@link Picture}s (if any) are rendered as
 * eyebrows centered under the halves to which they correspond.
 *
 * Exposed to ATs as two images, each with its own
 * `alt` text, followed by their captions as paragraphs.
 */
export const SplitPictureBody = ({
  left,
  right,
  noCaption = false,
  sizes,
}: SplitPictureBodyProps) => (
  <div className="flex flex-col gap-6">
    {/* Both pictures share the one and only grid cell,
        so they overlap exactly */}
    <div className="grid overflow-hidden rounded-box *:col-start-1 *:row-start-1">
      <Image
        src={left.src}
        alt={left.alt}
        width={left.width}
        height={left.height}
        sizes={sizes}
        className="h-auto w-full"
      />
      <Image
        src={right.src}
        alt={right.alt}
        width={right.width}
        height={right.height}
        sizes={sizes}
        className="h-auto w-full [clip-path:inset(0_0_0_50%)]"
      />
    </div>
    {!noCaption && left.caption && (
      <div className="grid grid-cols-2 *:px-2">
        <Eyebrow className="text-center text-box-trim">{left.caption}</Eyebrow>
        <Eyebrow className="text-center text-box-trim">{right.caption}</Eyebrow>
      </div>
    )}
  </div>
);
