import {
  CalendarClock,
  Car,
  Check,
  Heart,
  HeartHandshake,
  MapPin,
  MessagesSquare,
  Minus,
  Radar,
  User,
} from "lucide-react";
import { Fragment, useId, type ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  MdArrowBackIosNew,
  MdOutlineCall,
  MdOutlineEmergencyShare,
  MdOutlineVideocam,
} from "react-icons/md";
import Eyebrow from "@/components/text/Eyebrow";
import Card from "@/components/ui/Card";
import { twMerge } from "@/lib/twMerge";

/**
 * The distance, as a percentage of the diameter of the ring in the
 * {@link NearbyIllustration}, from "You" to each anonymous person.
 */
const NEARBY_PERSON_DISTANCE = 31;

/**
 * The angle, in degrees clockwise from the right, of the
 * first anonymous person in the {@link NearbyIllustration}.
 */
const NEARBY_PERSON_START_ANGLE = -90;

/**
 * The positions of the anonymous people in the {@link NearbyIllustration},
 * which form a regular hexagon centered on "You", as [x, y] percentages of
 * the diameter of its ring (measured from the top-left corner of the ring's
 * bounding box).
 */
const NEARBY_PERSON_POSITIONS: [number, number][] = Array.from(
  { length: 6 },
  (_, i) => {
    const angle = ((NEARBY_PERSON_START_ANGLE + i * 60) * Math.PI) / 180;
    return [
      50 + NEARBY_PERSON_DISTANCE * Math.cos(angle),
      50 + NEARBY_PERSON_DISTANCE * Math.sin(angle),
    ];
  },
);

/**
 * Renders an abstract map that shows "You" at the center of a dashed 0.5 km
 * ring, surrounded by gray avatars of anonymous people who bear no labels or
 * connections.
 *
 * Exposed to ATs as a single image.
 */
export const NearbyIllustration = () => (
  <div
    role="img"
    aria-label={
      "An abstract map in which six anonymous people are scattered within 0.5 km of you, with nothing to suggest which of them, if any, you should meet."
    }
    className="relative mx-auto aspect-square w-full max-w-72 rounded-full border-2 border-dashed border-base-content/25"
  >
    {/* `bg-base-100` hides the part of the ring behind the label */}
    <span className="absolute top-0 left-1/2 -translate-1/2 bg-base-100 px-2 text-xs text-base-content/60">
      0.5 km
    </span>
    {NEARBY_PERSON_POSITIONS.map(([x, y], i) => (
      <span
        key={i}
        className="absolute grid size-[10%] -translate-1/2 place-items-center rounded-full bg-base-content/15 text-base-content/40"
        style={{ left: `${x}%`, top: `${y}%` }}
      >
        <User className="size-3/5" />
      </span>
    ))}
    <span className="absolute top-1/2 left-1/2 grid size-[16%] -translate-1/2 place-items-center rounded-full bg-primary text-sm font-bold text-primary-content">
      You
    </span>
  </div>
);

/**
 * The quotes about what keeps matches from meeting in person rendered
 * by the {@link HesitationBubbles}, in order from top to bottom, each
 * with the reason for hesitating that it illustrates.
 */
const HESITATIONS = [
  {
    reason: "Planning",
    quote:
      "Finding a time and place that works for both of us is always harder than it should be.",
  },
  {
    reason: "Travel",
    quote:
      "If my match lives across town, even a simple coffee date means a two-hour commitment. That's a lot to ask for someone I've never met.",
  },
  {
    reason: "Trust",
    quote:
      "Part of me is always worried that the guy I've matched with will turn out to be some creep with a VPN.",
  },
];

/**
 * Renders a column of chat bubbles, each of which quotes one of the
 * {@link HESITATIONS} beneath a badge that names its reason.
 *
 * Exposed to ATs as a list of quotes, each preceded by its reason.
 */
