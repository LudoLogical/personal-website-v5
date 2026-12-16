import type { CSSProperties, ReactNode } from "react";
import type {
  default as DeviceFrame,
  Device,
} from "@/components/media/DeviceFrame";
import Caption from "@/components/text/Caption";
import Eyebrow from "@/components/text/Eyebrow";
import { twMerge } from "@/lib/twMerge";
import CalloutBody, { type CalloutBodyProps } from "./CalloutBody";
import CardsBody, { type CardsBodyProps } from "./CardsBody";
import CarouselBody, { type CarouselBodyProps } from "./CarouselBody";
import PictureBody, { type PictureBodyProps } from "./PictureBody";
import SplitPictureBody, {
  type SplitPictureBodyProps,
} from "./SplitPictureBody";
import TestimonialsBody, {
  type TestimonialsBodyProps,
} from "./TestimonialsBody";
import type { Picture, Video } from "./types";
import VideoBody, { type VideoBodyProps } from "./VideoBody";

/**
 * A preset width for a {@link Figure}, which sets both its maximum width
 * and the `sizes` of its images (see {@link WIDTH_PRESETS}).
 */
type Width = "full" | "large" | "medium" | "small";

/**
 * The appearance of the caption of a {@link Figure}: a {@link Caption}
 * (`"caption"`) or an {@link Eyebrow} (`"label"`).
 */
type CaptionStyle = "caption" | "label";

/**
 * The settings of each {@link Width}: the class that caps the width of a
 * {@link Figure} (`className`, omitted if it fills its container), the
 * width, in pixels, of the column that it spans on wide viewports
 * (`columnWidth`), and the narrowest viewport width, in pixels, at which
 * it spans said column (`minViewportWidth`).
 */
const WIDTH_PRESETS: Record<
  Width,
  { className?: string; columnWidth: number; minViewportWidth: number }
> = {
  // The content column is 728px wide from `lg` up, beside the table of
  // contents, but wider below that (when it spans the whole page)
  full: { columnWidth: 728, minViewportWidth: 1024 },
  // Each other threshold is the column plus the page's 48px of padding
  large: { className: "max-w-xl", columnWidth: 576, minViewportWidth: 624 },
  medium: { className: "max-w-md", columnWidth: 448, minViewportWidth: 496 },
  small: { className: "max-w-xs", columnWidth: 320, minViewportWidth: 368 },
};

/**
 * The viewport width, in pixels, from which a {@link GroupBody}
 * lays its items side by side (Tailwind's `sm` breakpoint).
 */
const GROUP_COLUMNS_MIN_VIEWPORT_WIDTH = 640;

/**
 * Computes the `sizes` attribute of the images in a {@link Figure} of the
 * specified {@link Width}, or in one of the columns of a {@link GroupBody}
 * of said {@link Width}.
 * @param width the {@link Width} of the {@link Figure} or {@link GroupBody}
 * @param numColumns the number of columns into which the {@link GroupBody}
 *                   divides its width from `sm` up (1 for a {@link Figure}
 *                   that isn't part of a {@link GroupBody})
 * @returns the `sizes` attribute
 */
const getSizes = (width: Width, numColumns = 1): string => {
  const { columnWidth, minViewportWidth } = WIDTH_PRESETS[width];
  if (numColumns === 1)
    return `(min-width: ${minViewportWidth}px) ${columnWidth}px, 100vw`;

  // Groups stack below `sm`, so only wider viewports divide the width
  const dividedColumnWidth = `${Math.ceil(columnWidth / numColumns)}px`;
  if (minViewportWidth <= GROUP_COLUMNS_MIN_VIEWPORT_WIDTH)
    return `(min-width: ${GROUP_COLUMNS_MIN_VIEWPORT_WIDTH}px) ${dividedColumnWidth}, (min-width: ${minViewportWidth}px) ${columnWidth}px, 100vw`;
  return `(min-width: ${minViewportWidth}px) ${dividedColumnWidth}, (min-width: ${GROUP_COLUMNS_MIN_VIEWPORT_WIDTH}px) ${Math.ceil(100 / numColumns)}vw, 100vw`;
};

