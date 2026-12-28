import { Hand, User } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import Eyebrow from "@/components/text/Eyebrow";
import { twMerge } from "@/lib/twMerge";
import { NO_BREAK_SPACE } from "@/utils/typography";
import styles from "./illustrations.module.css";

/**
 * Renders a faceless avatar (a head and shoulders inside a circle) of the
 * specified `radius`, in SVG units, centered on the specified point.
 */
const AvatarGlyph = ({
  cx,
  cy,
  radius,
  className,
  glyphClassName,
}: {
  cx: number;
  cy: number;
  radius: number;
  className?: string;
  glyphClassName?: string;
}) => (
  <g transform={`translate(${cx} ${cy}) scale(${radius / 12})`}>
    <circle r={12} className={className} />
    <g className={glyphClassName}>
      <circle cy={-3} r={4} />
      <path d="M-7 9a7 6 0 0 1 14 0z" />
    </g>
  </g>
);

/**
 * The width, in SVG units, of a full-size worksheet
 * in the {@link WorksheetAggregation}.
 */
const WORKSHEET_WIDTH = 160;

/**
 * The height, in SVG units, of a full-size worksheet
 * in the {@link WorksheetAggregation}.
 */
const WORKSHEET_HEIGHT = 195;

/**
 * The x-coordinate, in SVG units from the left edge of a full-size worksheet
 * in the {@link WorksheetAggregation}, of the center of every comment marker
 * in its margin.
 */
// Insets markers from the right edge by as much as
// highlights are from the left one (10 units)
const MARGIN_MARKER_X = 144;

/**
 * The x-coordinate, in SVG units from the left edge of a full-size
 * worksheet in the {@link WorksheetAggregation}, at which its lines start.
 */
const LINE_INSET = 14;

/**
 * The width, in SVG units, of an equation-like line of a
 * full-size worksheet in the {@link WorksheetAggregation}.
 */
const EQUATION_WIDTH = 81;

/**
 * The lines of placeholder "text" on each worksheet in the
 * {@link WorksheetAggregation}, in order from top to bottom, each with
 * the y-coordinate of its center, in SVG units from the top edge of a
 * full-size worksheet (and, for lines of text, its width).
 */
const WORKSHEET_LINES: (
  { kind: "text"; y: number; width: number } | { kind: "equation"; y: number }
)[] = [
  { kind: "text", y: 40, width: 118 },
  { kind: "text", y: 54, width: 96 },
  { kind: "equation", y: 70 },
  { kind: "text", y: 88, width: 112 },
  { kind: "equation", y: 104 },
  { kind: "text", y: 122, width: 104 },
  { kind: "equation", y: 138 },
  { kind: "text", y: 156, width: 88 },
  { kind: "equation", y: 172 },
];

/**
 * The topics into which the {@link WorksheetAggregation} groups students'
 * comments, in order from top to bottom, each with the index of the line in
 * {@link WORKSHEET_LINES} that its students highlight.
 */
const AGGREGATION_TOPICS = [
  {
    name: "Forming equations",
    theme: "Unsure where coefficients come from",
    lineIndex: 4,
  },
  {
    name: "Reading relationships",
    theme: "Unsure what each variable counts",
    lineIndex: 2,
  },
  {
    name: "Substitution",
    theme: "Unsure why substituting is allowed",
    lineIndex: 6,
  },
  {
    name: "Connecting equations",
    theme: "Unsure how the equations work together",
    lineIndex: 8,
  },
];

/**
 * The indices (in {@link AGGREGATION_TOPICS}) of the topics that each
 * student flags in their copy of the worksheet in the
 * {@link WorksheetAggregation}, in the order in which its layouts list
 * said copies. Each student highlights one line per topic.
 */
// Tuned so that the topics' student counts are 3, 2, 2, and 1
const COPY_TOPIC_INDICES = [
  [0, 2],
  [0, 1],
  [0, 3],
  [1, 2],
];

/**
 * The comment markers in the {@link WorksheetAggregation}, each with the
 * index of the copy of the worksheet in which it starts out, the index of
 * its topic (in {@link AGGREGATION_TOPICS}), and the index of its slot in
 * the row of said topic.
 */
const AGGREGATION_MARKERS = (() => {
  const numFilledSlots = AGGREGATION_TOPICS.map(() => 0);
  return COPY_TOPIC_INDICES.flatMap((topicIndices, copyIndex) =>
    topicIndices.map((topicIndex) => ({
      copyIndex,
      topicIndex,
      slotIndex: numFilledSlots[topicIndex]++,
    })),
  );
})();

/**
 * The number of students who flag each of the {@link AGGREGATION_TOPICS},
 * in the same order.
 */
const TOPIC_STUDENT_COUNTS = AGGREGATION_TOPICS.map(
  (_, topicIndex) =>
    COPY_TOPIC_INDICES.filter((topicIndices) =>
      topicIndices.includes(topicIndex),
    ).length,
);

/**
 * The horizontal distance, in SVG units, between the centers
 * of adjacent comment markers in a topic's row in the
 * {@link WorksheetAggregation} (and between its edge and the first).
 */
const MARKER_SLOT_GAP = 18;

/**
 * The delay, in seconds, between the arrivals of the comment markers of
 * adjacent topics in the {@link WorksheetAggregation}. See `--stagger`
 * in `illustrations.module.css` for its upper limit.
 */
const TOPIC_STAGGER = 0.2;

/**
 * The geometry, in SVG units, of one of the
 * {@link WorksheetAggregation}'s layouts.
 */
type AggregationLayout = {
  /**
   * The width of the `viewBox` of this {@link AggregationLayout}.
   */
  width: number;

  /**
   * The height of the `viewBox` of this {@link AggregationLayout}.
   */
  height: number;

  /**
   * The top-left corner and scale (relative to a full-size worksheet) of
   * each copy of the worksheet while fanned out, in order from left to
   * right (and, if they span multiple rows, from top to bottom).
   */
  fannedWorksheets: { x: number; y: number; scale: number }[];

  /**
   * The top-left corner of the (full-size) merged worksheet.
   */
  mergedWorksheet: { x: number; y: number };

  /**
   * The top-left corner and width of the panel of topics, the height
   * of and gap between its rows, and the font sizes of each topic's
   * name (and student count) and theme.
   */
  panel: {
    x: number;
    y: number;
    width: number;
    rowHeight: number;
    rowGap: number;
    nameSize: number;
    themeSize: number;
  };
};

/**
 * The layout of the {@link WorksheetAggregation} in wide containers,
 * which lays the panel of topics beside the merged worksheet.
 */
const WIDE_AGGREGATION_LAYOUT: AggregationLayout = {
  width: 608,
  height: 207,
  fannedWorksheets: [1, 154.5, 308, 461.5].map((x) => ({
    x,
    y: 23.5,
    scale: 0.86,
  })),
  // Centers the worksheet and the panel as a pair
  mergedWorksheet: { x: 32, y: 6 },
  // Exactly as tall as the worksheet
  panel: {
    x: 218,
    y: 6,
    width: 358,
    rowHeight: 45,
    rowGap: 5,
    nameSize: 12.5,
    themeSize: 10.75,
  },
};

