"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type ReactNode, type RefObject } from "react";
import ExternalLink from "@/components/ExternalLink";
import { twMerge } from "@/lib/twMerge";
import { Caption } from "./atoms";
import {
  ControlButton,
  FloatingExpandButton,
  FloatingPlaybackButton,
  ProgressSteps,
  ProgressTracks,
  type ProgressTrack,
} from "./controls";
import {
  DeviceFrame,
  PORTRAIT_FRAME_WIDTH_CLASS_NAMES,
  WINDOW_CLASS_NAMES,
} from "./devices";
import { Lightbox, ScrubbingPlayer } from "./dialogs";
import type { Figure } from "./figures";
import { ExpandedFigure } from "./legacy-figures";
import { useCarousel, useTimedCarousel, useVideoCarousel } from "./playback";
import type {
  Demo,
  Device,
  LinkCaptionedPicture,
  Picture,
  Video,
} from "./types";
import { ExpandedVideo } from "./videos";

/**
 * The duration, in milliseconds, for which a {@link PhotoCarousel}
 * shows each of its photos before moving on to the next one.
 */
const PHOTO_PLAYBACK_DURATION = 5000;

/**
 * The duration, in milliseconds, for which a {@link DiagramCarousel}
 * shows each of its diagrams before moving on to the next one.
 */
const DIAGRAM_PLAYBACK_DURATION = 10000;

/**
 * Renders the specified `videos` on top of one another such that only
 * the current one is visible, and only it and its successor are fetched
 * eagerly. Each video fills its positioned parent.
 */
const CarouselVideos = ({
  videos,
  videoRefs,
  currentItemIndex,
  onEnded,
}: {
  videos: Pick<Video, "src">[];
  videoRefs: RefObject<(HTMLVideoElement | null)[]>;
  currentItemIndex: number;
  onEnded: (itemIndex: number) => void;
}) =>
  videos.map(({ src }, i) => (
    <video
      key={src}
      ref={(video) => {
        videoRefs.current[i] = video;
      }}
      src={src}
      muted
      playsInline
      disablePictureInPicture
      disableRemotePlayback
      // Only the current video and its successor are fetched eagerly
      preload={
        i === currentItemIndex || i === (currentItemIndex + 1) % videos.length
          ? "auto"
          : "none"
      }
      className={twMerge(
        "absolute inset-0 size-full object-cover transition-opacity duration-300 motion-reduce:transition-none",
        i !== currentItemIndex && "opacity-0",
      )}
      onEnded={() => onEnded(i)}
    />
  ));

/**
 * Renders the specified `caption` (if any) and {@link ProgressTracks} in a
 * bar at the bottom of a window-video carousel. On wide viewports, the
 * `caption` sits to the left of the tracks; on narrow ones, it sits beneath
 * them. Without a `caption`, the tracks fill the bar.
 */
const StatusBar = ({
  caption,
  trackLabels,
  currentIndex,
  onSelect,
}: {
  caption?: ReactNode;
  trackLabels: string[];
  currentIndex: number;
  onSelect: (index: number) => void;
}) => (
  <div
    className={twMerge(
      "flex flex-col-reverse gap-1 px-4",
      caption
        ? "pt-1 pb-4 lg:flex-row lg:items-center lg:gap-8 lg:py-2.5 lg:ps-5"
        : "py-2.5",
    )}
  >
    {caption && (
      <div className="grid flex-1 text-center text-sm font-semibold text-balance lg:text-start">
        {caption}
      </div>
    )}
    <ProgressTracks
      labels={trackLabels}
      currentIndex={currentIndex}
      className={caption ? "lg:w-60" : undefined}
      onSelect={onSelect}
    />
  </div>
);

export type VideoCarouselProps = {
  /**
   * The {@link Demo}s through which this {@link VideoCarousel} cycles,
   * in the order in which they are to be played.
   */
  demos: Demo[];
};

