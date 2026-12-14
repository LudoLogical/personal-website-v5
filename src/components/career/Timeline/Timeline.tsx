import type { ReactNode } from "react";
import type { Organization } from "@/components/text/OrgName";
import type { default as Expandable } from "@/components/ui/Expandable";
import type { default as TimelineItem } from "./TimelineItem";

export type TimelineProps = {
  /**
   * The {@link TimelineItem}s that comprise this {@link Timeline}.
   */
  children: ReactNode;
};

/**
 * Renders a vertical timeline consisting of {@link TimelineItem}s marked by
 * {@link Organization}s' logos. Designed to be {@link Expandable}.
 */
const Timeline = ({ children }: TimelineProps) => (
  // Use gap instead of margin so hidden `TimelineItem`s don't make extra space
  <ol className="timeline timeline-vertical timeline-compact gap-10">
    {children}
  </ol>
);

export default Timeline;
