import Image from "next/image";
import type { ReactNode } from "react";
import Eyebrow from "@/components/text/Eyebrow";
import type { default as Figure } from "./Figure";
import type { Picture } from "./types";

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
const SplitPictureBody = ({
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

export default SplitPictureBody;
