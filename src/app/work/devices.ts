import type { Device } from "./types";
import type { DeviceFrame } from "./videos";

/**
 * The classes shared by every `mockup-window` in which videos are framed.
 */
export const WINDOW_CLASS_NAMES =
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