export const HesitationBubbles = () => (
  <ul className="flex flex-col items-center gap-3">
    {HESITATIONS.map(({ reason, quote }) => (
      <li
        key={reason}
        className="chat-start mr-3 chat w-9/10 first:pt-0 last:pb-0"
      >
        <div className="chat-header mb-1">
          <span className="badge badge-soft badge-sm badge-primary">
            {reason}
          </span>
        </div>
        <blockquote className="chat-bubble max-w-full bg-base-100 text-base-content/85">
          {quote}
        </blockquote>
      </li>
    ))}
  </ul>
);

/**
 * The monthly user retention rates, in percent, of the proximity features
 * plotted in the {@link RetentionChart}, averaged across all cities and user
 * groups, along with the classes that color each feature's marks.
 */
const RETENTION_SERIES = [
  {
    name: "Proximity Alert",
    retentionPercents: [18.8, 16.1, 13.8, 10.9, 8.6, 6.4],
    strokeClassName: "stroke-primary",
    fillClassName: "bg-primary",
  },
  {
    name: "Map Integration",
    retentionPercents: [18.7, 16.1, 13.9, 11.4, 8.7, 6],
    strokeClassName: "stroke-secondary",
    fillClassName: "bg-secondary",
  },
];

/**
 * The number of months plotted in the {@link RetentionChart}.
 */
const NUM_MONTHS = RETENTION_SERIES[0].retentionPercents.length;

/**
 * The retention rates, in percent, at which the {@link RetentionChart}
 * draws gridlines and ticks, the first and last of which bound its
 * vertical axis.
 */
// Starts at 5 rather than 0 so that the nearly identical lines can be told apart
const RETENTION_TICKS = [5, 10, 15, 20];

/**
 * Computes the horizontal position of the specified
 * month in the plot area of the {@link RetentionChart}.
 * @param monthIndex the index of the month, where 0 is "Month 1"
 * @returns the distance, as a percentage of the width
 *          of the plot area, from its left edge
 */
const getMonthX = (monthIndex: number): number =>
  (monthIndex / (NUM_MONTHS - 1)) * 100;

/**
 * Computes the vertical position of the specified retention
 * rate in the plot area of the {@link RetentionChart}.
 * @param retentionPercent the retention rate, in percent
 * @returns the distance, as a percentage of the height
 *          of the plot area, from its top edge
 */
const getRetentionY = (retentionPercent: number): number => {
  const minPercent = RETENTION_TICKS[0];
  const maxPercent = RETENTION_TICKS.at(-1)!;
  return (
    100 - ((retentionPercent - minPercent) / (maxPercent - minPercent)) * 100
  );
};

/**
 * Renders a line chart of the monthly user retention rates of two
 * proximity features that Bumble previously offered and then removed.
 * Each month's rates are marked with dots, a legend below the chart
 * identifies the lines, and a dashed line at Month 6 notes the removal.
 *
 * Exposed to ATs as a table of the plotted values.
 */
