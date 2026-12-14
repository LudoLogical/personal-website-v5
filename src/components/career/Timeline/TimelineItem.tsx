import type { ReactNode } from "react";
import type { Organization } from "@/components/text/OrgName";
import type { default as Expandable } from "@/components/ui/Expandable";
import Mark from "@/components/ui/Mark";
import type { default as EducationEntry } from "./EducationEntry";
import type { default as ExperienceEntry } from "./ExperienceEntry";
import type { default as Timeline } from "./Timeline";

export type TimelineItemProps = {
  /**
   * The {@link Organization} whose logo marks this {@link TimelineItem}.
   */
  organization: Organization;

  /**
   * `true` if this {@link TimelineItem} should only appear when the
   * {@link Expandable} containing it is expanded (i.e., if it should bear
   * the `data-extra` attribute), `false` otherwise (and by default).
   */
  extra?: boolean;

  /**
   * `true` if this is the last {@link TimelineItem} in its parent
   * {@link Timeline} that is not extra (i.e., visible while the
   * {@link Expandable} containing it is collapsed),
   * `false` otherwise (and by default).
   */
  lastFeatured?: boolean;

  /**
   * `true` if this is the last {@link TimelineItem} in its parent
   * {@link Timeline}, `false` otherwise (and by default).
   */
  last?: boolean;

  /**
   * The content of this {@link TimelineItem} (currently either
   * an {@link ExperienceEntry} or an {@link EducationEntry}).
   */
  children: ReactNode;
};

/**
 * Renders a single item in a {@link Timeline}.
 */
const TimelineItem = ({
  organization,
  extra = false,
  lastFeatured = false,
  last = false,
  children,
}: TimelineItemProps) => (
  <li data-extra={extra || undefined} className="[--timeline-row-start:0]">
    <div className="timeline-middle">
      <Mark
        name={organization.name}
        graphic={organization.logo}
        small
        className="sm:size-12"
      />
    </div>
    <div className="timeline-end m-0 ms-4 self-start justify-self-stretch sm:ms-6">
      {children}
    </div>
    {/* Extended by Timeline's `gap-10` (and aligned to the top of its
        flex row) so that it reaches the logo of the next `TimelineItem`.*/}
    {!last && (
      <hr
        // Need to hide the line if this is the last `TimelineItem` overall
        // *or* the last one visible while collapsed (i.e., `lastFeatured`)
        data-extra={lastFeatured || undefined}
        className="h-[calc(100%+(--spacing(10)))] w-0.5 self-start bg-base-content/10"
      />
    )}
  </li>
);

export default TimelineItem;