/**
 * The `sizes` attribute of every phone-scaled {@link Picture}. Assumes the
 * width of the screen of a full-size phone {@link DeviceFrame} (i.e., 298px),
 * an upper bound for that of any picture of part of said screen.
 */
const PHONE_SCALED_SIZES = "(min-width: 368px) 298px, 100vw";

/**
 * Like `Omit`, but applied to each member of a union separately
 * (plain `Omit` would collapse the union to its common keys).
 */
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown
  ? Omit<T, K>
  : never;

/**
 * A branch of {@link FigureProps} whose body fills its {@link Figure},
 * which thus accepts a {@link Width}.
 */
type Sized<T> = T & {
  /**
   * The preset width of this {@link Figure}, which sets both its
   * maximum width and the `sizes` of its images. Defaults to `"full"`.
   */
  width?: Width;
};

/**
 * A branch of {@link FigureProps} whose body sizes itself from its
 * {@link Device}, which thus forbids a {@link Width}.
 */
type SelfSized<T> = T & {
  // Inherits its doc comment from `Sized`
  width?: never;
};

/**
 * The caption of a carousel branch of {@link FigureProps}: either a caption
 * for the carousel as a whole, which replaces its items' captions, or
 * `noCaption`, which omits its items' captions. Never both.
 */
type CarouselCaption =
  | {
      /**
       * The caption to be displayed beneath this {@link Figure}'s carousel
       * as a whole, in place of the captions of its items. Omitted if the
       * items' own captions (if any) should be displayed instead.
       */
      caption?: ReactNode;

      /**
       * `true` if the captions of the items in this {@link Figure}'s carousel
       * should be omitted, `false` otherwise (and by default). Not allowed
       * with a `caption`, which omits them too.
       */
      noCaption?: never;
    }
  | {
      // Props inherit doc comments from the other branch
      caption?: never;
      noCaption?: boolean;
    };

/**
 * A {@link Visual} laid out by a {@link GroupBody},
 * which sets its `width` and `captionStyle`.
 */
type GroupItem = DistributiveOmit<
  Exclude<Visual, { kind: "group" }>,
  "width" | "captionStyle"
>;

/**
 * Renders the specified `visual` (or `group` item): its body, dispatched on
 * its `kind`, and its caption (if any) 24px beneath it, or 12px beneath a
 * carousel (like its items' captions) unless it shares a row in a `group`.
 * The root is a `<figure>` iff there's a caption, and a `<div>` otherwise.
 */
