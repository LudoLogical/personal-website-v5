import type { LucideIcon } from "lucide-react";
import { useId, type ReactNode } from "react";
import Eyebrow from "@/components/text/Eyebrow";
import DialogShell from "./DialogShell";

export type InfoDialogProps = {
  /**
   * The text of the button that opens this {@link InfoDialog}.
   */
  label: string;

  /**
   * The heading of the dialog (e.g., "Disclaimer").
   * Also used as the accessible name of the dialog itself.
   */
  heading: string;

  /**
   * The icon to be displayed before the `heading`.
   * Omitted if no icon should be displayed.
   */
  icon?: LucideIcon;

  /**
   * The content of the dialog beneath its `heading`.
   */
  children: ReactNode;
};

/**
 * Renders the specified `label` as a text-styled button that is underlined on
 * hover and annotated with an `Info` icon, which never wraps separately from
 * the last word of the `label`.
 *
 * Clicking (or tapping) on the button opens a modal dialog containing the
 * specified `heading` (preceded by the specified `icon`, if any) as an `<h2>`
 * {@link Eyebrow}, followed by the specified `children`. The dialog closes
 * when the user clicks (or taps) on its "X" button, presses Escape, or clicks
 * (or taps) anywhere outside of it.
 */
const InfoDialog = ({ label, heading, icon, children }: InfoDialogProps) => {
  const headingID = useId();

  return (
    <DialogShell label={label} headingID={headingID}>
      {/* Rendered here, not in the client-only `DialogShell`, b/c React
          can't pass `icon` (a function) from a server to a client component */}
      <Eyebrow id={headingID} icon={icon} as="h2">
        {heading}
      </Eyebrow>
      {children}
    </DialogShell>
  );
};

export default InfoDialog;
