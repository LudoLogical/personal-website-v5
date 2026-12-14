import { Maximize2, Pause, Play } from "lucide-react";
import { twMerge } from "@/lib/twMerge";

/**
 * The classes that place each kind of {@link FloatingButton}
 * in its corner of a media player (or picture).
 */
const KIND_CLASS_NAMES: Record<FloatingButtonProps["kind"], string> = {
  playback: "right-3 bottom-3",
  expand: "top-3 right-3 cursor-pointer",
};

export type FloatingButtonProps =
  | {
      /**
       * The role of this {@link FloatingButton}:
       * - `"playback"`: sits in the bottom-right corner and shows a
       *                 "play" icon while `paused` and a "pause" icon
       *                 otherwise; hidden from ATs, since it sits inside
       *                 its player's own play/pause button
       * - `"expand"`: sits in the top-right corner, shows a
       *               "maximize" icon, and invokes `onClick`
       */
      kind: "playback";

      /**
       * `true` if the media player that contains this
       * {@link FloatingButton} is paused, `false` otherwise.
       */
      paused: boolean;

      label?: never; // inherits doc comment from other branch
      visible?: never; // inherits doc comment from other branch
      onClick?: never; // inherits doc comment from other branch
    }
  | {
      kind: "expand"; // inherits doc comment from other branch
      paused?: never; // inherits doc comment from other branch

      /**
       * A short description of what this {@link FloatingButton}
       * does. Only exposed to ATs.
       */
      label: string;

      /**
       * `true` if this {@link FloatingButton} should always be visible,
       * `false` if it should be hidden unless its parent `group/player`
       * is hovered or has focus (e.g., while a video is playing).
       */
      visible: boolean;

      /**
       * The callback to be invoked whenever the user
       * clicks (or taps) on this {@link FloatingButton}.
       */
      onClick: () => void;
    };

/**
 * Renders a round button in the corner of a media player (or picture) that
 * its `kind` determines. Unless its player is `paused` (for `"playback"`) or
 * it's `visible` (for `"expand"`), the button is hidden unless its parent
 * `group/player` is hovered or has focus.
 *
 * Note: A `"playback"` button is hidden from ATs, so its parent is
 * responsible for supplying an `aria-label` if one is necessary.
 */
const FloatingButton = ({
  kind,
  paused,
  label,
  visible,
  onClick,
}: FloatingButtonProps) => {
  const isHidden = kind === "playback" ? !paused : !visible;
  const className = twMerge(
    "absolute grid size-10 place-items-center rounded-full bg-neutral/85 text-neutral-content shadow-md transition-opacity duration-200 motion-reduce:transition-none",
    KIND_CLASS_NAMES[kind],
    isHidden &&
      "opacity-0 group-hover/player:opacity-100 group-has-focus-visible/player:opacity-100",
  );

  if (kind === "playback") {
    const Icon = paused ? Play : Pause;
    return (
      <span aria-hidden className={className}>
        <Icon className="size-4 fill-current" />
      </span>
    );
  }

  return (
    <button
      type="button"
      aria-label={label}
      className={className}
      onClick={onClick}
    >
      <Maximize2 aria-hidden className="size-4" />
    </button>
  );
};

export default FloatingButton;
