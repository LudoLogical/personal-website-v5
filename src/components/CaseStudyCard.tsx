import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type {
  CaseStudySummaryProps,
  Client,
} from "@/components/CaseStudySummary";
import DateRange from "@/components/DateRange";
import DeviceFrame, { type Device } from "@/components/DeviceFrame";
import Eyebrow from "@/components/Eyebrow";
import Mark from "@/components/Mark";
import { twMerge } from "@/lib/twMerge";

/**
 * A kind of {@link Device} from whose screen
 * a {@link CaseStudyTeaser}'s `picture` was captured.
 */
type TeaserDevice = Exclude<Device, "watch">;

/**
 * The classes that position the {@link DeviceFrame} of each
 * {@link TeaserDevice} on its stage and lift it while the
 * {@link CaseStudyCard} is hovered: a window bleeds off the stage's
 * right and bottom edges, and a phone is centered and bleeds off its bottom.
 */
const FRAME_CLASS_NAMES: Record<TeaserDevice, string> = {
  window:
    "top-10 left-10 w-[150%] group-hover/case-study-card:-translate-x-3 group-hover/case-study-card:-translate-y-3 md:top-12 md:left-12",
  phone:
    "top-10 left-1/2 w-52 -translate-x-1/2 group-hover/case-study-card:-translate-y-4 md:w-60",
};

/**
 * The `sizes` of the picture in the {@link DeviceFrame} of each
 * {@link TeaserDevice}, which follow its width in {@link FRAME_CLASS_NAMES}.
 */
const PICTURE_SIZES: Record<TeaserDevice, string> = {
  window: "(min-width: 64rem) 800px, (min-width: 48rem) 80vw, 150vw",
  phone: "(min-width: 48rem) 240px, 208px",
};

/**
 * The information about a case study that a
 * {@link CaseStudyCard} uses to point visitors to it.
 */
export type CaseStudyTeaser = {
  /**
   * The route of the case study.
   */
  href: string;

  /**
   * The title of the case study.
   */
  title: string;

  /**
   * The subtitle of the case study.
   */
  subtitle: string;

  /**
   * The {@link Client} for which the project/product
   * presented in the case study was conducted/created.
   */
  client: Client;

  /**
   * The role that I held on the project/product presented in the case study.
   */
  role: string;

  /**
   * The span of time over which the project/product presented in the case
   * study was conducted/created. Any `duration` isn't displayed.
   */
  timeline: CaseStudySummaryProps["timeline"];

  /**
   * A still of the project/product presented in the case study, which is
   * framed as the screen of its `device` and treated as decorative (since
   * the rest of the {@link CaseStudyCard} describes the case study).
   */
  picture: {
    /**
     * The path (in `public/`) to the still.
     */
    src: string;

    /**
     * The intrinsic width, in pixels, of the still.
     */
    width: number;

    /**
     * The intrinsic height, in pixels, of the still.
     */
    height: number;

    /**
     * The {@link TeaserDevice} from whose screen the still was captured.
     */
    device: TeaserDevice;
  };

  /**
   * The CSS color of the stage on which the `picture` is presented.
   */
  stageColor: string;
};

export type CaseStudyCardProps = {
  /**
   * The {@link CaseStudyTeaser} for the case
   * study to which this {@link CaseStudyCard} links.
   */
  teaser: CaseStudyTeaser;

  /**
   * `true` if the picture in this {@link CaseStudyCard} should appear to the
   * left of its text on wide viewports, `false` otherwise (and by default).
   */
  reversed?: boolean;

  /**
   * Classes for the root `<a>` of this {@link CaseStudyCard}.
   */
  className?: string;
};

/**
 * Renders a large card that links to the case study described by the
 * specified {@link CaseStudyTeaser}: its {@link Client}, title, subtitle,
 * my role, and timeline beside its picture, which is framed on a colored
 * stage. On narrow viewports, the picture appears below the text instead.
 * The card's border is highlighted and the picture lifts while it is hovered.
 */
const CaseStudyCard = ({
  teaser: {
    href,
    title,
    subtitle,
    client,
    role,
    timeline: { start, end },
    picture: { src, width, height, device },
    stageColor,
  },
  reversed = false,
  className,
}: CaseStudyCardProps) => (
  <Link
    href={href}
    className={twMerge(
      "group/case-study-card grid overflow-hidden rounded-box border border-base-content/10 bg-base-200 outline-offset-4 outline-primary transition-colors duration-300 hover:border-primary/40 focus-visible:outline-2 motion-reduce:transition-none md:grid-cols-[5fr_6fr]",
      reversed && "md:grid-cols-[6fr_5fr]",
      className,
    )}
  >
    <div className="flex flex-col justify-center gap-6 p-6 sm:p-8 lg:p-10">
      <div className="flex items-center gap-3">
        <Mark name={client.name} graphic={client.logo} small />
        <div className="flex flex-col gap-1">
          <Eyebrow highlighted>Project</Eyebrow>
          <span className="text-sm text-base-content/60">{client.name}</span>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <h2 className="text-2xl leading-tight font-bold text-balance sm:text-3xl">
          {title}
        </h2>
        <p className="text-balance text-base-content/70">{subtitle}</p>
      </div>
      <dl className="flex flex-wrap gap-x-8 gap-y-4 text-sm">
        <div>
          <Eyebrow as="dt" className="mb-1">
            Role
          </Eyebrow>
          <dd>{role}</dd>
        </div>
        <div>
          <Eyebrow as="dt" className="mb-1">
            Timeline
          </Eyebrow>
          <dd>
            <DateRange start={start} end={end} />
          </dd>
        </div>
      </dl>
      {/* TODO: Confirm this label, which Claude drafted */}
      <span className="inline-flex items-center gap-2 font-bold text-primary">
        Read the case study
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform group-hover/case-study-card:translate-x-1 motion-reduce:transition-none"
        />
      </span>
    </div>

    {/* Stage */}
    <div
      aria-hidden
      className={twMerge(
        "relative h-72 overflow-hidden sm:h-80 md:h-auto md:min-h-96",
        reversed && "md:order-first",
      )}
      style={{ backgroundColor: stageColor }}
    >
      <DeviceFrame
        kind="static"
        device={device}
        aspectRatio={width / height}
        className={twMerge(
          "absolute transition-transform duration-500 motion-reduce:transition-none",
          FRAME_CLASS_NAMES[device],
        )}
      >
        <Image
          src={src}
          alt=""
          width={width}
          height={height}
          sizes={PICTURE_SIZES[device]}
          className="block size-full object-cover"
        />
      </DeviceFrame>
    </div>
  </Link>
);

export default CaseStudyCard;
