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
} from "./controls";
import {
  DeviceFrame,
  PORTRAIT_FRAME_WIDTH_CLASS_NAMES,
  WINDOW_CLASS_NAMES,
} from "./devices";
import { ExpandedFigure } from "./legacy-figures";
import { useTimedCarousel, useVideoCarousel } from "./playback";
import type { Demo, Device, LinkCaptionedPicture, Picture } from "./types";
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
 * Renders the videos of the specified `demos` on top of one another
 * such that only the current one is visible, and only it and its
 * successor are fetched eagerly. Each video fills its positioned parent.
 */
const CarouselVideos = ({
  demos,
  videoRefs,
  currentDemoIndex,
  onEnded,
}: {
  demos: Demo[];
  videoRefs: RefObject<(HTMLVideoElement | null)[]>;
  currentDemoIndex: number;
  onEnded: (demoIndex: number) => void;
}) =>
  demos.map(({ src }, i) => (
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
        i === currentDemoIndex || i === (currentDemoIndex + 1) % demos.length
          ? "auto"
          : "none"
      }
      className={twMerge(
        "absolute inset-0 size-full object-cover transition-opacity duration-300 motion-reduce:transition-none",
        i !== currentDemoIndex && "opacity-0",
      )}
      onEnded={() => onEnded(i)}
    />
  ));

/**
 * Renders the specified `caption` and `segments` in a bar at the bottom
 * of a {@link VideoCarousel}. On wide viewports, the `caption` sits to
 * the left of the `segments`; on narrow ones, it sits beneath them.
 */
const StatusBar = ({
  caption,
  segments,
}: {
  caption: ReactNode;
  segments: ReactNode;
}) => (
  <div className="flex flex-col-reverse gap-1 px-4 pt-1 pb-4 lg:flex-row lg:items-center lg:gap-8 lg:py-2.5 lg:ps-5">
    <div className="grid flex-1 text-center text-sm font-semibold text-balance lg:text-start">
      {caption}
    </div>
    {segments}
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
              demos={demos}
              videoRefs={videoRefs}
              currentDemoIndex={currentDemoIndex}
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
          segments={
            <ProgressTracks
              labels={demos.map(
                ({ caption }, i) =>
                  `Video ${i + 1} of ${demos.length}: ${caption}`,
              )}
              currentIndex={currentDemoIndex}
              className="lg:w-60"
              onSelect={(nextDemoIndex) => {
                showDemo(nextDemoIndex);
                setPaused(false);
              }}
            />
          }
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
          // `h-7` matches the height of a real `ProgressTracks`
          segments={<div className="h-7" />}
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
            demos={demos}
            videoRefs={videoRefs}
            currentDemoIndex={currentDemoIndex}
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
