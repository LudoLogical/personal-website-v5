import Image from "next/image";
import type { ReactNode } from "react";
import DateRange from "@/components/text/DateRange";
import ExternalLink from "@/components/text/ExternalLink";
import Eyebrow from "@/components/text/Eyebrow";
import HyphenSafe from "@/components/text/HyphenSafe";
import OrgName, { type Organization } from "@/components/text/OrgName";
import type { default as InfoDialog } from "@/components/ui/InfoDialog";
import Mark from "@/components/ui/Mark";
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
   * Omitted if their role need not be stated.
   */
  role?: string;

  /**
   * The path (in `public/`) to a (square) portrait of this {@link TeamMember}.
   */
  portrait: string;
};

/**
 * An {@link Organization} for which a product presented in a case study
 * was created. Unlike other {@link Organization}s, it must have a `logo`
 * and either an `href` or a `note`.
 */
export type Client = Organization & {
  /**
   * The path (in `public/marks/logos/`) to the logo for this {@link Client}.
   * Expected to be a square image with a filled (i.e., not transparent)
   * background.
   */
  logo: string;
} & ({ href: string } | { note: NonNullable<Organization["note"]> });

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
   * The course for which the project/product presented in this case study
   * was conducted/created (e.g., "Learning Media Design, Carnegie Mellon
   * University"). Omitted if it wasn't part of a course.
   */
  course?: string;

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
 * (or my `role`), its {@link Client}, its `course`, its `platforms`, its
 * `timeline`, and its `outcome` (each when specified). The name of the {@link Client} either
 * links to its `href` or opens an {@link InfoDialog} containing its `note`,
 * and its logo appears beside both its label and its name. On wide viewports,
 * a `team` appears in its own column to the left of the other information
 * (where the {@link Client} logo instead appears below its label, in line
 * with the first portrait in the `team`), and in its absence, all of the
 * information appears in a single row, with any leftover space distributed
 * evenly between items. On medium-width viewports, the information other
 * than a `team` instead fills two content-sized columns row by row, with any
 * leftover space distributed evenly around them. On narrow viewports, all of
 * the information appears in a single column and in the order established
 * above.
 */
const CaseStudySummary = ({
  team,
  role,
  client,
  course,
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
                "flex items-center gap-4 text-balance",
                i === 0 && "font-bold",
              )}
            >
              <div className="avatar">
                <div className="mask size-12 mask-squircle">
                  <Image src={portrait} alt="" width={128} height={128} />
                </div>
              </div>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span>
                  <ExternalLink kind="underline" href={href}>
                    {name}
                  </ExternalLink>
                </span>
                {memberRole && (
                  <span
                    className={twMerge(
                      "text-sm",
                      i > 0 && "text-base-content/70",
                    )}
                  >
                    {memberRole}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </CaseStudySummaryItem>
    ) : (
      <CaseStudySummaryItem label="Role">
        <HyphenSafe>{role}</HyphenSafe>
      </CaseStudySummaryItem>
    )}
    {client && (
      <CaseStudySummaryItem
        label="Client"
        logo={<Mark name={client.name} graphic={client.logo} />}
        // Spacious like the TEAM label so that the logo, laid out on wide
        // viewports, aligns with the first portrait beside it
        spacious={!!team}
        // Margins (not padding) b/c they also move the logo, which is
        // positioned relative to the item's padding box. `ml-15` keeps the
        // logo on screen in the single-column layout and makes the single-row
        // layout's `justify-between` account for it.
        className={team ? "max-md:ml-15" : "max-sm:ml-15 lg:ml-15"}
      >
        <OrgName organization={client} />
      </CaseStudySummaryItem>
    )}
    {course && (
      <CaseStudySummaryItem label="Course">{course}</CaseStudySummaryItem>
    )}
    {platforms && (
      <CaseStudySummaryItem label="Platforms">{platforms}</CaseStudySummaryItem>
    )}
    <CaseStudySummaryItem label="Timeline">
      <DateRange start={start} end={end} className="block" />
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
