import { MousePointerClick, Play } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import DeviceFrame from "@/components/media/DeviceFrame";
import type { default as Lightbox } from "@/components/media/Lightbox";
import type { default as CaseStudyCard } from "@/components/projects/CaseStudyCard";
import type { CaseStudySummaryProps } from "@/components/projects/CaseStudySummary";
import DateRange from "@/components/text/DateRange";
import ExternalLink from "@/components/text/ExternalLink";
import Eyebrow from "@/components/text/Eyebrow";
import HyphenSafe from "@/components/text/HyphenSafe";
import type { default as OrgName } from "@/components/text/OrgName";
import YouTubeLightboxTrigger from "./YouTubeLightboxTrigger";

/**
 * The information about a project that a {@link DemoVideoCard}
 * uses to present its demo video.
 */
export type DemoVideoTeaser = {
  /**
   * The ID of the YouTube video that demonstrates the project.
   */
  videoID: string;

  /**
   * The title of the project.
   */
  title: string;

  /**
   * The subtitle (tagline) of the project, which must be phrasing content
   * and may contain an {@link OrgName} (e.g., to attach a disclaimer
   * to the name of the organization for which it was conducted).
   */
  subtitle: ReactNode;

  /**
   * The span of time over which the project was conducted.
   */
  timeline: CaseStudySummaryProps["timeline"];

  /**
   * A link to a live prototype of the project.
   * Omitted if there is none.
   */
  prototypeURL?: string;

  /**
   * A screenshot of the project, which is framed as the screen of a window
   * and treated as decorative (since the rest of the {@link DemoVideoCard}
   * describes the project).
   */
  picture: {
    /**
     * The path (in `public/`) to the screenshot.
     */
    src: string;

    /**
     * The intrinsic width, in pixels, of the screenshot.
     */
    width: number;

    /**
     * The intrinsic height, in pixels, of the screenshot.
     */
    height: number;
  };

  /**
   * The CSS color of the stage on which the `picture` is presented.
   */
  stageColor: string;
};

export type DemoVideoCardProps = {
  /**
   * The {@link DemoVideoTeaser} for the project
   * whose demo video this {@link DemoVideoCard} plays.
   */
  teaser: DemoVideoTeaser;
};

/**
 * Renders a card that plays the demo video of the project described by the
 * specified {@link DemoVideoTeaser}: its picture, framed in a window on a
 * colored stage beneath a "play" badge, above its title, subtitle, link to
 * its prototype (if any), and timeline, which sits at the bottom so that
 * the timelines of cards in the same row line up. It's a smaller, quieter
 * counterpart to a {@link CaseStudyCard} that fills its container's height.
 *
 * Clicking (or tapping) anywhere on the card, apart from the links and
 * buttons within it, opens the video in a {@link Lightbox}. The card's
 * border is highlighted and the picture lifts while it is hovered.
 */
const DemoVideoCard = ({
  teaser: {
    videoID,
    title,
    subtitle,
    timeline: { start, end, duration },
    prototypeURL,
    picture: { src, width, height },
    stageColor,
  },
}: DemoVideoCardProps) => (
  <article className="group/demo-video-card relative flex h-full flex-col overflow-hidden rounded-box border border-base-content/10 bg-base-200 outline-offset-4 outline-primary transition-colors duration-300 hover:border-primary/40 has-[h2>button:focus-visible]:outline-2 motion-reduce:transition-none">
    {/* Stage */}
    <div
      aria-hidden
      className="relative aspect-4/3 overflow-hidden"
      style={{ backgroundColor: stageColor }}
    >
      {/* Bleeds off the stage's right and bottom edges */}
      <DeviceFrame
        kind="static"
        device="window"
        aspectRatio={width / height}
        className="absolute top-6 left-6 w-[160%] transition-transform duration-500 group-hover/demo-video-card:-translate-x-2 group-hover/demo-video-card:-translate-y-2 motion-reduce:transition-none"
      >
        <Image
          src={src}
          alt=""
          width={width}
          height={height}
          sizes="(min-width: 56rem) 500px, (min-width: 40rem) 75vw, 160vw"
          className="block size-full object-cover"
        />
      </DeviceFrame>
      <span className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-full bg-neutral text-primary shadow-lg transition-transform duration-300 group-hover/demo-video-card:scale-110 motion-reduce:transition-none">
        {/* Nudged right so that the triangle looks optically centered */}
        <Play className="size-5 translate-x-px fill-current" />
      </span>
    </div>

    <div className="flex flex-1 flex-col gap-4 p-5">
      <div className="flex flex-col gap-2">
        <Eyebrow highlighted>Demo Video</Eyebrow>
        <h2 className="text-lg leading-tight font-bold">
          {/* Its hit area is stretched over the whole card, whose
              outline shows when it has focus */}
          <YouTubeLightboxTrigger
            videoID={videoID}
            title={title}
            className="cursor-pointer text-start after:absolute after:inset-0 focus-visible:outline-none"
          >
            <HyphenSafe>{title}</HyphenSafe>
          </YouTubeLightboxTrigger>
        </h2>
        {/* A `<div>` b/c an `OrgName` renders a `<dialog>`, which can't be
            in a `<p>`; its button is raised above the stretched hit area */}
        <div className="text-sm text-balance text-base-content/70 [&>button]:relative [&>button]:z-1">
          {subtitle}
        </div>
      </div>
      <div className="mt-auto flex flex-col items-start gap-4">
        {prototypeURL && (
          <ExternalLink
            kind="icon-button"
            icon={MousePointerClick}
            href={prototypeURL}
            className="relative z-1"
          >
            Try the prototype
          </ExternalLink>
        )}
        <p className="text-sm text-base-content/60">
          <DateRange start={start} end={end} />
          {duration && <> · {duration}</>}
        </p>
      </div>
    </div>
  </article>
);

export default DemoVideoCard;
