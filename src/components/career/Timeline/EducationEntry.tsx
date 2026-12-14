import type { ReactNode } from "react";
import ExternalLink from "@/components/text/ExternalLink";
import OrgName, { type Organization } from "@/components/text/OrgName";
import EntryHeader from "./EntryHeader";
import type { default as TimelineItem } from "./TimelineItem";

/**
 * A degree earned (or currently being earned) at an academic institution.
 */
export type Education = {
  /**
   * The name of the degree that is the subject of this {@link Education}.
   */
  degree: string;

  /**
   * The webpage of the degree program that
   * is the subject of this {@link Education}.
   */
  href?: string;

  /**
   * The {@link Organization} at which this
   * {@link Education} was (or is being) pursued.
   */
  institution: Organization;

  /**
   * The month, in YYYY-MM format, in which
   * this {@link Education} was initiated.
   */
  start: string;

  /**
   * The month, in YYYY-MM format, in which this {@link Education}
   * was completed. Omitted if this {@link Education} is still in progress.
   */
  end?: string;

  /**
   * Additional information about this {@link Education}.
   */
  description?: ReactNode;
};

export type EducationEntryProps = {
  /**
   * The {@link Education} to be rendered in this {@link EducationEntry}.
   */
  entry: Education;
};

/**
 * Renders the specified {@link Education}
 * as the body of a {@link TimelineItem}.
 */
const EducationEntry = ({
  entry: { degree, href, institution, start, end, description },
}: EducationEntryProps) => (
  <article>
    <EntryHeader
      title={
        href ? (
          <ExternalLink kind="underline" href={href}>
            {degree}
          </ExternalLink>
        ) : (
          degree
        )
      }
      start={start}
      end={end}
    />
    <p className="mt-1 text-base-content/70">
      <OrgName organization={institution} />
    </p>
    {description && <p className="mt-3 text-base-content/85">{description}</p>}
  </article>
);

export default EducationEntry;
