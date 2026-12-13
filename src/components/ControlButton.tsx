import type { ReactNode } from "react";

export type ControlButtonProps = {
  /**
   * A short description of what this {@link ControlButton} does.
   * Only exposed to ATs.
   */
  label: string;

  /**
   * The callback to be invoked whenever the user
   * clicks (or taps) on this {@link ControlButton}.
   */
  onClick: () => void;

  /**
   * The icon in this {@link ControlButton}. Should be hidden from ATs.
   */
  children: ReactNode;
};

/**
 * Renders a small, round button containing the specified icon. Used to
 * affect media player behavior, but should never be overlaid on one.
 */
const ControlButton = ({ label, onClick, children }: ControlButtonProps) => (
  <button
    type="button"
    aria-label={label}
    className="btn btn-circle bg-base-content/10 btn-ghost btn-sm hover:border-transparent hover:bg-base-content/20"
    onClick={onClick}
  >
    {children}
  </button>
);

export default ControlButton;
