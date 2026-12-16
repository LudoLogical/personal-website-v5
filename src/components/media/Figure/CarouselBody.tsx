"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type ReactNode, type RefObject } from "react";
import ControlButton from "@/components/media/ControlButton";
import DeviceFrame, {
  PORTRAIT_FRAME_WIDTH_CLASS_NAMES,
  type Device,
} from "@/components/media/DeviceFrame";
import FloatingButton from "@/components/media/FloatingButton";
import Lightbox from "@/components/media/Lightbox";
import type { default as ProgressTrack } from "@/components/media/ProgressTrack";
import ProgressTracks from "@/components/media/ProgressTracks";
import ScrubbingPlayer from "@/components/media/ScrubbingPlayer";
import Caption from "@/components/text/Caption";
import useCarousel from "@/hooks/useCarousel";
import { twMerge } from "@/lib/twMerge";
import type { default as Figure } from "./Figure";
import type { Picture, Video } from "./types";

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
      <div className="grid flex-1 text-center text-sm font-semibold lg:text-start">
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
       * {@link Device} and at the same aspect ratio. The first one's `width`
       * and `height` set the aspect ratio of the screen of their
       * {@link DeviceFrame}. Omitted iff `pictures` are specified instead.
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
 * - phone and watch videos sit in their {@link Device}'s {@link DeviceFrame},
 *   beside `labeled` {@link ProgressTracks} that list every caption if this
 *   component is wide enough, or else above {@link ProgressTracks} and the
 *   current video's caption.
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
 * (and resumes a video carousel). The {@link ProgressTrack} of the current
 * item fills to show how much of it has played. The carousel is paused by
 * default if the user `prefers-reduced-motion`.
 *
 * If this component is `expandable`, an `"expand"` {@link FloatingButton} in
 * the top-right corner of the current item opens a {@link Lightbox} version
 * of a picture (or of its `expanded` counterpart, if any), padded iff this
 * carousel is, or a {@link ScrubbingPlayer} version of a video that begins
 * playback where the carousel left off. Either suspends the carousel until
 * it is closed.
 */
const CarouselBody = ({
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
      <div ref={rootRef} className="flex flex-col gap-3">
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
              <FloatingButton
                kind="expand"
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

  // Every video shares the first one's device and aspect ratio
  const { device, width, height } = videos[0];
  const videoAspectRatio = width / height;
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
          aspectRatio={videoAspectRatio}
          label={currentVideo.alt}
          paused={paused}
          overlay={
            expandable && (
              <FloatingButton
                kind="expand"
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
                !noCaption &&
                currentVideo.caption && (
                  <p className="text-balance text-box-trim">
                    {currentVideo.caption}
                  </p>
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

        {/* Dummy window (see earlier comment), left out when
            there are no captions whose heights could differ */}
        {!noCaption && videos.some(({ caption }) => caption) && (
          <div aria-hidden className="invisible [grid-area:1/1]">
            <DeviceFrame
              kind="static"
              device="window"
              aspectRatio={videoAspectRatio}
              footer={
                <StatusBar
                  caption={videos.map(({ caption }, i) => (
                    // `[grid-area:1/1]` makes the container
                    // `<div>` as tall as the longest caption
                    <p
                      key={i}
                      className="text-balance [grid-area:1/1] text-box-trim"
                    >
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
      <div className="flex flex-col items-center gap-x-10 gap-y-3 @xl:flex-row @xl:justify-center">
        <DeviceFrame
          kind="interactive"
          device={device}
          aspectRatio={videoAspectRatio}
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
            a caption falls back to its `alt` so that its track is named */}
        {!noCaption && (
          <ProgressTracks
            labeled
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
            <div className="grid text-center text-sm font-semibold">
              {videos.map(({ caption }, i) => (
                <p
                  // The captions are a static sequence
                  key={i}
                  className={twMerge(
                    "text-balance [grid-area:1/1]",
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

export default CarouselBody;
