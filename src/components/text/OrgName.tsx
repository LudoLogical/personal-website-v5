import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import ExternalLink from "@/components/text/ExternalLink";
import Eyebrow from "@/components/text/Eyebrow";
import Paragraph from "@/components/text/Paragraph";
import InfoDialog from "@/components/ui/InfoDialog";
import type { default as Mark } from "@/components/ui/Mark";

/**
 * A company, non-profit, institution, or other group
 * (e.g., an employer, a school, or a client).
 */
export type Organization =
  | {
      /**
       * The name of this {@link Organization}.
       */
      name: string;

      /**
       * The website for this {@link Organization}, to which its name links.
       * Omitted if it has no website or if the `note` is specified instead.
       */
      href?: string;

      /**
       * The path (in `public/marks/logos/`) to the logo for this
       * {@link Organization}. Expected to be a square image with a filled
       * (i.e., not transparent) background. If omitted, the initials of this
       * {@link Organization}'s name are used as a placeholder instead (see
       * {@link Mark}).
       */
      logo?: string;

      note?: never; // inherits doc comment from other branch
    }
  | {
      name: string; // inherits doc comment from other branch
      href?: never; // inherits doc comment from other branch
      logo?: string; // inherits doc comment from other branch

      /**
       * A note about this {@link Organization} (e.g., a disclaimer) to be
       * shown in an {@link InfoDialog} that opens when its name is clicked
       * (or tapped). Omitted unless the `href` is omitted.
       */
      note: {
        /**
         * The label that introduces this note (e.g., "Disclaimer").
         */
        heading: string;

        /**
         * The icon to be displayed before the `heading`.
         * Omitted if no icon should be displayed.
         */
        icon?: LucideIcon;

        /**
         * The body of this note, which must be phrasing content.
         */
        body: ReactNode;
      };
    };

export type OrgNameProps = {
  /**
   * The {@link Organization} whose name is
   * to be rendered in this {@link OrgName}.
   */
  organization: Organization;
};

/**
 * Renders the name of the specified {@link Organization}: as the label of an
 * {@link InfoDialog} containing its `note`, if it has one, or else linked to
 * its website, if it has one.
 */
const OrgName = ({ organization: { name, href, note } }: OrgNameProps) =>
  note ? (
    <InfoDialog label={name}>
      <Eyebrow icon={note.icon}>{note.heading}</Eyebrow>
      <Paragraph>{note.body}</Paragraph>
    </InfoDialog>
  ) : href ? (
    <ExternalLink kind="underline" href={href}>
      {name}
    </ExternalLink>
  ) : (
    name
  );

export default OrgName;