/**
 * The layout of the {@link WorksheetAggregation} in narrow containers,
 * which stacks the panel of topics below the merged worksheet.
 */
const NARROW_AGGREGATION_LAYOUT: AggregationLayout = {
  width: 360,
  height: 450,
  // A 2x2 grid that fills the space that the final state will occupy
  fannedWorksheets: [12, 238].flatMap((y) =>
    [2, 185].map((x) => ({ x, y, scale: 1.03 })),
  ),
  mergedWorksheet: { x: 100, y: 8 },
  panel: {
    x: 2,
    y: 216,
    width: 356,
    rowHeight: 53,
    rowGap: 7,
    nameSize: 15,
    themeSize: 13,
  },
};

/**
 * The layout of the {@link WorksheetAggregationCover}, which crops
 * {@link WIDE_AGGREGATION_LAYOUT} to the merged worksheet and the panel
 * of topics. Its `fannedWorksheets` go unused, since the scene is still.
 */
const COVER_AGGREGATION_LAYOUT: AggregationLayout = {
  ...WIDE_AGGREGATION_LAYOUT,
  width: 546,
  height: 197,
  // Leaves 1 unit on every side for the outlines
  mergedWorksheet: { x: 1, y: 1 },
  panel: { ...WIDE_AGGREGATION_LAYOUT.panel, x: 187, y: 1 },
};

/**
 * The path of a comment marker in the {@link WorksheetAggregation}: a
 * speech bubble about 12 SVG units wide whose body is centered on (0, 0).
 */
const COMMENT_MARKER_PATH =
  "M-4 -5h8a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-3.5l-3 3v-3h-1.5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z";

/**
 * Renders a full-size worksheet, with its top-left corner at (0, 0): a sheet
 * of paper, a short title bar, and the {@link WORKSHEET_LINES}.
 */
const Worksheet = () => (
  <>
    <rect
      width={WORKSHEET_WIDTH}
      height={WORKSHEET_HEIGHT}
      rx={6}
      strokeWidth={1.5}
      className="fill-base-200 stroke-base-content/15"
    />
    <rect
      x={LINE_INSET}
      y={14}
      width={70}
      height={9}
      rx={2}
      className="fill-base-content/45"
    />
    <g className="fill-base-content/25">
      {WORKSHEET_LINES.map((line) =>
        line.kind === "text" ? (
          <rect
            key={line.y}
            x={LINE_INSET}
            y={line.y - 2.5}
            width={line.width}
            height={5}
            rx={2.5}
          />
        ) : (
          // A term on either side of an equals sign
          <g key={line.y} transform={`translate(${LINE_INSET} ${line.y})`}>
            <rect y={-3} width={24} height={6} rx={2} />
            <rect x={30} y={-3.5} width={9} height={2} rx={1} />
            <rect x={30} y={1.5} width={9} height={2} rx={1} />
            <rect x={45} y={-3} width={EQUATION_WIDTH - 45} height={6} rx={2} />
          </g>
        ),
      )}
    </g>
  </>
);

/**
 * Renders the {@link WorksheetAggregation} in the specified layout as
 * an `<svg>`, whose static styles depict its final state and whose
 * animations are defined in `illustrations.module.css`. If `still`,
 * it isn't animated and thus only ever shows its final state.
 */
const AggregationScene = ({
  layout: { width, height, fannedWorksheets, mergedWorksheet, panel },
  still = false,
  className,
}: {
  layout: AggregationLayout;
  still?: boolean;
  className?: string;
}) => {
  // Maps each copy from where it's drawn (as the merged
  // worksheet) to where it's fanned out (see the CSS module)
  const fanStyles = fannedWorksheets.map(
    ({ x, y, scale }) =>
      ({
        "--fan-x": `${x - scale * mergedWorksheet.x}px`,
        "--fan-y": `${y - scale * mergedWorksheet.y}px`,
        "--fan-scale": scale,
      }) as CSSProperties,
  );
  const getRowTop = (topicIndex: number) =>
    panel.y + topicIndex * (panel.rowHeight + panel.rowGap);
  const textX =
    panel.x + (Math.max(...TOPIC_STUDENT_COUNTS) + 1) * MARKER_SLOT_GAP;

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${width} ${height}`}
      // Aligns the scene with the left edge of any box that's too wide for it
      preserveAspectRatio="xMinYMid"
      data-still={still || undefined}
      className={twMerge(styles.scene, "w-full", className)}
    >
      {/* Topic cards */}
      {AGGREGATION_TOPICS.map(({ name }, i) => (
        <rect
          key={name}
          x={panel.x}
          y={getRowTop(i)}
          width={panel.width}
          height={panel.rowHeight}
          rx={8}
          className={`${styles.card} fill-base-200 stroke-base-content/10`}
        />
      ))}

      {/* Copies of the worksheet, each tagged with its student */}
      {COPY_TOPIC_INDICES.map((_, i) => (
        <g key={i} className={styles.converge} style={fanStyles[i]}>
          <g transform={`translate(${mergedWorksheet.x} ${mergedWorksheet.y})`}>
            {/* Only one copy's paper remains once they've merged */}
            <g className={i > 0 ? styles.extraPaper : undefined}>
              <Worksheet />
            </g>
            <g className={styles.avatar}>
              <AvatarGlyph
                cx={WORKSHEET_WIDTH - 4}
                cy={4}
                radius={12}
                className="fill-base-300 stroke-base-100 stroke-2"
                glyphClassName="fill-base-content/50"
              />
            </g>
          </g>
        </g>
      ))}

      {/* Highlights, layered above every copy's paper so that
            they compound wherever they overlap after merging */}
      {COPY_TOPIC_INDICES.map((topicIndices, i) => (
        <g key={i} className={styles.converge} style={fanStyles[i]}>
          {topicIndices.map((topicIndex) => (
            <rect
              key={topicIndex}
              x={mergedWorksheet.x + LINE_INSET - 4}
              y={
                mergedWorksheet.y +
                WORKSHEET_LINES[AGGREGATION_TOPICS[topicIndex].lineIndex].y -
                7
              }
              width={EQUATION_WIDTH + 8}
              height={14}
              rx={3}
              className="fill-primary/35"
            />
          ))}
        </g>
      ))}

      {/* Topic labels */}
      {AGGREGATION_TOPICS.map(({ name, theme }, i) => {
        const rowMiddle = getRowTop(i) + panel.rowHeight / 2;
        const count = TOPIC_STUDENT_COUNTS[i];
        return (
          <g
            key={name}
            className={styles.topic}
            style={{ "--stagger": `${i * TOPIC_STAGGER}s` } as CSSProperties}
          >
            <text
              x={textX}
              y={rowMiddle - 3}
              fontSize={panel.nameSize}
              className="fill-base-content/60"
            >
              <tspan className="fill-base-content font-bold">{name}</tspan>
              {` · ${count} student${count === 1 ? "" : "s"}`}
            </text>
            <text
              x={textX}
              y={rowMiddle + panel.themeSize + 1}
              fontSize={panel.themeSize}
              className="fill-base-content/60"
            >
              {theme}
            </text>
          </g>
        );
      })}

      {/* Comment markers, which travel with their copies until they fly
            from the merged worksheet's margin to their topics' rows */}
      {AGGREGATION_MARKERS.map(({ copyIndex, topicIndex, slotIndex }) => {
        const slotX = panel.x + (slotIndex + 1) * MARKER_SLOT_GAP;
        const slotY = getRowTop(topicIndex) + panel.rowHeight / 2;
        const marginY =
          mergedWorksheet.y +
          WORKSHEET_LINES[AGGREGATION_TOPICS[topicIndex].lineIndex].y;
        return (
          <g
            key={`${copyIndex} ${topicIndex}`}
            className={styles.converge}
            style={fanStyles[copyIndex]}
          >
            <g
              className={styles.fly}
              style={
                {
                  "--fly-x": `${mergedWorksheet.x + MARGIN_MARKER_X - slotX}px`,
                  "--fly-y": `${marginY - slotY}px`,
                  "--stagger": `${topicIndex * TOPIC_STAGGER}s`,
                } as CSSProperties
              }
            >
              <path
                d={COMMENT_MARKER_PATH}
                transform={`translate(${slotX} ${slotY})`}
                className="fill-secondary"
              />
            </g>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Renders a looping animation of how Support Squared turns students'
 * private questions into one actionable picture for their teacher. Four
 * copies of an abstract math worksheet, each tagged with a faceless avatar
 * and bearing highlights and comment markers, slide together into a single
 * worksheet whose overlapping highlights compound into a heatmap. The
 * comment markers then fly into a panel of topics, each of which states its
 * name, its student count, and a one-line theme. The copies are then dealt
 * back out to start the next loop.
 *
 * In wide containers, the copies start in a row, and the panel sits beside
 * the merged worksheet. In narrow ones, they start in a 2x2 grid, and the
 * panel sits below it.
 *
 * Motionless (i.e., showing only the final state) if the user
 * `prefers-reduced-motion`. Animated using CSS alone and thus
 * valid as a server component.
 *
 * Exposed to ATs as a single image.
 */
export const WorksheetAggregation = () => (
  <div
    role="img"
    aria-label={`Four students' copies of a math worksheet, each with one or two highlighted lines and comments, merge into a single worksheet on which the lines flagged by the most students are highlighted the darkest. The comments then collect into ${AGGREGATION_TOPICS.length} topics: ${AGGREGATION_TOPICS.map(({ name, theme }, i) => `${name} (${TOPIC_STUDENT_COUNTS[i]} student${TOPIC_STUDENT_COUNTS[i] === 1 ? "" : "s"}, ${theme.toLowerCase()})`).join(", ")}.`}
    className="@container"
  >
    <AggregationScene
      layout={WIDE_AGGREGATION_LAYOUT}
      className="hidden @2xl:block"
    />
    <AggregationScene
      layout={NARROW_AGGREGATION_LAYOUT}
      className="mx-auto max-w-sm @2xl:hidden"
    />
  </div>
);

