import { BookOpen, MapPin } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import DateRange from "@/components/DateRange";
import type { default as Expandable } from "@/components/Expandable";
import ExternalLink from "@/components/ExternalLink";
import OrgName, { type Organization } from "@/components/OrgName";
import SkillChip from "@/components/SkillChip";
import type { Skill } from "@/components/SkillChipGroup";
import EntryHeader from "./EntryHeader";
import type { default as Timeline } from "./Timeline";
import type { default as TimelineItem } from "./TimelineItem";

/**
 * One or more roles held contiguously
 * at or with a single {@link Organization}.
 */
export type Experience = {
  /**
   * The name of the most recently held role in this {@link Experience}.
   */
  role: string;

  /**
   * The {@link Organization} with which this {@link Experience} is associated.
   */
  organization: Organization;

  /**
   * Important contextual information about this {@link Experience};
   * appears in parentheses after the name of the {@link Organization}.
   */
  context?: ReactNode;

  /**
   * The city and state in which the {@link Organization}
   * associated with this {@link Experience} is/was located.
   */
  location: string;

  /**
   * `true` if this {@link Experience} was remote,
   * `false` otherwise (and by default).
   */
  isRemote?: boolean;

  /**
   * The month, in YYYY-MM format, in which the most
   * recently held role in this {@link Experience} began.
   */
  start: string;

  /**
   * The month, in YYYY-MM format, in which the most recently held role
   * in this {@link Experience} ended. Omitted if said role is ongoing.
   */
  end?: string;

  /**
   * The role(s) held prior to the most recently held role in this
   * {@link Experience} (if any), in order from most to least recent.
   */
  formerRoles?: {
    /**
     * The name of this formerly held role.
     */
    role: string;

    /**
     * The month, in YYYY-MM format,
     * in which this formerly held role began.
     */
    start: string;

    /**
     * The month, in YYYY-MM format,
     * in which this formerly held role ended.
     */
    end: string;
  }[];

  /**
   * One or more bullet points that outline
   * the work performed in this {@link Experience}.
   */
  description: ReactNode[];

  /**
   * Links to publicly accessible work products (e.g., a live app or
   * its source code) and case studies (located in /work and linked by
   * their relative paths) associated with this {@link Experience},
   * in the order in which they are to be displayed.
   */
  links?: { label: string; href: string }[];

  /**
   * The {@link Skill}s that are most relevant to the role,
   * in the order in which they are to be displayed.
   */
  skills?: Skill[];

  /**
   * `true` if this {@link Experience} should be visible even while
   * the {@link Expandable} containing its {@link Timeline} is
   * collapsed, `false` otherwise (and by default).
   */
  featured?: boolean;
};

export type ExperienceEntryProps = {
  /**
   * The {@link Experience} to be rendered in this {@link ExperienceEntry}.
   */
  entry: Experience;
};

/**
 * Renders the specified {@link Experience}
 * as the body of a {@link TimelineItem}.
 */
const ExperienceEntry = ({
  entry: {
    role,
    organization,
    context,
    location,
    isRemote,
    start,
    end,
    formerRoles,
    description,
    links,
    skills,
  },
}: ExperienceEntryProps) => (
  <article className="flex flex-col gap-4">
    <header>
      <EntryHeader
        title={
          <>
            {role} <span className="font-normal text-base-content/50">@</span>{" "}
            <OrgName organization={organization} />
            {context && <span className="font-normal"> ({context})</span>}
          </>
        }
        start={start}
        end={end}
      />
      <p className="mt-1 flex items-center gap-1.5 text-sm text-base-content/60">
        <MapPin aria-hidden className="size-3.5 shrink-0" />
        {isRemote ? `Remote (${location})` : location}
      </p>

      {formerRoles && (
        <ul className="mt-3 flex flex-col gap-1 border-s-2 border-base-content/10 ps-3 text-sm">
          {formerRoles.map((formerRole) => (
            <li
              key={formerRole.start}
              className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <span>
                <em className="text-base-content/60">formerly</em>{" "}
                <span className="font-semibold">{formerRole.role}</span>
              </span>
              <DateRange start={formerRole.start} end={formerRole.end} muted />
            </li>
          ))}
        </ul>
      )}
    </header>

    <ul className="flex list-disc flex-col gap-1.5 ps-5 text-base-content/85 marker:text-base-content/30">
      {description.map((highlight, i) => (
        <li key={i}>{highlight}</li>
      ))}
    </ul>

    {links && links.length > 0 && (
      <ul
        aria-label="Case studies and work products"
        className="flex flex-wrap gap-2"
      >
        {links.map(({ label, href }) => (
          <li key={href}>
            {href.startsWith("/") ? (
              <Link href={href} className="btn gap-1.5 btn-soft text-sm btn-sm">
                <BookOpen aria-hidden className="size-4" />
                {label}
              </Link>
            ) : (
              <ExternalLink kind="button" href={href}>
                {label}
              </ExternalLink>
            )}
          </li>
        ))}
      </ul>
    )}

    {skills && (
      <ul aria-label="Relevant skills" className="flex flex-wrap gap-1.5">
        {skills.map((skill) => (
          <li key={skill.name}>
            <SkillChip skill={skill} />
          </li>
        ))}
      </ul>
    )}
  </article>
);

export default ExperienceEntry;
