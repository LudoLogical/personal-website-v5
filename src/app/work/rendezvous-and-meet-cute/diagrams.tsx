import { Fragment, type ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  MdEmergencyShare,
  MdLocationOn,
  MdOutlineEmergencyShare,
} from "react-icons/md";
import { twMerge } from "tailwind-merge";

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