/**
 * Renders the specified {@link Demo}s in a carousel that shows one video at
 * a time in a `mockup-window`. The caption of the current video and a row of
 * line segments each represent and track the progress of one of the videos
 * are also displayed at the bottom of the `mockup-window`.
 *
 * The current video plays automatically whenever it is in view and can be
 * paused or resumed by clicking on it. The carousel moves on to the next video
 * (or back to the first one) when the current one ends. Clicking (or tapping)
 * on a line segment makes the corresponding video the current one (and resumes
 * playback if it was paused). The line segment corresponding to the current
 * video fills to show how much of that video has played. Playback is paused
 * by default if the user `prefers-reduced-motion`.
 *
 * Hovering over the current video reveals a button in its top-right corner
 * that, when clicked, opens an {@link ExpandedVideo} version of the current
 * video that pauses its progenitor until it is closed and immeditely begins
 * playback where the original left off.
 */
export const VideoCarousel = ({ demos }: VideoCarouselProps) => {
  const rootRef = useRef<HTMLDivElement>(null);

  // `null` iff the `ExpandedVideo` is not visible
  const [timeWhenExpanded, setTimeWhenExpanded] = useState<number | null>(null);
  const { videoRefs, currentDemoIndex, paused, setPaused, showDemo } =
    useVideoCarousel(rootRef, demos.length, timeWhenExpanded !== null);

  const { src: currentSrc, caption: currentCaption } = demos[currentDemoIndex];
  const trackLabels = demos.map(
    ({ caption }, i) => `Video ${i + 1} of ${demos.length}: ${caption}`,
  );
  const selectDemo = (nextDemoIndex: number) => {
    showDemo(nextDemoIndex);
    setPaused(false);
  };

  return (
    // The `StatusBar` (and, by extension, the entire `mockup-window`) shrinks
    // to fit the height of the `currentCaption`, which would ordinarily affect
    // the height of the entire page. To prevent this from happening, the real
    // `mockup-window` is stacked on top of an invisible copy that always fits
    // the longest caption in `demos`.
    <div className="grid">
      {/* Real `mockup-window` (see earlier comment) */}
      <div
        ref={rootRef}
        className={twMerge(WINDOW_CLASS_NAMES, "self-start [grid-area:1/1]")}
      >
        <div className="group/player relative">
          <button
            type="button"
            aria-label={`${paused ? "Play" : "Pause"} video: ${currentCaption}`}
            className="block aspect-16/10 w-full cursor-pointer"
            onClick={() => setPaused(!paused)}
          >
            <CarouselVideos
              videos={demos}
              videoRefs={videoRefs}
              currentItemIndex={currentDemoIndex}
              onEnded={(demoIndex) => showDemo(demoIndex + 1)}
            />
            <FloatingPlaybackButton paused={paused} />
          </button>
          <FloatingExpandButton
            label={`Expand video: ${currentCaption}`}
            visible={paused}
            onClick={() =>
              setTimeWhenExpanded(
                videoRefs.current[currentDemoIndex]?.currentTime ?? 0,
              )
            }
          />
        </div>
        <StatusBar
          caption={<p className="text-box-trim">{currentCaption}</p>}
          trackLabels={trackLabels}
          currentIndex={currentDemoIndex}
          onSelect={selectDemo}
        />

        {timeWhenExpanded !== null && (
          <ExpandedVideo
            src={currentSrc}
            label={currentCaption}
            initialTime={timeWhenExpanded}
            initiallyPaused={paused}
            onClose={() => setTimeWhenExpanded(null)}
          />
        )}
      </div>

      {/* Dummy `mockup-window` (see earlier comment) */}
      <div
        aria-hidden
        className={twMerge(WINDOW_CLASS_NAMES, "invisible [grid-area:1/1]")}
      >
        <div className="aspect-16/10" />
        <StatusBar
          caption={demos.map(({ src, caption }) => (
            // `[grid-area:1/1]` makes the container
            // `<div>` as tall as the longest caption
            <p key={src} className="[grid-area:1/1] text-box-trim">
              {caption}
            </p>
          ))}
          trackLabels={trackLabels}
          currentIndex={currentDemoIndex}
          onSelect={selectDemo}
        />
      </div>
    </div>
  );
};