const FigureFrame = ({
  visual,
  group,
}: {
  visual: Visual;
  group?: {
    width: Width;
    captionStyle: CaptionStyle;
    align: NonNullable<Extract<FigureProps, { kind: "group" }>["align"]>;
    numColumns: number;
  };
}) => {
  const width = group?.width ?? visual.width ?? "full";
  const captionStyle = group?.captionStyle ?? visual.captionStyle ?? "caption";
  const sizes = getSizes(width, group?.numColumns);

  let body: ReactNode;
  let caption: ReactNode;
  switch (visual.kind) {
    case "picture": {
      const { noCaption = false, picture, expandable } = visual;
      body = (
        <PictureBody
          picture={picture}
          expandable={expandable}
          sizes={picture.device ? PHONE_SCALED_SIZES : sizes}
        />
      );
      caption = !noCaption && picture.caption;
      break;
    }
    case "split-picture": {
      // Renders its own captions (as labels)
      // Rest (not each prop) to keep the pictures' caption union intact
      const { kind, width, captionStyle, ...props } = visual;
      body = <SplitPictureBody {...props} sizes={sizes} />;
      break;
    }
    case "video": {
      // Rest (not each prop) to keep the videos' `expandable` union intact
      const { kind, width, captionStyle, noCaption = false, ...props } = visual;
      body = <VideoBody {...props} />;
      caption = !noCaption && props.video.caption;
      break;
    }
    case "carousel": {
      // Rest (not each prop) to keep the carousels' union intact
      const {
        kind,
        width,
        captionStyle,
        caption: carouselCaption,
        noCaption = false,
        ...props
      } = visual;
      body = (
        <CarouselBody
          {...props}
          // A carousel-wide caption replaces the item captions
          noCaption={noCaption || !!carouselCaption}
          sizes={sizes}
        />
      );
      caption = carouselCaption;
      break;
    }
    case "callout": {
      const { callout, headingLevel, tone } = visual;
      body = (
        <CalloutBody
          callout={callout}
          headingLevel={headingLevel}
          tone={tone}
        />
      );
      break;
    }
    case "testimonials": {
      // Renders its quotes' attributions itself
      const { quotes, tone } = visual;
      body = <TestimonialsBody quotes={quotes} tone={tone} />;
      break;
    }
    case "cards": {
      const {
        caption: cardsCaption,
        cards,
        columns,
        headingLevel,
        tone,
      } = visual;
      body = (
        <CardsBody
          cards={cards}
          columns={columns}
          headingLevel={headingLevel}
          tone={tone}
        />
      );
      caption = cardsCaption;
      break;
    }
    case "group": {
      // Groups take no caption, since their items have their own
      const { visuals, align } = visual;
      body = (
        <GroupBody
          visuals={visuals}
          align={align}
          width={width}
          captionStyle={captionStyle}
        />
      );
      break;
    }
    default:
      body = visual.children;
      caption = visual.caption;
  }

  const RootElement = caption ? "figure" : "div";
  return (
    <RootElement
      className={twMerge(
        "flex flex-col",
        // Carousel-wide captions (located here) and per-item ones
        // (located in `CarouselBody`) use the same reduced gap
        visual.kind === "carousel" ? "gap-3" : "gap-6",
        group
          ? [
              // Spans both rows of the group's subgrid so that the bodies
              // share one row and the captions share the next
              "sm:row-span-2 sm:grid sm:grid-rows-subgrid",
              // `sm:gap-6` (even for a carousel) so that its gutter matches
              // the group's and every caption in the row stays in line
              "sm:gap-6",
              group.align === "start" ? "sm:items-start" : "sm:items-center",
              "sm:[&>figcaption]:self-start",
            ]
          : ["mx-auto w-full", WIDTH_PRESETS[width].className],
      )}
    >
      {body}
      {caption &&
        (captionStyle === "label" ? (
          <Eyebrow as="figcaption">{caption}</Eyebrow>
        ) : (
          <Caption>{caption}</Caption>
        ))}
    </RootElement>
  );
};

/**
 * Renders the specified `visuals` side by side in equally wide columns,
 * their bodies sharing one row and their captions the next. On narrow
 * viewports, they're stacked instead.
 */
const GroupBody = ({
  visuals,
  align = "center",
  width,
  captionStyle,
}: Pick<Extract<FigureProps, { kind: "group" }>, "visuals" | "align"> & {
  width: Width;
  captionStyle: CaptionStyle;
}) => (
  <div
    className="grid gap-6 sm:grid-cols-[repeat(var(--group-columns),minmax(0,1fr))] sm:grid-rows-[auto_auto]"
    style={{ "--group-columns": visuals.length } as CSSProperties}
  >
    {visuals.map((visual, i) => (
      <FigureFrame
        // Visuals have no stable identity, and the list is static
        key={i}
        visual={visual}
        group={{ width, captionStyle, align, numColumns: visuals.length }}
      />
    ))}
  </div>
);