/**
 * Renders a still of the final state of the {@link WorksheetAggregation},
 * in which the panel of topics sits beside the merged worksheet, to serve
 * as the cover of the case study. Scales to fit its container, against
 * whose left edge it sits.
 *
 * Note: This component is hidden from ATs, so its parent is responsible
 * for supplying an `aria-label` label if one is necessary.
 */
export const WorksheetAggregationCover = () => (
  <AggregationScene
    layout={COVER_AGGREGATION_LAYOUT}
    still
    className="h-full"
  />
);

/**
 * What each student in the {@link ClassroomParticipation} is doing:
 * asking the teacher something (with or without a raised hand),
 * silently wondering about something, whispering to the student
 * beside them, or staying quiet.
 */
type Activity =
  "asking" | "asking-with-hand" | "wondering" | "whispering" | "quiet";

/**
 * The things that students in the {@link ClassroomParticipation}
 * have on the table in front of them.
 */
enum Material {
  Calculator = "calculator",
  Laptop = "laptop",
  Notebook = "notebook",
  Pencil = "pencil",
  Worksheet = "worksheet",
}

/**
 * The drawing of each {@link Material}, in SVG units, centered on
 * the origin and oriented for a reader at the bottom of the page.
 */
const MATERIAL_GLYPHS: Record<Material, ReactNode> = {
  [Material.Calculator]: (
    <>
      <rect
        x={-3.5}
        y={-5.5}
        width={7}
        height={11}
        rx={1.25}
        className="fill-base-content/20"
      />
      <rect
        x={-2}
        y={-4}
        width={4}
        height={2.5}
        className="fill-base-content/30"
      />
    </>
  ),
  [Material.Laptop]: (
    <>
      <rect
        x={-11}
        y={-8}
        width={22}
        height={3}
        rx={1}
        className="fill-base-content/35"
      />
      <rect
        x={-11}
        y={-4.5}
        width={22}
        height={13}
        rx={1.5}
        className="fill-base-content/15"
      />
      <rect
        x={-8.5}
        y={-2.5}
        width={17}
        height={5}
        rx={0.5}
        className="fill-base-content/15"
      />
    </>
  ),
  [Material.Notebook]: (
    <>
      <rect
        x={-12}
        y={-8}
        width={24}
        height={16}
        rx={1.5}
        className="fill-base-content/15"
      />
      <path d="M0 -8V8" className="stroke-base-content/35" />
      <path
        d="M-9.5 -4h7M-9.5 -1h7M-9.5 2h5M2.5 -4h7M2.5 -1h4"
        strokeWidth={0.75}
        className="stroke-base-content/25"
      />
    </>
  ),
  [Material.Pencil]: (
    <path
      d="M0 -5.5V5.5"
      strokeWidth={1.5}
      strokeLinecap="round"
      className="stroke-base-content/40"
    />
  ),
  [Material.Worksheet]: (
    <>
      {/* Hides whatever the translucent worksheet overlaps */}
      <rect
        x={-8.25}
        y={-10.25}
        width={16.5}
        height={20.5}
        rx={1.75}
        className="fill-base-200"
      />
      <rect
        x={-7.5}
        y={-9.5}
        width={15}
        height={19}
        rx={1}
        className="fill-base-content/10"
      />
      <path
        d="M-5 -6h6M-5 -2.5h10M-5 1h10M-5 4.5h7"
        strokeWidth={0.75}
        className="stroke-base-content/25"
      />
    </>
  ),
};

/**
 * The students in the {@link ClassroomParticipation}, each with their
 * position, in SVG units, the clockwise rotation, in degrees, that faces them
 * toward the table (where 0 faces up), and their {@link Material}s.
 *
 * The materials' offsets and rotations are relative to the
 * student's own, such that a negative `y` is in front of them.
 */
