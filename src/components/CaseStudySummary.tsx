import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import ClientLogo from "@/components/ClientLogo";
import ExternalLink from "@/components/ExternalLink";
import Eyebrow from "@/components/Eyebrow";
import InfoDialog from "@/components/InfoDialog";
import Paragraph from "@/components/Paragraph";
import { twMerge } from "@/lib/twMerge";

/**
 * A person who worked on a product presented in a case study.
 */
export type TeamMember = {
  /**
   * The full name of this {@link TeamMember}.
   */
  name: string;

  /**
   * A link to the LinkedIn profile of this {@link TeamMember}.
   */
  href: string;

  /**
   * The role that this {@link TeamMember} held on their team.
   */
  role: string;

  /**
   * The path (in `public/`) to a (square) portrait of this {@link TeamMember}.
   */
  portrait: string;
};

/**
 * An organization for which a product presented in a case study was created.
 */
export type Client = {
  /**
   * The name of this {@link Client}.
   */
  name: string;

  /**
   * The path (in `public/`) to the logo for this {@link Client}. Expected
   * to be a square image with a filled (i.e., not transparent) background.
   */
  logo: string;
} & (
  | {
      /**
       * The website for this {@link Client}, to which its name links.
       * Omitted iff the `note` is specified instead.
       */
      href: string;

      note?: never; // inherits doc comment from other branch
    }
  | {
      href?: never; // inherits doc comment from other branch

      /**
       * A note about this {@link Client} (e.g., a disclaimer) to be shown in
       * an {@link InfoDialog} that opens when its name is clicked (or tapped).
       * Omitted iff the `href` is specified instead.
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
    }
);

/**
 * Renders a single, labeled item in a {@link CaseStudySummary}. Any `logo`
 * appears beside both the label and the value, except on wide viewports in a
 * `spacious` item, where it appears below the label, beside only the value.
 * Note that a `spacious` item with a `logo` is spacious only on wide viewports.
 */
const CaseStudySummaryItem = ({
  label,
  logo,
  spacious = false,
  className,
  children,
}: {
  label: string;
  logo?: ReactNode;
  spacious?: boolean;
  className?: string;
  children: ReactNode;
}) => {
  const isLogoInlineWhenWide = !!logo && spacious;

  return (
    <div className={twMerge(logo && "relative", className)}>
      <Eyebrow
        as="dt"
        className={twMerge("mb-1", spacious && (logo ? "md:mb-3" : "mb-3"))}
      >
        {label}
      </Eyebrow>
      <dd
        className={twMerge(
          "max-w-sm text-balance",
          isLogoInlineWhenWide && "md:flex md:items-center",
        )}
      >
        {/* Positioned (rather than laid out) beside both the label and the
            value b/c a `<dl>`'s groups may contain only `<dt>` and `<dd>`
            elements, so it can't sit beside them */}
        {logo && (
          // `-top-0.5` centers a 48px logo on the 44px label and name
          <span
            className={twMerge(
              "absolute -top-0.5 right-full mr-3 w-max",
              isLogoInlineWhenWide && "md:static",
            )}
          >
            {logo}
          </span>
        )}
        {children}
      </dd>
    </div>
  );
};

export type CaseStudySummaryProps = (
  | {
      /**
       * The {@link TeamMember}s who worked on the project/product presented
       * in this case study, in the order in which they are to be listed.
       * Omitted iff the `role` is specified instead.
       *
       * Note: The first {@link TeamMember} should always be me!
       */
      team: TeamMember[];

      role?: never; // inherits doc comment from other branch
    }
  | {
      team?: never; // inherits doc comment from other branch

      /**
       * The role that I held as the sole contributor to the project/product
       * presented in this case study. Omitted iff the `team` is specified
       * instead.
       */
      role: string;
    }
) & {
  /**
   * The {@link Client} for which the project/product presented in
   * this case study was conducted/created. Omitted if there was none.
   */
  client?: Client;

  /**
   * The platforms for which the project/product presented in this case
   * study was designed (e.g., "Mobile and Watch"). Omitted if the platforms
   * need not be specified.
   */
  platforms?: string;

  /**
   * The span of time over which the project/product
   * presented in this case study was conducted/created.
   */
  timeline: {
    /**
     * The month, in YYYY-MM format, in which work on the
     * project/product presented in this case study began.
     */
    start: string;

    /**
     * The month, in YYYY-MM format, in which work on the
     * project/product presented in this case study ended.
     */
    end: string;

    /**
     * The total amount of time (e.g., "5 weeks") spent working on the
     * project/product presented in this case study, to be displayed on its
     * own line below the `start` and `end`. Omitted if it need not be stated.
     */
    duration?: string;
  };

  /**
   * A summary of what the project/product presented in this
   * case study ultimately achieved. Omitted if there is none.
   */
  outcome?: ReactNode;

  /**
   * Classes for the container `<dl>` of this {@link CaseStudySummary}.
   */
  className?: string;
};

/**
 * Renders the following basic information about a case study: its `team`
 * (or my `role`), its {@link Client}, its `platforms`, its `timeline`, and its
 * `outcome` (each when specified). The name of the {@link Client} either
 * links to its `href` or opens an {@link InfoDialog} containing its `note`,
 * and its logo appears beside both its label and its name. On wide viewports,
 * a `team` appears in its own column to the left of the other information
 * (where the {@link Client} logo instead appears below its label, in line
 * with the first portrait in the `team`), and in its absence, all of the information appears in a single row, with any
 * leftover space distributed evenly between items. On medium-width viewports,
 * the information other than a `team` instead fills two content-sized columns
 * row by row, with any leftover space distributed evenly around them. On narrow
 * viewports, all of the information appears in a single column and in the
 * order established above.
 */
const CaseStudySummary = ({
  team,
  role,
  client,
  platforms,
  timeline: { start, end, duration },
  outcome,
  className,
}: CaseStudySummaryProps) => (
  <dl
    className={twMerge(
      "grid gap-x-10 gap-y-8",
      team
        ? "md:grid-cols-2 md:grid-rows-[auto_auto_1fr]"
        : // Content-sized columns (in a single row on wide viewports) so
          // that short values (e.g., a `role`) don't leave wider gaps than
          // long ones do
          "sm:grid-cols-[repeat(2,auto)] sm:justify-evenly lg:mr-6 lg:ml-4 lg:grid-flow-col lg:grid-cols-none lg:justify-between",
      className,
    )}
  >
    {team ? (
      <CaseStudySummaryItem label="Team" spacious className="md:row-span-3">
        <ul className="flex flex-col gap-4">
          {team.map(({ name, href, role: memberRole, portrait }, i) => (
            <li
              key={href}
              className={twMerge(
                "flex items-center gap-4",
                i === 0 && "font-bold",
              )}
            >
              <div className="avatar">
                <div className="mask size-12 mask-squircle">
                  <Image src={portrait} alt="" width={48} height={48} />
                </div>
              </div>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span>
                  <ExternalLink kind="underline" href={href}>
                    {name}
                  </ExternalLink>
                </span>
                <span
                  className={twMerge(
                    "text-sm",
                    i > 0 && "text-base-content/70",
                  )}
                >
                  {memberRole}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </CaseStudySummaryItem>
    ) : (
      <CaseStudySummaryItem label="Role">{role}</CaseStudySummaryItem>
    )}
    {client && (
      <CaseStudySummaryItem
        label="Client"
        logo={<ClientLogo client={client} large />}
        // Spacious like the TEAM label so that the logo, laid out on wide
        // viewports, aligns with the first portrait beside it
        spacious={!!team}
        // Margins (not padding) b/c they also move the logo, which is
        // positioned relative to the item's padding box. `ml-15` keeps the
        // logo on screen in the single-column layout and makes the single-row
        // layout's `justify-between` account for it.
        className={team ? "max-md:ml-15" : "max-sm:ml-15 lg:ml-15"}
      >
        {client.note ? (
          <InfoDialog label={client.name}>
            <Eyebrow icon={client.note.icon}>{client.note.heading}</Eyebrow>
            <Paragraph>{client.note.body}</Paragraph>
          </InfoDialog>
        ) : (
          <ExternalLink kind="underline" href={client.href}>
            {client.name}
          </ExternalLink>
        )}
      </CaseStudySummaryItem>
    )}
    {platforms && (
      <CaseStudySummaryItem label="Platforms">{platforms}</CaseStudySummaryItem>
    )}
    <CaseStudySummaryItem label="Timeline">
      <span className="block whitespace-nowrap tabular-nums">
        <time dateTime={start}>{start}</time> to{" "}
        <time dateTime={end}>{end}</time>
      </span>
      {duration && (
        <span className="block text-base-content/60">{duration}</span>
      )}
    </CaseStudySummaryItem>
    {outcome && (
      <CaseStudySummaryItem label="Outcome">{outcome}</CaseStudySummaryItem>
    )}
  </dl>
);

export default CaseStudySummary;