export type DeviceVideoCarouselProps = {
  /**
   * The {@link Demo}s through which this {@link DeviceVideoCarousel} cycles,
   * in the order in which they are to be played.
   */
  demos: Demo[];

  /**
   * The {@link Device} on which the {@link Demo}s were recorded.
   */
  device: Exclude<Device, "window">;

  /**
   * Classes for the container `<div>` of this {@link DeviceVideoCarousel}.
   */
  className?: string;
};

/**
 * Renders the specified {@link Demo}s in a carousel that shows one video at a
 * time in the {@link DeviceFrame} of the specified {@link Device}. If this
 * component is wide enough, the captions of all of the videos are listed
 * beside the frame as {@link ProgressSteps}; otherwise, {@link ProgressTracks}
 * and the caption of the current video appear beneath the frame.
 *
 * The current video plays automatically whenever it is in view and can be
 * paused or resumed by clicking on it. The carousel moves on to the next video
 * (or back to the first one) when the current one ends. Clicking (or tapping)
 * on a step or track makes the corresponding video the current one (and
 * resumes playback if it was paused). The step or track that corresponds to
 * the current video fills to show how much of that video has played. Playback
 * is paused by default if the user `prefers-reduced-motion`.
 */
export const DeviceVideoCarousel = ({
  demos,
  device,
  className,
}: DeviceVideoCarouselProps) => {
  const rootRef = useRef<HTMLDivElement>(null);

  const { videoRefs, currentDemoIndex, paused, setPaused, showDemo } =
    useVideoCarousel(rootRef, demos.length);

  const selectDemo = (nextDemoIndex: number) => {
    showDemo(nextDemoIndex);
    setPaused(false);
  };

  const captions = demos.map(({ caption }) => caption);

  return (
    // Lays itself out according to its own width (rather than the viewport's)
    // b/c it may fill the page or share a row with other content
    <div ref={rootRef} className={twMerge("@container", className)}>
      <div className="flex flex-col items-center gap-x-10 gap-y-4 @xl:flex-row @xl:justify-center">
        <DeviceFrame
          kind="interactive"
          device={device}
          label={captions[currentDemoIndex]}
          paused={paused}
          className={twMerge(
            "w-full shrink-0",
            PORTRAIT_FRAME_WIDTH_CLASS_NAMES[device],
          )}
          onTogglePlayback={() => setPaused(!paused)}
        >
          <CarouselVideos
            videos={demos}
            videoRefs={videoRefs}
            currentItemIndex={currentDemoIndex}
            onEnded={(demoIndex) => showDemo(demoIndex + 1)}
          />
        </DeviceFrame>

        {/* Wide layout: every caption, beside the frame */}
        <ProgressSteps
          labels={captions}
          currentIndex={currentDemoIndex}
          className="hidden max-w-60 flex-1 text-lg leading-snug lg:max-w-fit @xl:flex"
          onSelect={selectDemo}
        />

        {/* Narrow layout: the current caption, beneath the frame */}
        <div
          className={twMerge(
            "flex w-full flex-col gap-1 @xl:hidden",
            PORTRAIT_FRAME_WIDTH_CLASS_NAMES[device],
          )}
        >
          <ProgressTracks
            labels={captions.map(
              (caption, i) => `Video ${i + 1} of ${demos.length}: ${caption}`,
            )}
            currentIndex={currentDemoIndex}
            onSelect={selectDemo}
          />
          {/* Every caption shares the same grid cell so that the
              tallest one sets the height (and switching videos
              never shifts the content beneath this component) */}
          <div className="grid text-center text-sm font-semibold text-balance">
            {captions.map((caption, i) => (
              <p
                key={caption}
                className={twMerge(
                  "[grid-area:1/1]",
                  i !== currentDemoIndex && "invisible",
                )}
              >
                {caption}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Renders a row of controls for a timed carousel: buttons that show the
 * previous and next items, {@link ProgressTracks} for selecting items
 * directly, and a button that pauses or resumes the carousel.
 */
const CarouselControls = ({
  itemName,
  labels,
  currentIndex,
  paused,
  onSelect,
  onTogglePlayback,
}: {
  itemName: string;
  labels: string[];
  currentIndex: number;
  paused: boolean;
  onSelect: (index: number) => void;
  onTogglePlayback: () => void;
}) => {
  const PlaybackIcon = paused ? Play : Pause;
  return (
    <div className="flex items-center gap-2">
      <ControlButton
        label={`Previous ${itemName}`}
        onClick={() => onSelect(currentIndex - 1)}
      >
        <ChevronLeft aria-hidden className="size-4" />
      </ControlButton>
      <ProgressTracks
        labels={labels}
        currentIndex={currentIndex}
        className="flex-1"
        onSelect={onSelect}
      />
      <ControlButton
        label={`Next ${itemName}`}
        onClick={() => onSelect(currentIndex + 1)}
      >
        <ChevronRight aria-hidden className="size-4" />
      </ControlButton>
      <ControlButton
        label={paused ? "Resume carousel" : "Pause carousel"}
        onClick={onTogglePlayback}
      >
        <PlaybackIcon aria-hidden className="size-3.5 fill-current" />
      </ControlButton>
    </div>
  );
};

export type PhotoCarouselProps = {
  /**
   * The {@link LinkCaptionedPicture}s through which this {@link PhotoCarousel}
   * cycles, in the order in which they are to be shown.
   */
  photos: LinkCaptionedPicture[];

  /**
   * Classes for the container `<figure>` of this {@link PhotoCarousel}.
   */
  className?: string;
};

/**
 * Renders the specified {@link LinkCaptionedPicture}s in a carousel that
 * shows one photo at a time above its caption and a row of controls.
 *
 * While it is in view, the carousel shows each photo for the same fixed
 * duration before moving on to the next one (or back to the first one).
 * The controls let the user switch photos at will and pause or resume the
 * carousel. They include a row of line segments that each represent one of
 * the photos; the one that corresponds to the current photo fills to show
 * how much of the fixed display duration has elapsed.
 *
 * The carousel is paused by default if the user `prefers-reduced-motion`.
 */
export const PhotoCarousel = ({ photos, className }: PhotoCarouselProps) => {
  const rootRef = useRef<HTMLElement>(null);

  const {
    currentItemIndex: photoIndex,
    paused,
    setPaused,
    showItem: showPhoto,
  } = useTimedCarousel(rootRef, photos.length, PHOTO_PLAYBACK_DURATION);

  const { caption, href } = photos[photoIndex];

  return (
    <figure ref={rootRef} className={twMerge("flex flex-col gap-4", className)}>
      <div className="relative aspect-4/3 overflow-hidden rounded-box bg-base-300">
        {photos.map(({ src, alt }, i) => (
          <Image
            key={src}
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 640px) 576px, 100vw"
            aria-hidden={i !== photoIndex || undefined}
            className={twMerge(
              "object-cover transition-opacity duration-500 motion-reduce:transition-none",
              i !== photoIndex && "opacity-0",
            )}
          />
        ))}
      </div>

      <CarouselControls
        itemName="photo"
        labels={photos.map((_, i) => `Photo ${i + 1} of ${photos.length}`)}
        currentIndex={photoIndex}
        paused={paused}
        onSelect={showPhoto}
        onTogglePlayback={() => setPaused(!paused)}
      />

      <Caption>
        <ExternalLink kind="underline" href={href}>
          {caption}
        </ExternalLink>
      </Caption>
    </figure>
  );
};

export type DiagramCarouselProps = {
  /**
   * The {@link Picture}s of the diagrams through which this
   * {@link DiagramCarousel} cycles, in the order in which they are to be shown.
   */
  diagrams: Omit<Picture, "caption">[];

  /**
   * The caption to be displayed beneath this {@link DiagramCarousel}
   * regardless of which diagram is being shown.
   */
  caption: ReactNode;

  /**
   * `true` if this {@link DiagramCarousel} should feature a button that
   * opens an {@link ExpandedFigure} version of the current diagram,
   * `false` otherwise (and by default).
   */
  expandable?: boolean;

  /**
   * Classes for the container `<figure>` of this {@link DiagramCarousel}.
   */
  className?: string;
};

/**
 * Renders the specified diagrams in a carousel that shows one diagram at a
 * time (centered in an inset panel) above a row of controls and the specified
 * `caption`.
 *
 * While it is in view, the carousel shows each diagram for the same fixed
 * duration before moving on to the next one (or back to the first one).
 * The controls let the user switch diagrams at will and pause or resume the
 * carousel. They include a row of line segments that each represent one of
 * the diagrams; the one that corresponds to the current diagram fills to show
 * how much of the fixed display duration has elapsed.
 *
 * The carousel is paused by default if the user `prefers-reduced-motion`.
 *
 * If this component is `expandable`, a {@link FloatingExpandButton} in the
 * top-right corner of the inset panel opens an {@link ExpandedFigure} version
 * of the current diagram (or of its `expanded` counterpart, if any) that
 * suspends the carousel until it is closed.
 */
export const DiagramCarousel = ({
  diagrams,
  caption,
  expandable = false,
  className,
}: DiagramCarouselProps) => {
  const rootRef = useRef<HTMLElement>(null);

  const [expanded, setExpanded] = useState(false);
  const {
    currentItemIndex: diagramIndex,
    paused,
    setPaused,
    showItem: showDiagram,
  } = useTimedCarousel(
    rootRef,
    diagrams.length,
    DIAGRAM_PLAYBACK_DURATION,
    expanded,
  );

  const diagramPosition = `${diagramIndex + 1} of ${diagrams.length}`;

  return (
    <figure ref={rootRef} className={twMerge("flex flex-col gap-4", className)}>
      <div className="relative aspect-video rounded-box bg-base-100">
        {diagrams.map(({ src, alt }, i) => (
          <Image
            key={src}
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 694px, 100vw"
            aria-hidden={i !== diagramIndex || undefined}
            className={twMerge(
              "object-contain p-3 transition-opacity duration-500 motion-reduce:transition-none sm:p-5",
              i !== diagramIndex && "opacity-0",
            )}
          />
        ))}

        {expandable && (
          <FloatingExpandButton
            label={`Expand diagram ${diagramPosition}`}
            visible
            onClick={() => setExpanded(true)}
          />
        )}

        {expanded && (
          <ExpandedFigure
            picture={diagrams[diagramIndex].expanded ?? diagrams[diagramIndex]}
            label={`Expanded diagram ${diagramPosition}`}
            padded
            onClose={() => setExpanded(false)}
          />
        )}
      </div>

      <CarouselControls
        itemName="diagram"
        labels={diagrams.map(
          (_, i) => `Diagram ${i + 1} of ${diagrams.length}`,
        )}
        currentIndex={diagramIndex}
        paused={paused}
        onSelect={showDiagram}
        onTogglePlayback={() => setPaused(!paused)}
      />

      <Caption>{caption}</Caption>
    </figure>
  );
};

export type CarouselBodyProps = {
  /**
   * `true` if the captions of the items in this {@link CarouselBody} should
   * be omitted, `false` otherwise (and by default). Also set by its
   * {@link Figure} when the carousel has a caption of its own.
   */
  noCaption?: boolean;

  /**
   * The `sizes` attribute of each `<img>` in this {@link CarouselBody},
   * which its {@link Figure} supplies. Unused by video carousels.
   */
  sizes: string;
} & (
  | {
      /**
       * The {@link Picture}s through which this {@link CarouselBody} cycles,
       * in the order in which they are to be shown. Omitted iff `videos`
       * are specified instead.
       */
      pictures: Picture[];

      /**
       * The duration, in milliseconds, for which this {@link CarouselBody}
       * shows each of its `pictures` before moving on to the next one.
       * Defaults to 5000.
       */
      itemDuration?: number;

      /**
       * The aspect ratio (width divided by height) of the frame
       * in which the `pictures` are shown. Defaults to 16 / 9.
       */
      aspectRatio?: number;

      /**
       * Classes that pad each of the `pictures` within its frame (e.g.,
       * `"p-3 sm:p-5"`), in which case each one is contained on a
       * `bg-base-100` background (and padded likewise when expanded)
       * rather than covering a `bg-base-300` one. Omitted if the
       * `pictures` should fill the frame.
       */
      paddingClassName?: string;

      /**
       * The lowercase word for one of the `pictures` (e.g., `"photo"`), which
       * names them in the accessible names of the controls of this
       * {@link CarouselBody}. Defaults to `"image"`.
       */
      itemName?: string;

      /**
       * `true` if this {@link CarouselBody} should offer to expand its current
       * item (into a {@link Lightbox} for a picture, or a
       * {@link ScrubbingPlayer} for a video), `false` otherwise (and by
       * default). Not allowed for videos recorded on a phone or a watch.
       */
      expandable?: boolean;

      /**
       * The {@link Video}s through which this {@link CarouselBody} cycles, in
       * the order in which they are to be played, all recorded on the same
       * {@link Device}. Omitted iff `pictures` are specified instead.
       */
      videos?: never;
    }
  | {
      // Props inherit doc comments from the `pictures` branch
      pictures?: never;
      itemDuration?: never;
      aspectRatio?: never;
      paddingClassName?: never;
      itemName?: never;
      expandable?: boolean;
      videos: Video<"window">[];
    }
  | {
      // Props inherit doc comments from the `pictures` branch
      pictures?: never;
      itemDuration?: never;
      aspectRatio?: never;
      paddingClassName?: never;
      itemName?: never;
      expandable?: never;
      videos: Video<"phone">[] | Video<"watch">[];
    }
);

/**
 * Renders the specified `pictures` or `videos` in a carousel that shows one
 * item at a time, along with the controls of its type:
 * - pictures sit in a frame of the specified `aspectRatio`, above a row of
 *   {@link CarouselControls} (previous, {@link ProgressTracks}, next, and
 *   pause/resume) and the current picture's caption;
 * - window videos sit in a window's {@link DeviceFrame}, with the current
 *   video's caption and {@link ProgressTracks} in a {@link StatusBar} at
 *   its bottom;
 * - phone and watch videos sit in their {@link Device}'s
 *   {@link DeviceFrame}, beside {@link ProgressSteps} that list every
 *   caption if this component is wide enough, or else above
 *   {@link ProgressTracks} and the current video's caption.
 *
 * Unless `noCaption` is set, the item captions are shown as plain text
 * (never `<figcaption>`s), and every caption is laid out at once so that
 * switching items never shifts the content beneath this component. Each
 * item is named by its own `alt` text.
 *
 * The carousel plays whenever it is in view. A video carousel plays the
 * current video, which can be paused or resumed by clicking on it, and moves
 * on to the next video (or back to the first one) when it ends. A picture
 * carousel shows each picture for `itemDuration` before moving on, and its
 * controls pause or resume it. Selecting an item makes it the current one
 * (and resumes a video carousel). The {@link ProgressTrack} or step of the
 * current item fills to show how much of it has played. The carousel is
 * paused by default if the user `prefers-reduced-motion`.
 *
 * If this component is `expandable`, a {@link FloatingExpandButton} in the
 * top-right corner of the current item opens a {@link Lightbox} version of
 * a picture (or of its `expanded` counterpart, if any), padded iff this
 * carousel is, or a {@link ScrubbingPlayer} version of a video that begins
 * playback where the carousel left off. Either suspends the carousel until
 * it is closed.
 */
export const CarouselBody = ({
  pictures,
  videos,
  itemDuration = 5000,
  aspectRatio = 16 / 9,
  paddingClassName,
  itemName = "image",
  expandable = false,
  noCaption = false,
  sizes,
}: CarouselBodyProps) => {
  const rootRef = useRef<HTMLDivElement>(null);

  // The playback time, in seconds, of the current item when it was
  // expanded (0 for a picture), or `null` iff it isn't expanded
  const [timeWhenExpanded, setTimeWhenExpanded] = useState<number | null>(null);
  const { videoRefs, currentItemIndex, paused, setPaused, showItem } =
    useCarousel(
      rootRef,
      (pictures ?? videos).length,
      pictures ? itemDuration : null,
      timeWhenExpanded !== null,
    );

  const togglePlayback = () => setPaused(!paused);

  if (pictures) {
    const position = `${currentItemIndex + 1} of ${pictures.length}`;
    const currentPicture = pictures[currentItemIndex];
    const shownPicture = currentPicture.expanded ?? currentPicture;
    const capitalizedItemName = itemName[0].toUpperCase() + itemName.slice(1);

    return (
      <div ref={rootRef} className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <div
            className={twMerge(
              "relative overflow-hidden rounded-box",
              paddingClassName ? "bg-base-100" : "bg-base-300",
            )}
            style={{ aspectRatio }}
          >
            {pictures.map(({ src, alt }, i) => (
              <Image
                key={src}
                src={src}
                alt={alt}
                fill
                sizes={sizes}
                aria-hidden={i !== currentItemIndex || undefined}
                className={twMerge(
                  "transition-opacity duration-500 motion-reduce:transition-none",
                  paddingClassName
                    ? ["object-contain", paddingClassName]
                    : "object-cover",
                  i !== currentItemIndex && "opacity-0",
                )}
              />
            ))}

            {expandable && (
              <FloatingExpandButton
                label={`Expand ${itemName} ${position}`}
                visible
                onClick={() => setTimeWhenExpanded(0)}
              />
            )}
          </div>

          <CarouselControls
            itemName={itemName}
            labels={pictures.map(
              (_, i) => `${capitalizedItemName} ${i + 1} of ${pictures.length}`,
            )}
            currentIndex={currentItemIndex}
            paused={paused}
            onSelect={showItem}
            onTogglePlayback={togglePlayback}
          />
        </div>

        {/* Every caption shares the same grid cell so that the
            tallest one sets the height (and switching pictures
            never shifts the content beneath this component) */}
        {!noCaption && pictures.some(({ caption }) => caption) && (
          <div className="grid">
            {pictures.map(({ caption }, i) => (
              <Caption
                // The captions are a static sequence
                key={i}
                detached
                className={twMerge(
                  "[grid-area:1/1]",
                  i !== currentItemIndex && "invisible",
                )}
              >
                {caption}
              </Caption>
            ))}
          </div>
        )}

        {timeWhenExpanded !== null && (
          <Lightbox
            label={`Expanded ${itemName} ${position}`}
            aspectRatio={shownPicture.width / shownPicture.height}
            onClose={() => setTimeWhenExpanded(null)}
          >
            <Image
              src={shownPicture.src}
              alt={shownPicture.alt}
              fill
              sizes="100vw"
              className={twMerge("object-contain", paddingClassName)}
            />
          </Lightbox>
        )}
      </div>
    );
  }

  const { device } = videos[0];
  const currentVideo = videos[currentItemIndex];
  const trackLabels = videos.map(
    ({ alt }, i) => `Video ${i + 1} of ${videos.length}: ${alt}`,
  );

  const selectItem = (itemIndex: number) => {
    showItem(itemIndex);
    setPaused(false);
  };

  const carouselVideos = (
    <CarouselVideos
      videos={videos}
      videoRefs={videoRefs}
      currentItemIndex={currentItemIndex}
      onEnded={(itemIndex) => showItem(itemIndex + 1)}
    />
  );

  if (device === "window") {
    return (
      // The `StatusBar` (and, by extension, the entire window) shrinks to fit
      // the height of the current caption, which would ordinarily affect the
      // height of the entire page. To prevent this from happening, the real
      // window is stacked on top of an invisible copy that always fits the
      // longest caption.
      <div className="grid">
        {/* Real window (see earlier comment) */}
        <DeviceFrame
          ref={rootRef}
          kind="interactive"
          device="window"
          label={currentVideo.alt}
          paused={paused}
          overlay={
            expandable && (
              <FloatingExpandButton
                label={`Expand video: ${currentVideo.alt}`}
                visible={paused}
                onClick={() =>
                  setTimeWhenExpanded(
                    videoRefs.current[currentItemIndex]?.currentTime ?? 0,
                  )
                }
              />
            )
          }
          footer={
            <StatusBar
              caption={
                !noCaption && (
                  <p className="text-box-trim">{currentVideo.caption}</p>
                )
              }
              trackLabels={trackLabels}
              currentIndex={currentItemIndex}
              onSelect={selectItem}
            />
          }
          className="self-start [grid-area:1/1]"
          onTogglePlayback={togglePlayback}
        >
          {carouselVideos}
        </DeviceFrame>

        {/* Dummy window (see earlier comment) */}
        {!noCaption && (
          <div aria-hidden className="invisible [grid-area:1/1]">
            <DeviceFrame
              kind="static"
              device="window"
              footer={
                <StatusBar
                  caption={videos.map(({ caption }, i) => (
                    // `[grid-area:1/1]` makes the container
                    // `<div>` as tall as the longest caption
                    <p key={i} className="[grid-area:1/1] text-box-trim">
                      {caption}
                    </p>
                  ))}
                  trackLabels={trackLabels}
                  currentIndex={currentItemIndex}
                  onSelect={selectItem}
                />
              }
            />
          </div>
        )}

        {/* Only a window video is `expandable`, but
            only its `device` narrows its type to one */}
        {timeWhenExpanded !== null && currentVideo.device === "window" && (
          <ScrubbingPlayer
            video={currentVideo}
            initialTime={timeWhenExpanded}
            initiallyPaused={paused}
            onClose={() => setTimeWhenExpanded(null)}
          />
        )}
      </div>
    );
  }

  return (
    // Lays itself out according to its own width (rather than the viewport's)
    // b/c it may fill the page or share a row with other content
    <div ref={rootRef} className="@container">
      <div className="flex flex-col items-center gap-x-10 gap-y-4 @xl:flex-row @xl:justify-center">
        <DeviceFrame
          kind="interactive"
          device={device}
          label={currentVideo.alt}
          paused={paused}
          className={twMerge(
            "w-full shrink-0",
            PORTRAIT_FRAME_WIDTH_CLASS_NAMES[device],
          )}
          onTogglePlayback={togglePlayback}
        >
          {carouselVideos}
        </DeviceFrame>

        {/* Wide layout: every caption, beside the frame. A video without
            a caption falls back to its `alt` so that its step is named */}
        {!noCaption && (
          <ProgressSteps
            labels={videos.map(({ caption, alt }) => caption ?? alt)}
            currentIndex={currentItemIndex}
            className="hidden max-w-60 flex-1 text-lg leading-snug lg:max-w-fit @xl:flex"
            onSelect={selectItem}
          />
        )}

        {/* Narrow layout (or any layout without captions):
            the tracks and the current caption, beneath the frame */}
        <div
          className={twMerge(
            "flex w-full flex-col gap-1",
            !noCaption && "@xl:hidden",
            PORTRAIT_FRAME_WIDTH_CLASS_NAMES[device],
          )}
        >
          <ProgressTracks
            labels={trackLabels}
            currentIndex={currentItemIndex}
            onSelect={selectItem}
          />
          {/* Every caption shares the same grid cell so that the
              tallest one sets the height (and switching videos
              never shifts the content beneath this component) */}
          {!noCaption && (
            <div className="grid text-center text-sm font-semibold text-balance">
              {videos.map(({ caption }, i) => (
                <p
                  // The captions are a static sequence
                  key={i}
                  className={twMerge(
                    "[grid-area:1/1]",
                    i !== currentItemIndex && "invisible",
                  )}
                >
                  {caption}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
