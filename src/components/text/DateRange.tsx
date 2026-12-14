import { twMerge } from "@/lib/twMerge";

export type DateRangeProps = {
  /**
   * The date/month on/during which this {@link DateRange} should start.
   */
  start: string;

  /**
   * The date/month on/during which this {@link DateRange} should end.
   * Defaults to "Present" if omitted.
   */
  end?: string;

  /**
   * `true` if this {@link DateRange} should be rendered in smaller,
   * fainter text (`text-sm text-base-content/60`), `false` otherwise
   * (and by default).
   */
  muted?: boolean;

  /**
   * Classes for the container `<span>` of this {@link DateRange}.
   */
  className?: string;
};

/**
 * Renders the duration defined by the specified `start` and `end` dates/months.
 */
const DateRange = ({
  start,
  end,
  muted = false,
  className,
}: DateRangeProps) => (
  <span
    className={twMerge(
      "whitespace-nowrap tabular-nums",
      muted && "text-sm text-base-content/60",
      className,
    )}
  >
    <time dateTime={start}>{start}</time> to{" "}
    {end ? <time dateTime={end}>{end}</time> : "Present"}
  </span>
);

export default DateRange;