// Clockwise from the top left corner. Whispering students must be consecutive.
// Where students sit shouldn't correlate with how talkative they are
const CLASSROOM_STUDENTS: {
  activity: Activity;
  x: number;
  y: number;
  rotation: number;
  materials: { kind: Material; x: number; y: number; rotation: number }[];
}[] = [
  // Top left corner
  {
    activity: "wondering",
    x: 123,
    y: 63,
    rotation: 135,
    materials: [{ kind: Material.Worksheet, x: 0, y: -42, rotation: 12 }],
  },

  // Top side
  {
    activity: "asking-with-hand",
    x: 184,
    y: 56,
    rotation: 180,
    materials: [
      { kind: Material.Notebook, x: 2, y: -34, rotation: -7 },
      { kind: Material.Pencil, x: -15, y: -36, rotation: 24 },
    ],
  },
  {
    activity: "quiet",
    x: 244,
    y: 56,
    rotation: 180,
    materials: [
      { kind: Material.Worksheet, x: -3, y: -37, rotation: 16 },
      { kind: Material.Worksheet, x: 3, y: -35, rotation: -5 },
    ],
  },
  {
    activity: "whispering",
    x: 309,
    y: 56,
    rotation: 180,
    materials: [
      { kind: Material.Worksheet, x: 2, y: -35, rotation: 4 },
      { kind: Material.Calculator, x: 16, y: -31, rotation: -14 },
    ],
  },
  {
    activity: "whispering",
    x: 360,
    y: 56,
    rotation: 180,
    materials: [{ kind: Material.Laptop, x: 1, y: -34, rotation: 5 }],
  },

  // Top right corner
  {
    activity: "asking",
    x: 425,
    y: 63,
    rotation: 225,
    materials: [
      { kind: Material.Worksheet, x: -1, y: -42, rotation: -20 },
      { kind: Material.Pencil, x: 13, y: -44, rotation: -8 },
    ],
  },

  // Right side
  {
    activity: "quiet",
    x: 430,
    y: 116,
    rotation: 270,
    materials: [
      { kind: Material.Worksheet, x: -1, y: -35, rotation: 7 },
      { kind: Material.Pencil, x: -14, y: -34, rotation: 12 },
    ],
  },
  {
    activity: "wondering",
    x: 430,
    y: 156,
    rotation: 270,
    materials: [
      { kind: Material.Worksheet, x: 1, y: -36, rotation: -9 },
      { kind: Material.Calculator, x: 3, y: -53, rotation: 18 },
    ],
  },

  // Bottom right corner
  {
    activity: "quiet",
    x: 425,
    y: 209,
    rotation: 315,
    materials: [{ kind: Material.Notebook, x: 0, y: -44, rotation: 37 }],
  },

  // Bottom side
  {
    activity: "wondering",
    x: 364,
    y: 216,
    rotation: 0,
    materials: [
      { kind: Material.Worksheet, x: -6, y: -35, rotation: -12 },
      { kind: Material.Pencil, x: 7, y: -33, rotation: 18 },
    ],
  },
  {
    activity: "asking-with-hand",
    x: 304,
    y: 216,
    rotation: 0,
    materials: [{ kind: Material.Laptop, x: -2, y: -36, rotation: -4 }],
  },
  {
    activity: "quiet",
    x: 244,
    y: 216,
    rotation: 0,
    materials: [
      { kind: Material.Notebook, x: 3, y: -34, rotation: 9 },
      { kind: Material.Worksheet, x: -14, y: -42, rotation: -15 },
    ],
  },
  {
    activity: "wondering",
    x: 184,
    y: 216,
    rotation: 0,
    materials: [
      { kind: Material.Worksheet, x: 0, y: -35, rotation: 6 },
      { kind: Material.Calculator, x: -14, y: -32, rotation: -8 },
      { kind: Material.Pencil, x: 13, y: -36, rotation: -30 },
    ],
  },

  // Bottom left corner
  {
    activity: "quiet",
    x: 123,
    y: 209,
    rotation: 45,
    materials: [{ kind: Material.Worksheet, x: -2, y: -42, rotation: -25 }],
  },
];

/**
 * The center, in SVG units, of the table in the {@link ClassroomParticipation},
 * away from which the students' speech and thought bubbles extend.
 */
const TABLE_CENTER = { x: 274, y: 136 };

/**
 * Renders a top-down plan of a classroom in which a teacher stands in front of
 * a whiteboard on the left, facing fourteen students who sit around one large
 * table that is strewn with their worksheets and other materials. A few
 * students, scattered around the table, talk to the teacher in neutral gray
 * speech bubbles, some with raised hands (shown as badges on their avatars),
 * while the rest stay quiet: a few wonder about something in thought bubbles
 * that hold a "?" (highlighted in the primary color), and one pair sits close
 * together, whispering in a dotted bubble.
 *
 * Exposed to ATs as a single image.
 */
export const ClassroomParticipation = () => (
  <svg
    role="img"
    aria-label="A top-down plan of a classroom in which a teacher stands in front of a whiteboard, facing fourteen students seated around one large table strewn with worksheets, notebooks, and laptops. Three students, scattered around the table, talk to the teacher, two of them with raised hands. Of the rest, four silently wonder about something, two who sit close together whisper to each other, and five stay quiet."
    viewBox="0 0 480 272"
    className="w-full"
  >
    {/* Whiteboard */}
    <rect
      x={10}
      y={61}
      width={7}
      height={150}
      rx={3.5}
      className="fill-base-content/20"
    />
    <AvatarGlyph
      cx={50}
      cy={TABLE_CENTER.y}
      radius={17}
      className="fill-base-300 stroke-base-content/40 stroke-[1.5]"
      glyphClassName="fill-base-content/60"
    />

    {/* Table */}
    <rect
      x={TABLE_CENTER.x - 136}
      y={TABLE_CENTER.y - 60}
      width={272}
      height={120}
      rx={10}
      className="fill-base-200 stroke-base-content/15"
    />

    {CLASSROOM_STUDENTS.map(({ activity, x, y, rotation, materials }, i) => {
      const outwardX = x < TABLE_CENTER.x ? -1 : 1;
      const outwardY = y < TABLE_CENTER.y ? -1 : 1;
      const nextStudent = CLASSROOM_STUDENTS[i + 1];

      return (
        <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
          <g transform={`rotate(${rotation})`}>
            {materials.map((material) => (
              <g
                key={`${material.kind} ${material.x} ${material.y}`}
                transform={`translate(${material.x} ${material.y}) rotate(${material.rotation})`}
              >
                {MATERIAL_GLYPHS[material.kind]}
              </g>
            ))}
          </g>
          <AvatarGlyph
            cx={0}
            cy={0}
            radius={13}
            className="fill-base-content/15"
            glyphClassName="fill-base-content/40"
          />
          {activity.startsWith("asking") && (
            // Flipped below the table so that the tail points at the student
            <g
              transform={`translate(0 ${outwardY * 34}) scale(1 ${-outwardY})`}
            >
              <path
                d="M-17 -10h34a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4h-13l-4 6-4-6h-13a4 4 0 0 1-4-4v-12a4 4 0 0 1 4-4z"
                className="fill-base-content/15"
              />
              <g className="fill-base-content/50">
                <circle cx={-7} r={2} />
                <circle r={2} />
                <circle cx={7} r={2} />
              </g>
            </g>
          )}
          {activity === "asking-with-hand" && (
            <g transform="translate(16 -8)">
              {/* Separates the badge from the translucent avatar */}
              <circle r={11} className="fill-base-100" />
              <circle r={9.5} className="fill-base-content/30" />
              <Hand
                x={-6.5}
                y={-6.5}
                width={13}
                height={13}
                strokeWidth={2.25}
                className="text-base-content"
              />
            </g>
          )}
          {activity === "wondering" && (
            <>
              <g
                transform={`scale(${outwardX} ${outwardY})`}
                className="fill-primary"
              >
                <circle cx={14} cy={6} r={1.75} />
                <circle cx={19} cy={11} r={2.5} />
                <circle cx={29} cy={20} r={11} />
              </g>
              <text
                x={outwardX * 29}
                y={outwardY * 20 + 4.5}
                fontSize={14}
                textAnchor="middle"
                className="fill-primary-content font-bold"
              >
                ?
              </text>
            </>
          )}
          {activity === "whispering" &&
            nextStudent?.activity === "whispering" && (
              // Centered between the pair's heads
              <g transform={`translate(${(nextStudent.x - x) / 2} 0)`}>
                <ellipse
                  rx={11}
                  ry={7}
                  strokeWidth={1.25}
                  strokeDasharray="1.5 2.5"
                  strokeLinecap="round"
                  className="fill-none stroke-base-content/60"
                />
                <g className="fill-base-content/50">
                  <circle cx={-4} r={1.1} />
                  <circle r={1.1} />
                  <circle cx={4} r={1.1} />
                </g>
              </g>
            )}
        </g>
      );
    })}
  </svg>
);

