import { Check, ChevronLeft, Minus, User } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  MdEmergencyShare,
  MdLocationOn,
  MdOutlineCall,
  MdOutlineEmergencyShare,
  MdOutlineVideocam,
} from "react-icons/md";
import { twMerge } from "tailwind-merge";

/**
 * The positions of the anonymous people in the {@link NearbyIllustration},
 * as [x, y] percentages of the diameter of its ring (measured from the
 * top-left corner of the ring's bounding box).
 */
const NEARBY_PERSON_POSITIONS: [number, number][] = [
  [27, 30],
  [60, 18],
  [78, 38],
  [74, 70],
  [47, 77],
  [20, 63],
  [31, 55],
];

/**
 * Renders an abstract map titled "Who's nearby" that shows "You" at the center
 * of a dashed 0.5 km ring, surrounded by gray avatars of anonymous people who
 * bear no labels or connections.
 *
 * Exposed to ATs as a single image.
 */
export const NearbyIllustration = () => (
  <div
    role="img"
    aria-label={
      'An abstract map titled "Who\'s nearby" in which seven anonymous people are scattered within 0.5 km of you, with nothing to suggest which of them, if any, you should meet.'
    }
    className="mx-auto flex w-full max-w-72 flex-col items-center gap-6"
  >
    <p className="text-xs font-bold tracking-widest text-base-content/50 uppercase">
      Who&apos;s nearby
    </p>
    <div className="relative aspect-square w-full rounded-full border-2 border-dashed border-base-content/25">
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
  </div>
);

/**
 * The hypothetical quotes in the {@link HesitationBubbles}, each with the
 * reason for which matches hesitate to meet in person that it illustrates.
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
 * Renders hypothetical quotes from dating app users as speech bubbles,
 * each tagged with the reason for hesitating to meet in person that it
 * illustrates.
 */
export const HesitationBubbles = () => (
  <ul className="flex flex-col gap-3">
    {HESITATIONS.map(({ reason, quote }) => (
      <li key={reason} className="chat-start chat">
        <div className="chat-header mb-1">
          <span className="badge badge-soft badge-sm badge-primary">
            {reason}
          </span>
        </div>
        <blockquote className="chat-bubble bg-base-100 text-base-content/85">
          {quote}
        </blockquote>
      </li>
    ))}
  </ul>
);

/**
 * The design principles in the {@link DesignPrincipleGrid}, each split into
 * its decision rule and the trade-off clause that states its cost.
 */
const DESIGN_PRINCIPLES = [
  {
    name: "Safety first.",
    rule: "Maximize user safety by default,",
    tradeOff:
      "even if doing so reduces the number of nearby matches that show up for subscribers.",
  },
  {
    name: "Empower users.",
    rule: "Ensure users always have control over others' access to their location,",
    tradeOff: "even if it increases feature and/or flow complexity.",
  },
  {
    name: "Profit without inequity.",
    rule: "Deliver a higher-value experience to paying subscribers,",
    tradeOff:
      "but not in a way that affords them more privacy than non-paying users.",
  },
  {
    name: "Responsible promotion.",
    rule: "Do not solicit precise location data collection from users who have declined to enable it before,",
    tradeOff:
      "even if doing so means a smaller data set for internal analysis.",
  },
];

/**
 * Renders the design principles behind Rendezvous and Meet-Cute as cards in
 * a 2 × 2 grid (or a single column on narrow viewports). Each card shows a
 * principle's name followed by its decision rule, whose trade-off clause is
 * de-emphasized.
 *
 * Note: This component renders each name as an `<h4>`.
 */
