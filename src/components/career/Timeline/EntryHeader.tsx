import type { ReactNode } from "react";
import DateRange from "@/components/text/DateRange";

export type EntryHeaderProps = {
  /**
   * The title of the entry headed by this {@link EntryHeader}.
   */
  title: ReactNode;

  /**
   * The date/month on/during which the entry headed by
   * this {@link EntryHeader} started.
   */
  start: string;

  /**
   * The date/month on/during which the entry headed by this
   * {@link EntryHeader} ended. Omitted if the entry is ongoing.
   */
  end?: string;
};

/**
 * Renders the specified `title` to the left of
 * (or, on narrow viewports, above) the specified time span.
 */
const EntryHeader = ({ title, start, end }: EntryHeaderProps) => (
  <div className="flex flex-col gap-x-6 gap-y-0.5 sm:flex-row sm:items-baseline sm:justify-between">
    <h3 className="text-lg leading-snug font-bold">{title}</h3>
    <DateRange start={start} end={end} muted />
  </div>
);

export default EntryHeader;