/**
 * The steps that every student in the {@link QuestionJourney} takes, in order
 * from first to last, each with the classes that position its label.
 */
const JOURNEY_STEPS = [
  { label: "Get stuck", className: "top-[86.5%] left-[4%]" },
  { label: "Work out a question", className: "top-[60.5%] left-[32%] w-[22%]" },
  { label: "Look around", className: "right-[45%] bottom-[64.5%]" },
];

/**
 * The endings of the {@link QuestionJourney}, in order from top to bottom, each
 * with the audience that leads to it, what students do in front of said
 * audience, and the classes that position the label of each.
 */
const JOURNEY_ENDINGS = [
  {
    audience: "Alone with Blain",
    action: "Ask",
    audienceClassName: "bottom-[92%] w-[34%]",
    actionClassName: "top-[27%]",
  },
  {
    audience: `In front${NO_BREAK_SPACE}of classmates`,
    action: "Stay quiet",
    // Narrow enough to wrap before it reaches the line on small screens
    audienceClassName: "bottom-[29%] w-[29%]",
    actionClassName: "top-[88.5%]",
  },
];

/**
 * Renders students' willingness to ask a question as a line that climbs from
 * left to right through the {@link JOURNEY_STEPS} and then forks into the
 * {@link JOURNEY_ENDINGS}. One branch keeps climbing (in the primary color)
 * to an avatar of their teacher, and the other falls (in gray) to a cluster
 * of avatars of their classmates. A "?" marks the fork, and an arrow along
 * the left edge states what the line's height stands for.
 *
 * Exposed to ATs as a single image.
 */
export const QuestionJourney = () => (
  <div
    role="img"
    aria-label="A line that depicts students' willingness to ask. It climbs as they get stuck and work out a question, then forks when they look around. Alone with Blain, it keeps climbing, and they ask. In front of classmates, it falls, and they stay quiet."
    className="relative aspect-576/356 w-full"
  >
    <svg viewBox="0 0 576 356" className="absolute inset-0 size-full">
      {/* Vertical axis */}
      <path
        d="M12 338V26M7 33l5-8l5 8"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fill-none stroke-base-content/30"
      />

      {/* The falling branch comes first so that the
          rest of the line covers the start of it */}
      <g strokeWidth={3.5} strokeLinecap="round" className="fill-none">
        <path
          d="M300 156C368 156 358 288 466 288"
          className="stroke-base-content/45"
        />
        <path
          d="M52 288C94 288 114 218 172 206S254 156 300 156C368 156 368 62 466 62"
          className="stroke-primary"
        />
      </g>

      {/* Steps */}
      <g strokeWidth={3.5} className="fill-base-100 stroke-primary">
        <circle cx={52} cy={288} r={7} />
        <circle cx={172} cy={206} r={7} />
      </g>
      <circle cx={300} cy={156} r={17} className="fill-primary" />
      <text
        x={300}
        y={163.5}
        fontSize={21.5}
        textAnchor="middle"
        className="fill-primary-content font-bold"
      >
        ?
      </text>

      {/* Audiences */}
      <AvatarGlyph
        cx={492}
        cy={62}
        radius={26}
        className="fill-base-300 stroke-base-content/40 stroke-[0.8]"
        glyphClassName="fill-base-content/60"
      />
      {[
        { x: 476, y: 288, radius: 17 },
        { x: 508, y: 288, radius: 17 },
        { x: 492, y: 282, radius: 19 },
      ].map(({ x, y, radius }) => (
        <g key={x}>
          {/* Separates the translucent avatar from whatever it overlaps */}
          <circle cx={x} cy={y} r={radius + 2.5} className="fill-base-100" />
          <AvatarGlyph
            cx={x}
            cy={y}
            radius={radius}
            className="fill-base-content/15"
            glyphClassName="fill-base-content/50"
          />
        </g>
      ))}
    </svg>

    <span className="absolute top-[5%] left-[4%] text-xs text-base-content/60 sm:text-sm">
      Willingness to ask
    </span>

    {JOURNEY_STEPS.map(({ label, className }) => (
      <span
        key={label}
        className={twMerge(
          "absolute text-xs font-semibold text-balance text-base-content/85 sm:text-sm",
          className,
        )}
      >
        {label}
      </span>
    ))}

    {JOURNEY_ENDINGS.map(
      ({ audience, action, audienceClassName, actionClassName }) => (
        // Centered on the avatar(s) of the audience
        <div key={action} className="text-center">
          <span
            className={twMerge(
              "absolute left-[85.4%] -translate-x-1/2 text-xs text-balance text-base-content/60 sm:text-sm",
              audienceClassName,
            )}
          >
            {audience}
          </span>
          <span
            className={twMerge(
              "absolute left-[85.4%] -translate-x-1/2 text-sm font-bold whitespace-nowrap sm:text-base",
              actionClassName,
            )}
          >
            {action}
          </span>
        </div>
      ),
    )}
  </div>
);

/**
 * The corners of the {@link IronTriangle}, each with its quality, a gloss on
 * said quality, and the classes that position its label.
 */
const TRIANGLE_CORNERS = [
  {
    quality: "Anonymity",
    gloss: "Ensures nobody knows who asked",
    className: "bottom-[79%] left-1/2 w-1/2 -translate-x-1/2",
  },
  {
    quality: "Granularity",
    gloss: "Identifies exactly what is confusing",
    className: "top-[73%] left-[20%] w-[36%] -translate-x-1/2",
  },
  {
    quality: "Efficiency",
    gloss: "Gets from confusion to clarity quickly",
    className: "top-[73%] left-[80%] w-[36%] -translate-x-1/2",
  },
];

/**
 * The edges of the {@link IronTriangle}, each with the familiar approach that
 * achieves the qualities at its ends, the quality that it gives up, and the
 * classes that position its label.
 */
const TRIANGLE_EDGES = [
  {
    approach: "Ask out loud",
    sacrifice: "Anonymity",
    className: "top-[71%] left-1/2 w-[24%] -translate-x-1/2",
  },
  {
    approach: "Heads down, hands up",
    sacrifice: "Granularity",
    className: "top-[46.5%] left-[67%] w-[31%] -translate-y-1/2 text-start",
  },
  {
    approach: "Question box",
    sacrifice: "Efficiency",
    className: "top-[46.5%] right-[67%] w-[31%] -translate-y-1/2 text-end",
  },
];