export const DesignPrincipleGrid = () => (
  <ul className="grid gap-4 sm:grid-cols-2">
    {DESIGN_PRINCIPLES.map(({ name, rule, tradeOff }) => (
      <li key={name} className="card border border-base-content/10 bg-base-100">
        <div className="card-body gap-2 p-5">
          <h4 className="leading-snug font-bold">{name}</h4>
          <p className="text-sm text-base-content/85">
            {rule} <span className="text-base-content/50">{tradeOff}</span>
          </p>
        </div>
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
  <div className="card border border-base-content/10 bg-base-200">
    <div
      aria-hidden
      className="card-body grid grid-cols-[auto_1fr] gap-x-1 gap-y-3 p-4 text-xs text-base-content/50 sm:p-6"
    >
      {/* `flex-none` b/c daisyUI makes every `<p>` in a `card-body` grow */}
      <p className="flex-none rotate-180 text-center [writing-mode:vertical-rl]">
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
  </div>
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
    <div className="col-span-full grid grid-cols-subgrid items-center rounded-box bg-white py-3 text-neutral-900">
      <div className="flex items-center gap-1 ps-2">
        <ChevronLeft strokeWidth={1.5} className="size-6 shrink-0" />
        <span className="truncate text-lg font-bold">Jasmine</span>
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
 * bottom, with the steps in each and the classes that color each one.
 */
const FIRST_DATE_TIMELINES = [
  {
    label: "A typical first date",
    steps: [
      "Match",
      "Days of texting",
      "Pick a place",
      "Find a time",
      "Travel",
      "Meet",
    ],
    labelClassName: "text-base-content/50",
    markClassName: "bg-base-content/25",
  },
  {
    label: "With a helpful nudge",
    steps: ["Nearby", "Swap locations", "Meet"],
    labelClassName: "text-primary",
    markClassName: "bg-primary",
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
 * visibly shorter.
 */
export const FirstDateTimelines = () => (
  <div className="flex flex-col gap-8">
    {FIRST_DATE_TIMELINES.map(
      ({ label, steps, labelClassName, markClassName }) => (
        <div key={label} className="flex flex-col gap-3">
          <p
            className={twMerge(
              "text-xs font-bold tracking-widest uppercase",
              labelClassName,
            )}
          >
            {label}
          </p>
          <ol aria-label={label} className="timeline">
            {steps.map((step, i) => (
              <li key={step} style={{ width: `${100 / NUM_TIMELINE_SLOTS}%` }}>
                {i > 0 && <hr aria-hidden className={markClassName} />}
                <div className="timeline-middle">
                  <span
                    className={twMerge(
                      "block size-3 rounded-full",
                      markClassName,
                    )}
                  />
                </div>
                <div className="timeline-end text-center text-xs text-balance text-base-content/75 sm:text-sm">
                  {step}
                </div>
                {i < steps.length - 1 && (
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

/**
 * The aspects in which the {@link FeatureComparison} compares
 * Rendezvous and Meet-Cute, keyed by the names of the
 * corresponding properties of the {@link COMPARED_FEATURES}.
 */
const COMPARISON_ASPECTS = {
  with: "With",
  askFrom: "Ask from",
  theySee: "They see",
  itsLike: "It's like",
};

/**
 * An aspect in which the {@link FeatureComparison} compares
 * Rendezvous and Meet-Cute.
 */
type ComparisonAspect = keyof typeof COMPARISON_ASPECTS;

/**
 * The features compared by the {@link FeatureComparison}, in order from left to
 * right, each with its trait in every one of the {@link COMPARISON_ASPECTS}.
 */
const COMPARED_FEATURES: {
  name: string;
  traits: Record<ComparisonAspect, string>;
}[] = [
  {
    name: "Rendezvous",
    traits: {
      with: "A current match",
      askFrom: "Your chat, beside call and video call",
      theySee: "Your name, with Accept and Decline buttons",
      itsLike: "The next step after a video call",
    },
  },
  {
    name: "Meet-Cute",
    traits: {
      with: "Someone nearby you haven't matched with yet",
      askFrom: "Your swipe stack, beside Compliment and SuperSwipe",
      theySee: "An anonymous invitation to open the app and view your profile",
      itsLike: "A swipe right with extra steps",
    },
  },
];

/**
 * Renders Rendezvous and Meet-Cute as a pair of side-by-side cards (stacked
 * on narrow viewports) whose rows compare the same aspects of each feature
 * and line up with one another.
 *
 * Note: This component renders each feature's name as an `<h3>`.
 */
export const FeatureComparison = () => {
  const aspects = Object.keys(COMPARISON_ASPECTS) as ComparisonAspect[];
  return (
    <div className="grid gap-x-4 gap-y-6 sm:grid-cols-2">
      {COMPARED_FEATURES.map(({ name, traits }) => (
        // `grid-rows-subgrid` so that each row lines
        // up with its counterpart in the other card
        <div
          key={name}
          className="card grid grid-rows-subgrid gap-y-4 border border-base-content/10 bg-base-200 p-5"
          style={{ gridRow: `span ${1 + aspects.length}` }}
        >
          <h3 className="flex items-center gap-2 text-lg leading-snug font-bold">
            <MdOutlineEmergencyShare
              aria-hidden
              className="size-6 shrink-0 text-primary"
            />
            {name}
          </h3>
          {aspects.map((aspect) => (
            <dl key={aspect} className="border-t border-base-content/10 pt-4">
              <dt className="text-xs font-bold tracking-widest text-base-content/50 uppercase">
                {COMPARISON_ASPECTS[aspect]}
              </dt>
              <dd className="mt-1 text-base-content/85">{traits[aspect]}</dd>
            </dl>
          ))}
        </div>
      ))}
    </div>
  );
};

/**
 * A state in the lifecycle of a location swap, as shown
 * by the watch's Chat List Item component.
 */
enum SwapState {
  None = "none",
  Nearby = "nearby",
  Requested = "requested",
  Received = "received",
  Active = "active",
}

/**
 * A change from one {@link SwapState} to another.
 */
enum SwapTransition {
  Approach = "approach",
  Departure = "departure",
  Request = "request",
  Acceptance = "acceptance",
  Reversion = "reversion",
  Expiration = "expiration",
}

/**
 * The label, icon (if any), and classes of the pill that
 * represents each {@link SwapState} in the {@link SwapStatusDiagram}.
 */
const SWAP_STATE_PILLS: Record<
  SwapState,
  { label: string; icon?: IconType; className: string }
> = {
  [SwapState.None]: {
    label: "Not nearby",
    className: "bg-white text-neutral-900",
  },
  [SwapState.Nearby]: {
    label: "Ask to rendezvous",
    icon: MdLocationOn,
    className: "bg-bumble-yellow text-neutral-900",
  },
  [SwapState.Requested]: {
    label: "Cancel rendezvous request",
    icon: MdOutlineEmergencyShare,
    className: "bg-neutral-300 text-neutral-900",
  },
  [SwapState.Received]: {
    label: "Wants to rendezvous!",
    icon: MdEmergencyShare,
    className: "bg-bumble-blue text-white",
  },
  // Non-breaking spaces keep the timer on the same line as "locations"
  [SwapState.Active]: {
    label: "Swapping locations · 30:00",
    icon: MdEmergencyShare,
    className: "bg-bumble-green text-neutral-900",
  },
};

/**
 * The label of the arrow that represents each
 * {@link SwapTransition} in the {@link SwapStatusDiagram}.
 */
const SWAP_TRANSITION_LABELS: Record<SwapTransition, string> = {
  [SwapTransition.Approach]: "Match comes nearby",
  [SwapTransition.Departure]: "Match leaves",
  [SwapTransition.Request]: "Request sent",
  [SwapTransition.Acceptance]: "Accepted",
  [SwapTransition.Reversion]: "Cancelled, declined, or expired",
  [SwapTransition.Expiration]: "30 minutes pass, or either person stops early",
};

/**
 * Example lines that a chat logs after a request is
 * cancelled, exactly as they appear in the chat.
 */
const SWAP_LOG_LINES = [
  "You asked to swap locations",
  "You cancelled a location swap request",
];

/**
 * A rectangle within a {@link SwapDiagramLayout}, measured in px
 * from the top-left corner of the layout.
 */
type Box = {
  /**
   * The distance from the left edge of the layout
   * to the left edge of this {@link Box}.
   */
  x: number;

  /**
   * The distance from the top edge of the layout
   * to the top edge of this {@link Box}.
   */
  y: number;

  /**
   * The width of this {@link Box}.
   */
  width: number;

  /**
   * The height of this {@link Box}.
   */
  height: number;
};

/**
 * A {@link Box} that contains text, which wraps to fit its width.
 */
type TextBox = Box & {
  /**
   * The horizontal alignment of the text within this {@link TextBox}.
   */
  align: "start" | "center" | "end";

  /**
   * The vertical alignment of the text within this {@link TextBox}.
   */
  justify: "start" | "center" | "end";
};

/**
 * A labeled arrow within a {@link SwapDiagramLayout}.
 */
type DiagramArrow = {
  /**
   * The SVG path data for the body of this {@link DiagramArrow},
   * in px from the top-left corner of the layout.
   */
  path: string;

  /**
   * The location, in px from the top-left corner of the layout, and the
   * direction of the tip of the arrowhead of this {@link DiagramArrow}.
   */
  tip: { x: number; y: number; direction: "up" | "down" | "left" | "right" };

  /**
   * The {@link TextBox} that contains the label of this {@link DiagramArrow}.
   */
  label: TextBox;
};

/**
 * An arrangement of the elements of the {@link SwapStatusDiagram}.
 */
type SwapDiagramLayout = {
  /**
   * The width, in px, of this {@link SwapDiagramLayout}.
   */
  width: number;

  /**
   * The height, in px, of this {@link SwapDiagramLayout}.
   */
  height: number;

  /**
   * The {@link Box} of the pill that represents each {@link SwapState}.
   */
  pills: Record<SwapState, Box>;

  /**
   * The {@link DiagramArrow} that represents each {@link SwapTransition}.
   */
  arrows: Record<SwapTransition, DiagramArrow>;

  /**
   * The bracket that groups the pending {@link SwapState}s,
   * expressed as SVG path data, and the {@link TextBox} of its label.
   */
  pendingBracket: { path: string; label: TextBox };

  /**
   * The {@link TextBox} that contains the {@link SWAP_LOG_LINES}.
   */
  logLines: TextBox;
};

/**
 * Creates a {@link Box}.
 * @param x the distance, in px, from the left edge of the layout
 * @param y the distance, in px, from the top edge of the layout
 * @param width the width, in px, of the {@link Box}
 * @param height the height, in px, of the {@link Box}
 * @returns the {@link Box}
 */
const box = (x: number, y: number, width: number, height: number): Box => ({
  x,
  y,
  width,
  height,
});

/**
 * Creates a {@link TextBox}.
 * @param x the distance, in px, from the left edge of the layout
 * @param y the distance, in px, from the top edge of the layout
 * @param width the width, in px, of the {@link TextBox}
 * @param height the height, in px, of the {@link TextBox}
 * @param align the horizontal alignment of the text
 * @param justify the vertical alignment of the text
 * @returns the {@link TextBox}
 */
const text = (
  x: number,
  y: number,
  width: number,
  height: number,
  align: TextBox["align"],
  justify: TextBox["justify"],
): TextBox => ({ x, y, width, height, align, justify });

/**
 * Creates a {@link DiagramArrow}.
 * @param path the SVG path data for the body of the arrow
 * @param tipX the distance, in px, from the left edge
 *             of the layout to the tip of the arrowhead
 * @param tipY the distance, in px, from the top edge
 *             of the layout to the tip of the arrowhead
 * @param direction the direction in which the arrowhead points
 * @param label the {@link TextBox} that contains the label of the arrow
 * @returns the {@link DiagramArrow}
 */
const arrow = (
  path: string,
  tipX: number,
  tipY: number,
  direction: DiagramArrow["tip"]["direction"],
  label: TextBox,
): DiagramArrow => ({ path, tip: { x: tipX, y: tipY, direction }, label });

/**
 * The left-to-right {@link SwapDiagramLayout}, used when there is room for it.
 */
const HORIZONTAL_SWAP_DIAGRAM_LAYOUT: SwapDiagramLayout = {
  width: 720,
  height: 260,
  pills: {
    [SwapState.None]: box(0, 106, 96, 32),
    [SwapState.Nearby]: box(180, 100, 112, 44),
    [SwapState.Requested]: box(352, 74, 150, 44),
    [SwapState.Received]: box(352, 126, 150, 44),
    [SwapState.Active]: box(562, 100, 158, 44),
  },
  arrows: {
    [SwapTransition.Approach]: arrow(
      "M 102 116 H 174",
      174,
      116,
      "right",
      text(96, 82, 84, 28, "center", "end"),
    ),
    [SwapTransition.Departure]: arrow(
      "M 174 128 H 102",
      102,
      128,
      "left",
      text(96, 134, 84, 28, "center", "start"),
    ),
    [SwapTransition.Request]: arrow(
      "M 298 122 H 346",
      346,
      122,
      "right",
      text(292, 88, 60, 28, "center", "end"),
    ),
    [SwapTransition.Acceptance]: arrow(
      "M 508 122 H 556",
      556,
      122,
      "right",
      text(502, 88, 60, 28, "center", "end"),
    ),
    // Curves below the diagram from the bottom of "Received" to "Nearby"
    [SwapTransition.Reversion]: arrow(
      "M 427 176 V 188 Q 427 200 415 200 H 248 Q 236 200 236 188 V 150",
      236,
      150,
      "up",
      text(236, 206, 191, 16, "center", "start"),
    ),
    // Curves above the diagram from the top of "Active" to "Nearby"
    [SwapTransition.Expiration]: arrow(
      "M 641 94 V 36 Q 641 24 629 24 H 248 Q 236 24 236 36 V 94",
      236,
      94,
      "down",
      text(248, 0, 381, 18, "center", "end"),
    ),
  },
  pendingBracket: {
    path: "M 352 70 V 64 H 502 V 70",
    label: text(352, 32, 150, 28, "center", "end"),
  },
  logLines: text(196, 226, 272, 32, "center", "start"),
};

/**
 * The top-to-bottom {@link SwapDiagramLayout}, used when there
 * isn't room for the {@link HORIZONTAL_SWAP_DIAGRAM_LAYOUT}.
 */
const VERTICAL_SWAP_DIAGRAM_LAYOUT: SwapDiagramLayout = {
  width: 320,
  height: 428,
  pills: {
    [SwapState.None]: box(128, 0, 176, 32),
    [SwapState.Nearby]: box(128, 88, 176, 32),
    [SwapState.Requested]: box(128, 196, 176, 44),
    [SwapState.Received]: box(128, 248, 176, 32),
    [SwapState.Active]: box(128, 316, 176, 44),
  },
  arrows: {
    [SwapTransition.Approach]: arrow(
      "M 206 38 V 82",
      206,
      82,
      "down",
      text(16, 46, 182, 28, "end", "center"),
    ),
    [SwapTransition.Departure]: arrow(
      "M 226 82 V 38",
      226,
      38,
      "up",
      text(234, 46, 86, 28, "start", "center"),
    ),
    [SwapTransition.Request]: arrow(
      "M 216 126 V 150",
      216,
      150,
      "down",
      text(224, 126, 96, 24, "start", "center"),
    ),
    [SwapTransition.Acceptance]: arrow(
      "M 216 286 V 310",
      216,
      310,
      "down",
      text(224, 286, 96, 24, "start", "center"),
    ),
    // Curves along the left side from "Requested" to "Nearby"
    [SwapTransition.Reversion]: arrow(
      "M 122 238 H 108 Q 100 238 100 230 V 118 Q 100 110 108 110 H 122",
      122,
      110,
      "right",
      text(14, 118, 80, 40, "center", "start"),
    ),
    // Curves around the left side from the bottom of "Active" to "Nearby"
    [SwapTransition.Expiration]: arrow(
      "M 216 366 V 378 Q 216 390 204 390 H 20 Q 8 390 8 378 V 110 Q 8 98 20 98 H 122",
      122,
      98,
      "right",
      text(8, 396, 208, 28, "center", "start"),
    ),
  },
  pendingBracket: {
    path: "M 128 192 V 186 H 304 V 192",
    label: text(128, 154, 176, 28, "center", "end"),
  },
  logLines: text(14, 164, 80, 68, "center", "start"),
};

/**
 * The length, in px, of each arm of the arrowheads in the
 * {@link SwapStatusDiagram}, measured along both axes.
 */
const ARROWHEAD_SIZE = 5;

/**
 * Computes the SVG path data for an open arrowhead
 * whose tip is at the specified location.
 * @param tip the location and direction of the tip of the arrowhead
 * @returns the SVG path data for the arrowhead
 */
const getArrowheadPath = ({ x, y, direction }: DiagramArrow["tip"]): string => {
  const s = ARROWHEAD_SIZE;
  switch (direction) {
    case "up":
      return `M ${x - s} ${y + s} L ${x} ${y} L ${x + s} ${y + s}`;
    case "down":
      return `M ${x - s} ${y - s} L ${x} ${y} L ${x + s} ${y - s}`;
    case "left":
      return `M ${x + s} ${y - s} L ${x} ${y} L ${x + s} ${y + s}`;
    case "right":
      return `M ${x - s} ${y - s} L ${x} ${y} L ${x - s} ${y + s}`;
  }
};

/**
 * Renders the specified `children` in the specified {@link TextBox}.
 */
const PositionedText = ({
  box: { x, y, width, height, align, justify },
  className,
  children,
}: {
  box: TextBox;
  className?: string;
  children: ReactNode;
}) => (
  <div
    className={twMerge("absolute flex flex-col text-balance", className)}
    style={{
      left: x,
      top: y,
      width,
      height,
      textAlign: align,
      justifyContent: justify,
    }}
  >
    {children}
  </div>
);

/**
 * Renders the pill that represents the specified {@link SwapState}
 * in the specified {@link Box}.
 */
const SwapStatePill = ({ state, box }: { state: SwapState; box: Box }) => {
  const { label, icon: Icon, className } = SWAP_STATE_PILLS[state];
  return (
    <div
      className={twMerge(
        "absolute flex items-center justify-center gap-1.5 rounded-full px-3 text-center text-xs leading-tight font-semibold text-balance",
        className,
      )}
      style={{ left: box.x, top: box.y, width: box.width, height: box.height }}
    >
      {Icon && <Icon className="size-3.5 shrink-0" />}
      <span>{label}</span>
    </div>
  );
};

/**
 * Renders the elements of the {@link SwapStatusDiagram}
 * arranged according to the specified {@link SwapDiagramLayout}.
 */
const SwapDiagram = ({
  layout: { width, height, pills, arrows, pendingBracket, logLines },
  className,
}: {
  layout: SwapDiagramLayout;
  className?: string;
}) => (
  <div
    className={twMerge(
      "relative mx-auto text-[11px] leading-3.25 text-base-content/60",
      className,
    )}
    style={{ width, height }}
  >
    <svg
      width={width}
      height={height}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="absolute inset-0 overflow-visible text-base-content/45"
    >
      {Object.values(SwapTransition).map((transition) => (
        <Fragment key={transition}>
          <path d={arrows[transition].path} />
          <path d={getArrowheadPath(arrows[transition].tip)} />
        </Fragment>
      ))}
      <path d={pendingBracket.path} />
    </svg>

    {Object.values(SwapTransition).map((transition) => (
      <PositionedText key={transition} box={arrows[transition].label}>
        {SWAP_TRANSITION_LABELS[transition]}
      </PositionedText>
    ))}
    <PositionedText box={pendingBracket.label}>
      <span className="font-bold text-base-content/80">Pending</span>
      <span>(what each person sees)</span>
    </PositionedText>
    <PositionedText box={logLines} className="gap-1 text-base-content/45">
      {SWAP_LOG_LINES.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </PositionedText>

    {Object.values(SwapState).map((state) => (
      <SwapStatePill key={state} state={state} box={pills[state]} />
    ))}
  </div>
);

/**
 * Renders the lifecycle of a location swap as a state diagram whose states are
 * pills colored and labeled like the corresponding states of the watch's Chat
 * List Item component. The diagram flows from left to right if this component
 * is wide enough and from top to bottom otherwise.
 *
 * Exposed to ATs as a single image.
 */
export const SwapStatusDiagram = () => (
  <div
    role="img"
    aria-label={
      'A state diagram of a location swap. A match who is "Not nearby" becomes one you can "Ask to rendezvous" when they come nearby, and reverts when they leave. Sending a request makes the swap pending, during which the sender sees "Cancel rendezvous request" and the recipient sees "Wants to rendezvous!" If the request is accepted, the swap becomes active ("Swapping locations · 30:00"). If it\'s cancelled, declined, or expired, the chat logs lines like "You asked to swap locations" and "You cancelled a location swap request," and the match reverts to "Ask to rendezvous," as it also does after 30 minutes pass or when either person stops an active swap early.'
    }
    className="@container"
  >
    <SwapDiagram
      layout={HORIZONTAL_SWAP_DIAGRAM_LAYOUT}
      className="hidden @min-[45rem]:block"
    />
    <SwapDiagram
      layout={VERTICAL_SWAP_DIAGRAM_LAYOUT}
      className="@min-[45rem]:hidden"
    />
  </div>
);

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
  <div className="overflow-x-auto rounded-box border border-base-content/10 bg-base-200">
    <table className="table">
      <thead>
        <tr>
          <th scope="col">
            <span className="sr-only">Capability</span>
          </th>
          <th scope="col" className="text-center">
            Free
          </th>
          <th scope="col" className="text-center">
            Premium &amp; Premium+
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
  </div>
);