export const RetentionChart = () => (
  <Card className="p-4 sm:p-6">
    <div
      aria-hidden
      className="grid grid-cols-[auto_1fr] gap-x-1 gap-y-3 text-xs text-base-content/50"
    >
      <p className="rotate-180 text-center [writing-mode:vertical-rl]">
        Retention rate (%)
      </p>
      {/* Padded to make room for the tick labels */}
      <div className="pb-7 pl-6">
        {/* Bordered to draw the axes. `--retention-chart-inset` insets the
            gridded area from the edges by the same amount on every side. */}
        <div className="relative h-68 border-b border-l border-base-content/30 [--retention-chart-inset:1rem] sm:h-92 sm:[--retention-chart-inset:1.5rem]">
          {/* Gridlines and y-axis ticks */}
          <div className="absolute inset-x-0 inset-y-(--retention-chart-inset)">
            {RETENTION_TICKS.map((tick) => (
              <div
                key={tick}
                className="absolute inset-x-0 border-t border-base-content/10"
                style={{ top: `${getRetentionY(tick)}%` }}
              >
                <span className="absolute right-full mr-2 -translate-y-1/2 tabular-nums">
                  {tick}
                </span>
              </div>
            ))}
          </div>

          {/* Annotation, centered on Month 6 */}
          <div className="absolute inset-y-0 right-(--retention-chart-inset) w-px translate-x-1/2 bg-linear-to-t from-base-content/80 from-50% to-transparent to-50% bg-size-[1px_0.5rem] bg-bottom bg-repeat-y">
            {/* Trimmed and offset past the 20% gridline's 1px border so that
                the visible gap below it matches the `right-3` gap */}
            <span className="absolute top-[calc(var(--retention-chart-inset)+1px+(--spacing(3)))] right-3 w-24 text-right leading-tight text-base-content/80 text-box-trim">
              Both features removed
            </span>
          </div>

          {/* X-axis ticks */}
          <div className="absolute inset-x-(--retention-chart-inset) top-full">
            {Array.from({ length: NUM_MONTHS }, (_, i) => (
              <span
                key={i}
                className="absolute mt-2 -translate-x-1/2 whitespace-nowrap"
                style={{ left: `${getMonthX(i)}%` }}
              >
                <span className="max-sm:hidden">Month </span>
                {i + 1}
              </span>
            ))}
          </div>

          {/* Data, drawn in reverse so that the first series is on top */}
          <div className="absolute inset-(--retention-chart-inset)">
            {/* Lines (stretched to fill the data area) */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              fill="none"
              className="absolute inset-0 size-full overflow-visible"
            >
              {RETENTION_SERIES.toReversed().map(
                ({ name, retentionPercents, strokeClassName }) => (
                  <polyline
                    key={name}
                    points={retentionPercents
                      .map((p, i) => `${getMonthX(i)},${getRetentionY(p)}`)
                      .join(" ")}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    className={strokeClassName}
                  />
                ),
              )}
            </svg>

            {/* Dots */}
            {RETENTION_SERIES.toReversed().map(
              ({ name, retentionPercents, fillClassName }) => (
                <Fragment key={name}>
                  {retentionPercents.map((p, i) => (
                    <span
                      key={i}
                      className={twMerge(
                        "absolute size-2 -translate-1/2 rounded-full ring-2 ring-base-200",
                        fillClassName,
                      )}
                      style={{
                        left: `${getMonthX(i)}%`,
                        top: `${getRetentionY(p)}%`,
                      }}
                    />
                  ))}
                </Fragment>
              ),
            )}
          </div>
        </div>
      </div>

      {/* Legend, padded like the plot so that it centers under the x-axis */}
      <div className="col-start-2 flex flex-wrap justify-center gap-x-5 gap-y-1 pl-6">
        {RETENTION_SERIES.map(({ name, fillClassName }) => (
          <span
            key={name}
            className="flex items-center gap-1.5 whitespace-nowrap text-base-content/80"
          >
            <span
              className={twMerge("h-0.5 w-3 rounded-full", fillClassName)}
            />
            {name}
          </span>
        ))}
      </div>
    </div>

    {/* Wrapped b/c tables ignore the 1px width of `sr-only`
        and would otherwise widen the page on narrow viewports */}
    <div className="sr-only">
      <table>
        <caption>
          Retention rate (%) by month, after which both features were removed
        </caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            {RETENTION_SERIES.map(({ name }) => (
              <th key={name} scope="col">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: NUM_MONTHS }, (_, i) => (
            <tr key={i}>
              <th scope="row">Month {i + 1}</th>
              {RETENTION_SERIES.map(({ name, retentionPercents }) => (
                <td key={name}>{retentionPercents[i]}%</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </Card>
);

/**
 * The ways to connect with a match depicted by the {@link ConnectionStaircase},
 * in order from least to most intimate, with the icon in the top bar of a
 * Bumble chat that initiates each and the classes for its step.
 */
const CONNECTION_STEPS: { label: string; icon: IconType; className: string }[] =
  [
    {
      label: "Hear them",
      icon: MdOutlineCall,
      className: "h-10 bg-base-content/15 text-base-content/80",
    },
    {
      label: "See them",
      icon: MdOutlineVideocam,
      className: "h-20 bg-base-content/25 text-base-content/80",
    },
    {
      label: "Meet them",
      icon: MdOutlineEmergencyShare,
      className: "h-30 bg-primary text-neutral-900",
    },
  ];

/**
 * Renders the top bar of a Bumble chat with a match named Jasmine above an
 * ascending staircase whose steps sit beneath its call, video call, and
 * Rendezvous buttons, in that order.
 *
 * Exposed to ATs as a single image.
 */
export const ConnectionStaircase = () => (
  <div
    role="img"
    aria-label={
      'The top bar of a Bumble chat with a match named Jasmine. Its call, video call, and Rendezvous buttons sit atop an ascending staircase whose steps are labeled "Hear them," "See them," and "Meet them," respectively, and the highest step is highlighted.'
    }
    className="mx-auto grid w-full max-w-sm grid-cols-[minmax(0,1fr)_repeat(3,4.5rem)] items-end gap-x-0.5 gap-y-5"
  >
    <div className="col-span-full grid h-16 grid-cols-subgrid items-center rounded-box bg-white text-neutral-900">
      <div className="flex items-center gap-6 ps-2">
        <MdArrowBackIosNew className="box-content size-5 shrink-0 p-3.5" />
        <span className="truncate text-lg font-bold max-xxs:hidden">
          Jasmine
        </span>
      </div>
      {CONNECTION_STEPS.map(({ label, icon: Icon }) => (
        <Icon key={label} className="size-6 justify-self-center" />
      ))}
    </div>
    {CONNECTION_STEPS.map(({ label, className }, i) => (
      <div
        key={label}
        className={twMerge(
          "rounded-t-field pt-2 text-center text-xs font-bold",
          i === 0 && "col-start-2",
          className,
        )}
      >
        {label}
      </div>
    ))}
  </div>
);

/**
 * The timelines in the {@link FirstDateTimelines}, in order from top to
 * bottom, with the steps in each (and the icon that depicts each step),
 * whether each one's label is highlighted, and the classes that color it.
 */
const FIRST_DATE_TIMELINES = [
  {
    label: "A typical first date",
    steps: [
      { label: "Match", icon: Heart },
      { label: "Days of texting", icon: MessagesSquare },
      { label: "Pick a place", icon: MapPin },
      { label: "Find a time", icon: CalendarClock },
      { label: "Travel", icon: Car },
      { label: "Meet", icon: HeartHandshake },
    ],
    markClassName: "bg-base-content/25",
    iconClassName: "text-base-content/80",
  },
  {
    label: "A helpful nudge",
    steps: [
      { label: "Match", icon: Heart },
      { label: "Nearby", icon: Radar },
      // Rendezvous's own button icon, as in `ConnectionStaircase`
      { label: "Swap locations", icon: MdOutlineEmergencyShare },
      { label: "Meet", icon: HeartHandshake },
    ],
    highlighted: true,
    markClassName: "bg-primary",
    iconClassName: "text-neutral-900",
  },
];

/**
 * The number of steps in the longest of the {@link FIRST_DATE_TIMELINES},
 * which determines the spacing of the steps in every one of them.
 */
const NUM_TIMELINE_SLOTS = Math.max(
  ...FIRST_DATE_TIMELINES.map(({ steps }) => steps.length),
);

/**
 * Renders two left-aligned horizontal timelines, one above the other: the
 * many steps of a typical first date, and the few steps of a first date that
 * follows a helpful nudge. Both space their steps evenly, so the latter is
 * visibly shorter, and mark each step with an icon that depicts it.
 */
export const FirstDateTimelines = () => {
  const id = useId();
  return (
    <div className="flex flex-col gap-8">
      {FIRST_DATE_TIMELINES.map(
        ({ label, steps, highlighted, markClassName, iconClassName }, i) => (
          <div key={label} className="flex flex-col gap-3">
            <Eyebrow id={`${id}-${i}`} highlighted={highlighted}>
              {label}
            </Eyebrow>
            {/* `timeline-compact` collapses the empty start row, which would
                otherwise grow with the step labels as they wrap */}
            <ol
              aria-labelledby={`${id}-${i}`}
              className="timeline timeline-compact"
            >
              {steps.map(({ label: stepLabel, icon: Icon }, j) => (
                <li
                  key={stepLabel}
                  style={{ width: `${100 / NUM_TIMELINE_SLOTS}%` }}
                >
                  {j > 0 && <hr aria-hidden className={markClassName} />}
                  <div className="timeline-middle">
                    <span
                      aria-hidden
                      className={twMerge(
                        "grid size-8 place-items-center rounded-full",
                        markClassName,
                        iconClassName,
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                  </div>
                  <div className="timeline-end text-center text-xs text-balance text-base-content/75 sm:text-sm">
                    {stepLabel}
                  </div>
                  {j < steps.length - 1 && (
                    <hr aria-hidden className={markClassName} />
                  )}
                </li>
              ))}
            </ol>
          </div>
        ),
      )}
    </div>
  );
};

/**
 * The capabilities compared by the {@link CapabilityTable}, in order from top
 * to bottom, each with whether free and paying users (respectively) have it.
 */
const CAPABILITIES = [
  { name: "Choose whether to share precise location", free: true, paid: true },
  { name: "Choose whether others know you're nearby", free: true, paid: true },
  { name: "Get notified when a match is nearby", free: true, paid: true },
  { name: "See who sent you a Meet-Cute", free: true, paid: true },
  { name: "Accept or decline requests", free: true, paid: true },
  { name: "Stop a swap early", free: true, paid: true },
  { name: "Send Rendezvous and Meet-Cute requests", free: false, paid: true },
];

/**
 * Renders a check mark (if `available`) or a dash (otherwise), each
 * of which is exposed to ATs as "Yes" or "No" (respectively).
 * @param available `true` if a capability is available, `false` otherwise
 * @returns the rendered mark
 */
const renderAvailability = (available: boolean): ReactNode => {
  const Icon = available ? Check : Minus;
  return (
    <>
      <Icon aria-hidden className="mx-auto size-4" />
      <span className="sr-only">{available ? "Yes" : "No"}</span>
    </>
  );
};

/**
 * Renders a table that compares the capabilities related to Rendezvous and
 * Meet-Cute that free and paying users have. Rows in which the two differ
 * are highlighted.
 */
export const CapabilityTable = () => (
  <Card flush className="overflow-x-auto">
    <table className="table">
      <thead>
        <tr>
          <th scope="col">
            <span className="sr-only">Capability</span>
          </th>
          <th scope="col" className="text-center">
            Free
          </th>
          <th
            scope="col"
            // `whitespace-normal` overrides the `nowrap` that daisyUI's `table`
            // sets on `<thead>` so narrow viewports needn't scroll sideways
            className="text-center whitespace-normal"
          >
            {/* Non-breaking space so this can only wrap after the `&` */}
            Premium&nbsp;&amp; Premium+
          </th>
        </tr>
      </thead>
      <tbody>
        {CAPABILITIES.map(({ name, free, paid }) => (
          <tr
            key={name}
            className={twMerge(
              free !== paid && "bg-primary font-semibold text-neutral-900",
            )}
          >
            {/* Inherits the highlighted row's weight */}
            <th scope="row" className="[font-weight:inherit]">
              {name}
            </th>
            <td>{renderAvailability(free)}</td>
            <td>{renderAvailability(paid)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Card>
);