/**
 * Renders the trade-offs involved in designing for anonymity as an
 * equilateral triangle whose corners are labeled with three desirable
 * qualities (each with a gloss) and whose edges are labeled with familiar
 * approaches that achieve the qualities at their ends, along with the
 * quality that each approach gives up (struck through). A dashed circle in
 * the primary color, labeled "What students want," sits in the middle.
 *
 * Exposed to ATs as a single image.
 */
export const IronTriangle = () => (
  <div
    role="img"
    aria-label={`A triangle whose corners are labeled ${TRIANGLE_CORNERS.map(({ quality, gloss }) => `${quality} (${gloss.toLowerCase()})`).join(", ")}. Along each edge is an approach that achieves the qualities at its ends but gives up the third: ${TRIANGLE_EDGES.map(({ approach, sacrifice }) => `${approach} gives up ${sacrifice.toLowerCase()}`).join(", ")}. In the middle, a circle marks what students want: all three at once.`}
    className="relative mx-auto aspect-square w-full max-w-lg"
  >
    {/* Square like the container, so its units are percentages that the
        labels' classes share. Corners: (50, 24), (24, 69), and (76, 69). */}
    <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
      <polygon
        points="50,24 24,69 76,69"
        strokeWidth={2}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="fill-base-200 stroke-base-content/30"
      />
      {/* Inscribed in the triangle, at 85% of its inradius */}
      <circle
        cx={50}
        cy={54}
        r={12.75}
        strokeWidth={2}
        strokeDasharray="5 4"
        vectorEffect="non-scaling-stroke"
        className="fill-primary/10 stroke-primary"
      />
      <g className="fill-base-content/50">
        <circle cx={50} cy={24} r={1.25} />
        <circle cx={24} cy={69} r={1.25} />
        <circle cx={76} cy={69} r={1.25} />
      </g>
    </svg>

    <p className="absolute top-[54%] left-1/2 w-[20%] -translate-1/2 text-center text-xs leading-tight font-bold text-primary sm:text-sm">
      What students want
    </p>

    {TRIANGLE_CORNERS.map(({ quality, gloss, className }) => (
      <div
        key={quality}
        className={twMerge("absolute flex flex-col text-center", className)}
      >
        <span className="text-sm font-bold sm:text-base">{quality}</span>
        <span className="text-xs text-balance text-base-content/60 sm:text-sm">
          {gloss}
        </span>
      </div>
    ))}

    {TRIANGLE_EDGES.map(({ approach, sacrifice, className }) => (
      <div
        key={approach}
        className={twMerge("absolute flex flex-col text-center", className)}
      >
        <span className="text-xs leading-tight font-semibold text-balance text-base-content/85 sm:text-sm">
          {approach}
        </span>
        <span className="text-xs text-base-content/40 line-through">
          {sacrifice}
        </span>
      </div>
    ))}
  </div>
);

/**
 * The classes that color the meetings (and the avatars in them) about
 * each of the four questions in the {@link SchedulingCalendar}.
 */
const QUESTION_CLASS_NAMES: { meeting: string; avatar: string }[] = [
  {
    meeting: "border-sky-400/60 bg-sky-400/15",
    avatar: "bg-sky-400 text-sky-950",
  },
  {
    meeting: "border-rose-400/60 bg-rose-400/15",
    avatar: "bg-rose-400 text-rose-950",
  },
  {
    meeting: "border-emerald-400/60 bg-emerald-400/15",
    avatar: "bg-emerald-400 text-emerald-950",
  },
  {
    meeting: "border-violet-400/60 bg-violet-400/15",
    avatar: "bg-violet-400 text-violet-950",
  },
];

/**
 * The labels of the five time slots in the {@link SchedulingCalendar},
 * in order from left to right.
 */
const TIME_SLOTS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

/**
 * A way for a teacher to schedule meetings with
 * students in the {@link SchedulingCalendar}.
 */
type CalendarView = {
  /**
   * The value of the radio button that selects this {@link CalendarView}.
   */
  value: string;

  /**
   * The label of said radio button.
   */
  label: string;

  /**
   * A text alternative to the drawing of this {@link CalendarView}.
   */
  description: string;

  /**
   * The meetings in each of the {@link TIME_SLOTS} (at most two), in order
   * from top to bottom, as the indices of the questions that they're about.
   * Empty for an open slot.
   */
  slots: number[][];

  /**
   * The note beneath the {@link TIME_SLOTS}.
   */
  note: string;

  /**
   * Classes for the drawing of this {@link CalendarView}, which
   * hide it while the other {@link CalendarView} is selected.
   */
  className: string;

  /**
   * Classes that position the `note`.
   */
  noteClassName: string;
};

/**
 * The {@link CalendarView} in which each student has a meeting of their own.
 */
const SOLO_VIEW: CalendarView = {
  value: "solo",
  label: "One at a time",
  description:
    "One at a time: ten one-on-one meetings about the same four questions fill every slot from Monday to Friday, and three students are still waiting.",
  slots: [
    [0, 1],
    [2, 3],
    [0, 1],
    [2, 0],
    [3, 1],
  ],
  note: "Still waiting",
  className:
    "group-has-[[value=grouped]:checked]/calendar:invisible group-has-[[value=grouped]:checked]/calendar:opacity-0",
  // Ends just before the first of the students who are still waiting
  noteClassName: "pl-4 sm:w-1/2 sm:pr-14 sm:pl-0 sm:text-right",
};

/**
 * The {@link CalendarView} in which students
 * with the same question share a meeting.
 */
const GROUPED_VIEW: CalendarView = {
  value: "grouped",
  label: "Grouped by question",
  description:
    "Grouped by question: four group meetings, one per question, see all thirteen students on Monday and Tuesday, leaving Wednesday through Friday open.",
  slots: [[0, 1], [2, 3], [], [], []],
  note: "No one left waiting",
  className:
    "group-has-[[value=solo]:checked]/calendar:invisible group-has-[[value=solo]:checked]/calendar:opacity-0",
  noteClassName: "w-full text-center",
};

/**
 * The indices of the questions of the students who
 * are still waiting in the {@link SOLO_VIEW}.
 */
const WAITING_QUESTION_INDICES = [0, 2, 3];

/**
 * Computes the center of a meeting in the {@link SchedulingCalendar}.
 * @param slotIndex the index of the meeting's slot in {@link TIME_SLOTS}
 * @param rowIndex 0 for the top meeting in said slot, 1 for the bottom one
 * @returns the center, as CSS lengths from the top left corner of the slots
 */
const getMeetingCenter = (
  slotIndex: number,
  rowIndex: number,
): { x: string; y: string } => ({
  x: `(100cqw + var(--slot-gap)) * ${(slotIndex + 0.5) / TIME_SLOTS.length} - var(--slot-gap) / 2`,
  // A slot's border and padding (5px) exceed half of the gap
  // between its meetings (2px), which nudges them inward
  y:
    rowIndex === 0
      ? "var(--slot-height) * 0.25 + 1.5px"
      : "var(--slot-height) * 0.75 - 1.5px",
});