export type FigureProps = {
  /**
   * The {@link CaptionStyle} of the caption of this {@link Figure} (or of
   * each of its items, for a group). Defaults to `"caption"`.
   */
  captionStyle?: CaptionStyle;
} & (
  | Sized<
      {
        /**
         * The kind of visual that this {@link Figure} renders, which
         * determines its body and its other props. Omitted for custom
         * content (`children`), such as an illustration.
         */
        kind: "picture";

        /**
         * `true` if the `caption` of the asset that this {@link Figure}
         * renders should be omitted, `false` otherwise (and by default).
         */
        noCaption?: boolean;

        // Inherits its doc comment from `PictureBodyProps`
        picture: Picture & { device?: never };
      } & Omit<PictureBodyProps, "sizes">
    >
  | SelfSized<
      {
        // Apart from `picture`, props inherit doc comments from
        // the other `"picture"` branch
        kind: "picture";
        noCaption?: boolean;

        /**
         * The phone-scaled {@link Picture} to be
         * rendered in this {@link Figure}.
         */
        picture: Picture & { device: "phone" };
      } & Omit<PictureBodyProps, "sizes">
    >
  | Sized<
      // Renders its pictures' captions itself, as labels
      { kind: "split-picture" } & DistributiveOmit<
        SplitPictureBodyProps,
        "sizes"
      >
    >
  | Sized<
      {
        // Props inherit doc comments from the `"picture"`
        // branches and from `VideoBodyProps`
        kind: "video";
        noCaption?: boolean;
      } & Extract<VideoBodyProps, { video: Video<"window"> }>
    >
  | SelfSized<
      // Props inherit doc comments from the other `"video"` branch
      { kind: "video"; noCaption?: boolean } & Extract<
        VideoBodyProps,
        { video: Video<"phone" | "watch"> }
      >
    >
  | Sized<
      // Props inherit doc comments from `CarouselCaption`
      // and from `CarouselBodyProps`
      { kind: "carousel" } & CarouselCaption &
        Omit<
          Extract<CarouselBodyProps, { pictures: Picture[] }>,
          "noCaption" | "sizes"
        >
    >
  | Sized<
      // Props inherit doc comments from `CarouselCaption`
      // and from `CarouselBodyProps`
      { kind: "carousel" } & CarouselCaption &
        Omit<
          Extract<CarouselBodyProps, { videos: Video<"window">[] }>,
          "noCaption" | "sizes"
        >
    >
  | SelfSized<
      // Props inherit doc comments from `CarouselCaption`
      // and from `CarouselBodyProps`
      { kind: "carousel" } & CarouselCaption &
        Omit<
          Extract<
            CarouselBodyProps,
            { videos: Video<"phone">[] | Video<"watch">[] }
          >,
          "noCaption" | "sizes"
        >
    >
  | Sized<{
      // Takes no caption, since its items have their own
      kind: "group";

      /**
       * The {@link Visual}s to be laid out side by side in this
       * {@link Figure}, in order from left to right.
       */
      visuals: GroupItem[];

      /**
       * The vertical alignment of the bodies of the `visuals` within the
       * row that they share: `"center"` (by default) or `"start"`.
       */
      align?: "center" | "start";
    }>
  | Sized<{ kind: "callout" } & CalloutBodyProps>
  | Sized<
      // Renders its quotes' attributions itself
      { kind: "testimonials" } & TestimonialsBodyProps
    >
  | Sized<
      {
        kind: "cards";

        /**
         * The caption to be displayed beneath the cards in this
         * {@link Figure}. Omitted if no caption is necessary.
         */
        caption?: ReactNode;
      } & CardsBodyProps
    >
  | Sized<{
      kind?: never;

      /**
       * The caption to be displayed beneath the `children`.
       * Omitted if no caption is necessary.
       */
      caption?: ReactNode;

      /**
       * The custom content (e.g., an illustration)
       * to be rendered in this {@link Figure}.
       */
      children: ReactNode;
    }>
);

/**
 * A visual, described as data: the props of the {@link Figure} that renders it.
 */
export type Visual = FigureProps;

/**
 * Renders the specified visual: its body, dispatched on its `kind` (or the
 * specified `children`), and its caption (if any) 24px beneath it, or 12px
 * beneath a carousel (like its items' captions). The caption comes from the
 * visual's asset (unless `noCaption` is set), or from the `caption` prop for
 * a carousel, a card grid, or custom content. Groups, split pictures,
 * testimonials, callouts, carousels without a `caption` (whose items'
 * captions sit in their controls), and other visuals whose bodies render
 * their own captions (or need none) get none here.
 *
 * The root is a `<figure>` iff there's a caption, and a `<div>` otherwise.
 * It's centered and as wide as its container allows, up to its `width`.
 */
const Figure = (visual: FigureProps) => <FigureFrame visual={visual} />;

export default Figure;
