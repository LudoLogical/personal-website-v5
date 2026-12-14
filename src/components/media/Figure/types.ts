import type { ReactNode } from "react";
import type {
  default as DeviceFrame,
  Device,
} from "@/components/media/DeviceFrame";

/**
 * An image and its associated sizing and caption information.
 */
export type Picture = {
  /**
   * The path (in `public/`) to this {@link Picture}.
   */
  src: string;

  /**
   * The alt text for this {@link Picture}.
   */
  alt: string;

  /**
   * The intrinsic width, in pixels, of this {@link Picture}.
   */
  width: number;

  /**
   * The intrinsic height, in pixels, of this {@link Picture}.
   */
  height: number;

  /**
   * The {@link Device} from whose screen this {@link Picture} was cropped, if
   * any, in which case it's drawn at the scale at which it would appear on
   * the screen of said {@link Device}'s {@link DeviceFrame}. Omitted if this
   * {@link Picture} isn't part of a screen.
   */
  device?: Extract<Device, "phone">;

  /**
   * The caption to be displayed beneath this {@link Picture} wherever
   * it appears as a figure. Omitted if no explanation is necessary.
   */
  caption?: ReactNode;

  /**
   * The {@link Picture} to be shown in place of this one wherever it is
   * expanded (e.g., a more detailed version of a diagram). Omitted if
   * this {@link Picture} itself should be shown. Only its image is shown,
   * so its own `caption`, `expanded`, and `compact` are ignored.
   */
  expanded?: Picture;

  /**
   * The {@link Picture} to be shown in place of this one wherever its
   * container is narrower than this one's intrinsic `width` (e.g., a
   * vertical version of a horizontal diagram). Omitted if this
   * {@link Picture} suits containers of every width. Only its image
   * is shown, so its own `caption`, `expanded`, and `compact` are ignored.
   */
  compact?: Picture;
};

/**
 * A screen recording of a product. Generic in its `device` so that a
 * collection of {@link Video}s can require them all to have been
 * recorded on the same {@link Device}.
 */
export type Video<D extends Device = Device> = {
  /**
   * The path (in `public/`) to the video file for this {@link Video}.
   */
  src: string;

  /**
   * A short description of this {@link Video}, which serves
   * as its accessible name wherever it appears.
   */
  alt: string;

  /**
   * The width, in pixels, at which this {@link Video} displays, i.e., after
   * any non-square pixels are applied (e.g., 1920 for a recording encoded at
   * 1920×1080 with 9:10 pixels, which displays at 1920×1200).
   */
  width: number;

  /**
   * The height, in pixels, at which this {@link Video} displays,
   * i.e., after any non-square pixels are applied (see `width`).
   */
  height: number;

  /**
   * The {@link Device} on which this {@link Video} was recorded,
   * and thus the {@link DeviceFrame} in which it is presented.
   */
  device: D;

  /**
   * A summary of what this {@link Video} shows, to be displayed as its
   * caption wherever it appears (unless suppressed there). Omitted if
   * no explanation is necessary.
   */
  caption?: ReactNode;
};