/**
 * The students in the {@link SOLO_VIEW}, each with the index of
 * their question and their position, as CSS lengths from the top
 * left corner of the slots.
 */
const SOLO_STUDENTS = [
  ...SOLO_VIEW.slots.flatMap((questionIndices, slotIndex) =>
    questionIndices.map((questionIndex, rowIndex) => ({
      questionIndex,
      ...getMeetingCenter(slotIndex, rowIndex),
    })),
  ),
  ...WAITING_QUESTION_INDICES.map((questionIndex, i) => ({
    questionIndex,
    x: `var(--waiting-x) + var(--student-pitch) * ${i}`,
    // The gap above the note plus half of the note's height
    y: "var(--slot-height) + 2.625rem",
  })),
];

/**
 * The students in the {@link SchedulingCalendar}, each with the index of their
 * question and the CSS variables that hold their positions in the
 * {@link SOLO_VIEW} (`--solo-*`) and in the {@link GROUPED_VIEW}, where a
 * meeting's students stand in a single row (`--row-*`) or, on narrow
 * viewports, in rows of two (`--pair-*`).
 */
const CALENDAR_STUDENTS = GROUPED_VIEW.slots.flatMap(
  (questionIndices, slotIndex) =>
    questionIndices.flatMap((questionIndex, rowIndex) => {
      const center = getMeetingCenter(slotIndex, rowIndex);
      return SOLO_STUDENTS.filter(
        (student) => student.questionIndex === questionIndex,
      ).map(({ x, y }, i, { length: numStudents }) => {
        const isAloneInPair = i % 2 === 0 && i === numStudents - 1;
        const pairColumn = isAloneInPair ? 0 : (i % 2) - 0.5;
        const pairRow =
          Math.floor(i / 2) - (Math.ceil(numStudents / 2) - 1) / 2;
        return {
          questionIndex,
          style: {
            "--solo-x": `calc(${x})`,
            "--solo-y": `calc(${y})`,
            "--row-x": `calc(${center.x} + var(--student-pitch) * ${i - (numStudents - 1) / 2})`,
            "--row-y": `calc(${center.y})`,
            "--pair-x": `calc(${center.x} + var(--student-pitch) * ${pairColumn})`,
            "--pair-y": `calc(${center.y} + var(--student-pitch) * ${pairRow})`,
          } as CSSProperties,
        };
      });
    }),
);

/**
 * Renders a weekly calendar with five time slots for meetings with students,
 * color-coded by the students' questions, beneath a pair of radio buttons
 * that switch between the {@link SOLO_VIEW} and the {@link GROUPED_VIEW}
 * (selected by default). In the former, one-on-one meetings fill every slot,
 * the same questions recur, and some students are still waiting. In the
 * latter, one group meeting per question sees every student in two slots,
 * leaving the last three open.
 *
 * When the view changes, each student moves to their new meeting, unless the
 * user `prefers-reduced-motion`, in which case the change is instant. Animated
 * using CSS alone and thus valid as a server component.
 *
 * Each view is exposed to ATs as a single image.
 */
export const SchedulingCalendar = () => (
  <div className="group/calendar flex flex-col gap-5 [--slot-gap:--spacing(1.5)] [--slot-height:--spacing(33)] sm:[--slot-gap:--spacing(2)] sm:[--slot-height:--spacing(32)]">
    <fieldset className="flex w-full gap-1 rounded-box bg-base-300 p-1 sm:w-auto sm:self-center">
      <legend className="sr-only">How Blain meets with students</legend>
      {[SOLO_VIEW, GROUPED_VIEW].map(({ value, label }) => (
        <label
          key={value}
          className="relative flex min-h-11 flex-auto cursor-pointer items-center justify-center rounded-field px-1 text-center text-sm font-bold text-balance text-base-content/75 outline-offset-2 outline-primary transition-colors duration-300 not-has-checked:hover:text-base-content has-checked:bg-primary has-checked:text-primary-content has-focus-visible:outline-2 motion-reduce:transition-none sm:px-5"
        >
          <input
            type="radio"
            name="scheduling-calendar-view"
            value={value}
            defaultChecked={value === GROUPED_VIEW.value}
            className="sr-only"
          />
          {label}
        </label>
      ))}
    </fieldset>

    <div className="flex flex-col gap-1.5">
      <div aria-hidden className="grid grid-cols-5 gap-x-(--slot-gap)">
        {TIME_SLOTS.map((slotLabel) => (
          <span
            key={slotLabel}
            className="text-center text-xs text-base-content/60"
          >
            {slotLabel}
          </span>
        ))}
      </div>

      {/* The views share one grid cell so that they cross-fade in place */}
      <div className="@container relative grid *:[grid-area:1/1]">
        {[SOLO_VIEW, GROUPED_VIEW].map(
          ({ value, description, slots, note, className, noteClassName }) => (
            <div
              key={value}
              role="img"
              aria-label={description}
              className={twMerge(
                "flex flex-col gap-4 transition-[opacity,visibility] duration-300 motion-reduce:transition-none",
                className,
              )}
            >
              <div className="grid grid-cols-5 gap-x-(--slot-gap)">
                {slots.map((questionIndices, i) => (
                  <div
                    key={TIME_SLOTS[i]}
                    className={twMerge(
                      "grid h-(--slot-height) grid-rows-2 gap-1 rounded-field border border-base-content/10 bg-base-200 p-1",
                      questionIndices.length === 0 &&
                        "place-items-center border-dashed border-base-content/20 bg-transparent",
                    )}
                  >
                    {questionIndices.length > 0 ? (
                      questionIndices.map((questionIndex) => (
                        <div
                          key={questionIndex}
                          className={twMerge(
                            "rounded-sm border",
                            QUESTION_CLASS_NAMES[questionIndex].meeting,
                          )}
                        />
                      ))
                    ) : (
                      <span className="row-span-2 text-xs text-base-content/60">
                        Open
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex h-13 items-center rounded-field border border-dashed border-base-content/20 text-sm text-base-content/70">
                <span className={noteClassName}>{note}</span>
              </div>
            </div>
          ),
        )}

        {/* Sized so that four students in a row (or two, on narrow
            viewports) fit in a meeting, however narrow the calendar is */}
        <div
          aria-hidden
          className="pointer-events-none [--student-pitch:calc(var(--student-size)*1.15)] [--student-size:min(6cqw,1.25rem)] [--waiting-x:calc(100cqw-5rem)] sm:[--student-size:min(3.6cqw,1.625rem)] sm:[--waiting-x:calc(50cqw-1.5rem)]"
        >
          {CALENDAR_STUDENTS.map(({ questionIndex, style }, i) => (
            <span
              // The students are a static sequence
              key={i}
              className={twMerge(
                "absolute top-[calc(var(--student-size)/-2)] left-[calc(var(--student-size)/-2)] grid size-(--student-size) translate-x-(--solo-x) translate-y-(--solo-y) place-items-center rounded-full transition-[translate] duration-600 ease-[cubic-bezier(0.5,0,0.2,1)] group-has-[[value=grouped]:checked]/calendar:translate-x-(--pair-x) group-has-[[value=grouped]:checked]/calendar:translate-y-(--pair-y) motion-reduce:transition-none sm:group-has-[[value=grouped]:checked]/calendar:translate-x-(--row-x) sm:group-has-[[value=grouped]:checked]/calendar:translate-y-(--row-y)",
                QUESTION_CLASS_NAMES[questionIndex].avatar,
              )}
              style={style}
            >
              <User className="size-3/5" />
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

/**
 * The paths of the marks that a student draws on the {@link SheetProtector},
 * in SVG units from the top left corner of the {@link Worksheet} inside it.
 */
// Drawn to land on specific `WORKSHEET_LINES`
const PROTECTOR_MARK_PATHS = [
  // Circle around an equation
  "M30 94C52 88 92 89 102 98C110 108 84 117 54 117C24 118 2 112 7 102C11 94 28 91 46 90",
  // Question mark
  "M121 98C120 86 138 85 137 96C136 103 128 103 128 111M128 119v.6",
  // Arrow from the equation above
  "M101 71C120 70 126 77 112 86M120 86.5L111.5 86.5L112.5 78",
  // Squiggly underline
  "M14 163q5.5 -5 11 0t11 0t11 0t11 0t11 0t11 0t11 0t11 0",
];

/**
 * Renders a clear, hole-punched sheet protector that bears the
 * {@link PROTECTOR_MARK_PATHS} and holds the specified `children` (if any),
 * which are drawn as a full-size {@link Worksheet} with its top-left corner
 * at (0, 0).
 */
const SheetProtector = ({ children }: { children?: ReactNode }) => (
  <>
    {/* Back */}
    <rect
      x={-20}
      y={-7}
      width={188}
      height={210}
      rx={7}
      className="fill-base-content/10"
    />

    {children}

    {/* Front, with a thumb notch in its open top edge */}
    <path
      d="M-13 203a7 7 0 0 1-7-7V0a7 7 0 0 1 7-7H52q4 0 6 4q6 9 16 9t16-9q2-4 6-4H161a7 7 0 0 1 7 7V196a7 7 0 0 1-7 7z"
      strokeWidth={1.75}
      className="fill-base-content/7 stroke-base-content/40"
    />
    <path
      d="M-5 -6V202"
      strokeWidth={1.25}
      className="stroke-base-content/20"
    />
    {[24, 97, 170].map((y) => (
      <circle
        key={y}
        cx={-12.5}
        cy={y}
        r={3.6}
        strokeWidth={1.25}
        className="fill-base-100 stroke-base-content/40"
      />
    ))}

    {/* Glare */}
    <path
      d="M112 -6h22L30 202H8zM143 -6h8L47 202h-8z"
      className="fill-base-content/5"
    />

    <g
      strokeWidth={3.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="fill-none stroke-primary"
    >
      {PROTECTOR_MARK_PATHS.map((path) => (
        <path key={path} d={path} />
      ))}
    </g>
  </>
);

/**
 * Renders the avatar of a student at the specified x-coordinate along the
 * top edge of a {@link SheetProtector}, ringed in the page's color.
 */
const ProtectorStudent = ({
  x,
  radius,
  className,
  glyphClassName,
}: {
  x: number;
  radius: number;
  className: string;
  glyphClassName: string;
}) => (
  <>
    {/* Separates the translucent avatar from whatever it overlaps */}
    <circle cx={x} r={radius + 2} className="fill-base-100" />
    <AvatarGlyph
      cx={x}
      cy={0}
      radius={radius}
      className={className}
      glyphClassName={glyphClassName}
    />
  </>
);

/**
 * The views of a student's marks in the {@link ProtectorViews}, in order
 * from left to right (or top to bottom), each with a label that names its
 * viewer, a caption for what said viewer gets out of the marks, whether the
 * marks make sense to them, the drawing of whatever lies beneath the marks
 * (if anything), and the avatar(s) of the viewer(s).
 */
const PROTECTOR_VIEWS: {
  label: string;
  caption: string;
  meaningful?: boolean;
  contents?: ReactNode;
  viewers: ReactNode;
}[] = [
  {
    label: "The student sees",
    caption: "Specific questions",
    meaningful: true,
    contents: <Worksheet />,
    viewers: (
      <ProtectorStudent
        x={156}
        radius={15.5}
        className="fill-base-content/30"
        glyphClassName="fill-base-content/80"
      />
    ),
  },
  {
    label: "Classmates see",
    caption: "Marks without meaning",
    viewers: [142, 162].map((x) => (
      <ProtectorStudent
        key={x}
        x={x}
        radius={13.5}
        className="fill-base-content/20"
        glyphClassName="fill-base-content/40"
      />
    )),
  },
  {
    label: "Blain sees",
    caption: "Actionable feedback",
    meaningful: true,
    contents: (
      <>
        <Worksheet />
        {/* The word "KEY" and two answers, all handwritten */}
        <path
          d="M94 12v13M103 12l-8 7l9 6M111 19h7M118 13h-7v12h8M124 12l4 6l4-6M128 18v7M106 138q5-7 9 0t9 0t9-1M106 172q5-7 9 0t9 0"
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fill-none stroke-sky-400"
        />
      </>
    ),
    viewers: (
      <AvatarGlyph
        cx={156}
        cy={0}
        radius={17}
        className="fill-base-300 stroke-base-content/50 stroke-1"
        glyphClassName="fill-base-content/70"
      />
    ),
  },
];

/**
 * Renders the same marked-up sheet protector as seen by a student, their
 * classmates, and their teacher, each view with a label and a caption. The
 * marks line up with a worksheet for the student and with an answer key for
 * the teacher, but have nothing beneath them for the classmates.
 *
 * On wide viewports, the views sit side by side, each between its label and
 * its caption. On narrow ones, they're stacked in rows, each to the left of
 * its label and its caption.
 *
 * Exposed to ATs as a single image.
 */
export const ProtectorViews = () => (
  <div
    role="img"
    aria-label={`Three views of a clear sheet protector on which a student has circled an equation and drawn a question mark, an arrow, and a squiggly underline. ${PROTECTOR_VIEWS.map(({ label, caption }) => `${label}: ${caption.toLowerCase()}`).join(". ")}. The marks sit on top of a worksheet for the student and an answer key for Blain, but the protector is empty for classmates.`}
    className="mx-auto grid w-full max-w-xs gap-6 sm:max-w-none sm:grid-cols-3 sm:gap-3"
  >
    {PROTECTOR_VIEWS.map(
      ({ label, caption, meaningful, contents, viewers }) => (
        <div
          key={label}
          className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-4 gap-y-1.5 sm:flex sm:flex-col sm:items-center sm:gap-4 sm:text-center"
        >
          <Eyebrow
            highlighted={meaningful}
            className="col-start-2 self-end sm:self-auto"
          >
            {label}
          </Eyebrow>
          {/* `overflow-visible` so that the protector, not the avatars
              that stick out of its corner, is what gets centered */}
          <svg
            viewBox="-21 -19 190 223"
            className="col-start-1 row-span-2 row-start-1 w-full overflow-visible sm:w-11/12 sm:max-w-48"
          >
            <SheetProtector>{contents}</SheetProtector>
            {viewers}
          </svg>
          <p className="col-start-2 leading-snug font-bold text-balance">
            {caption}
          </p>
        </div>
      ),
    )}
  </div>
);
