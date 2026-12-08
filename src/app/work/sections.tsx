import Image from "next/image";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import ExternalLink from "@/components/ExternalLink";
import InfoDialog from "@/components/InfoDialog";
import Logo from "@/components/Logo";
import { ClientLogo, Eyebrow, Paragraph } from "./atoms";
import { DeviceVideoCarousel } from "./carousels";
import { PORTRAIT_FRAME_WIDTH_CLASS_NAMES } from "./devices";
import { Figure } from "./figures";
import type {
  AdditionalActivity,
  Client,
  Feature,
  FeaturedActivity,
  FeatureGroup,
  FeatureMedia,
  Heading,
  Insight,
  SectionHeading,
  TeamMember,
} from "./types";
import { LoopingVideo, type DeviceFrame } from "./videos";

/**
 * A pattern matching any contiguous group of alphanumeric characters joined
 * by hyphens (e.g., "step-by-step"), excluding any adjacent punctuation.
 *
 * @remarks
 *
 * Trailing punctuation must be excluded b/c `text-wrap: balance` won't
 * break after a `<span>` with `whitespace-nowrap` that ends in punctuation
 * (e.g., a comma) in (at least) Chrome
 */
const HYPHENATED_TOKEN = /([\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+)/u;

/**
 * Renders the specified `text` such that every hyphenated
 * word sequence (e.g., "step-by-step") stays on a single line.
 * @param text the text to be rendered
 * @returns a `<span>` containing the `text` in which each hyphenated word
 *          sequence is wrapped in an inner `<span>` with `whitespace-nowrap`
 */
const renderWithoutHyphenBreaks = (text: string): ReactNode =>
  text.split(HYPHENATED_TOKEN).map((part, i) =>
    // Splitting on a capturing group puts the matches at odd indices
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );

/**
 * Renders a single, labeled item in a {@link CaseStudySummary}. Any `logo`
 * appears beside both the label and the value, except on wide viewports in a
 * `spacious` item, where it appears below the label, beside only the value.
 * Note that a `spacious` item with a `logo` is spacious only on wide viewports.
 */
const CaseStudySummaryItem = ({
  label,
  logo,
  spacious = false,
  className,
  children,
}: {
  label: string;
  logo?: ReactNode;
  spacious?: boolean;
  className?: string;
  children: ReactNode;
}) => {
  const isLogoInlineWhenWide = !!logo && spacious;

  return (
    <div className={twMerge(logo && "relative", className)}>
      <dt
        className={twMerge(
          "mb-1 text-xs font-bold tracking-widest text-base-content/50 uppercase",
          spacious && (logo ? "md:mb-3" : "mb-3"),
        )}
      >
        {label}
      </dt>
      <dd
        className={twMerge(
          "max-w-sm text-balance",
          isLogoInlineWhenWide && "md:flex md:items-center",
        )}
      >
        {/* Positioned (rather than laid out) beside both the label and the
            value b/c a `<dl>`'s groups may contain only `<dt>` and `<dd>`
            elements, so it can't sit beside them */}
        {logo && (
          // `-top-0.5` centers a 48px logo on the 44px label and name
          <span
            className={twMerge(
              "absolute -top-0.5 right-full mr-3 w-max",
              isLogoInlineWhenWide && "md:static",
            )}
          >
            {logo}
          </span>
        )}
        {children}
      </dd>
    </div>
  );
};

export type CaseStudySummaryProps = (
  | {
      /**
       * The {@link TeamMember}s who worked on the project/product presented
       * in this case study, in the order in which they are to be listed.
       * Omitted iff the `role` is specified instead.
       *
       * Note: The first {@link TeamMember} should always be me!
       */
      team: TeamMember[];

      role?: never; // inherits doc comment from other branch
    }
  | {
      team?: never; // inherits doc comment from other branch

      /**
       * The role that I held as the sole contributor to the project/product
       * presented in this case study. Omitted iff the `team` is specified
       * instead.
       */
      role: string;
    }
) & {
  /**
   * The {@link Client} for which the project/product presented in
   * this case study was conducted/created. Omitted if there was none.
   */
  client?: Client;

  /**
   * The platforms for which the project/product presented in this case
   * study was designed (e.g., "Mobile and Watch"). Omitted if the platforms
   * need not be specified.
   */
  platforms?: string;

  /**
   * The span of time over which the project/product
   * presented in this case study was conducted/created.
   */
  timeline: {
    /**
     * The month, in YYYY-MM format, in which work on the
     * project/product presented in this case study began.
     */
    start: string;

    /**
     * The month, in YYYY-MM format, in which work on the
     * project/product presented in this case study ended.
     */
    end: string;

    /**
     * The total amount of time (e.g., "5 weeks") spent working on the
     * project/product presented in this case study, to be displayed on its
     * own line below the `start` and `end`. Omitted if it need not be stated.
     */
    duration?: string;
  };

  /**
   * A summary of what the project/product presented in this
   * case study ultimately achieved. Omitted if there is none.
   */
  outcome?: ReactNode;

  /**
   * Classes for the container `<dl>` of this {@link CaseStudySummary}.
   */
  className?: string;
};

/**
 * Renders the following basic information about a case study: its `team`
 * (or my `role`), its {@link Client}, its `platforms`, its `timeline`, and its
 * `outcome` (each when specified). The name of the {@link Client} either
 * links to its `href` or opens an {@link InfoDialog} containing its `note`,
 * and its logo appears beside both its label and its name. On wide viewports,
 * a `team` appears in its own column to the left of the other information
 * (where the {@link Client} logo instead appears below its label, in line
 * with the first portrait in the `team`), and in its absence, all of the information appears in a single row, with any
 * leftover space distributed evenly between items. On medium-width viewports,
 * the information other than a `team` instead fills two content-sized columns
 * row by row, with any leftover space distributed evenly around them. On narrow
 * viewports, all of the information appears in a single column and in the
 * order established above.
 */
export const CaseStudySummary = ({
  team,
  role,
  client,
  platforms,
  timeline: { start, end, duration },
  outcome,
  className,
}: CaseStudySummaryProps) => (
  <dl
    className={twMerge(
      "grid gap-x-10 gap-y-8",
      team
        ? "md:grid-cols-2 md:grid-rows-[auto_auto_1fr]"
        : // Content-sized columns (in a single row on wide viewports) so
          // that short values (e.g., a `role`) don't leave wider gaps than
          // long ones do
          "sm:grid-cols-[repeat(2,auto)] sm:justify-evenly lg:mr-6 lg:ml-4 lg:grid-flow-col lg:grid-cols-none lg:justify-between",
      className,
    )}
  >
    {team ? (
      <CaseStudySummaryItem label="Team" spacious className="md:row-span-3">
        <ul className="flex flex-col gap-4">
          {team.map(({ name, href, role: memberRole, portrait }, i) => (
            <li
              key={href}
              className={twMerge(
                "flex items-center gap-4",
                i === 0 && "font-bold",
              )}
            >
              <div className="avatar">
                <div className="mask size-12 mask-squircle">
                  <Image src={portrait} alt="" width={48} height={48} />
                </div>
              </div>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span>
                  <ExternalLink kind="underline" href={href}>
                    {name}
                  </ExternalLink>
                </span>
                <span
                  className={twMerge(
                    "text-sm",
                    i > 0 && "text-base-content/70",
                  )}
                >
                  {memberRole}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </CaseStudySummaryItem>
    ) : (
      <CaseStudySummaryItem label="Role">{role}</CaseStudySummaryItem>
    )}
    {client && (
      <CaseStudySummaryItem
        label="Client"
        logo={<ClientLogo client={client} large />}
        // Spacious like the TEAM label so that the logo, laid out on wide
        // viewports, aligns with the first portrait beside it
        spacious={!!team}
        // Margins (not padding) b/c they also move the logo, which is
        // positioned relative to the item's padding box. `ml-15` keeps the
        // logo on screen in the single-column layout and makes the single-row
        // layout's `justify-between` account for it.
        className={team ? "max-md:ml-15" : "max-sm:ml-15 lg:ml-15"}
      >
        {client.note ? (
          <InfoDialog label={client.name}>
            <Eyebrow icon={client.note.icon}>{client.note.heading}</Eyebrow>
            <Paragraph>{client.note.body}</Paragraph>
          </InfoDialog>
        ) : (
          <ExternalLink kind="underline" href={client.href}>
            {client.name}
          </ExternalLink>
        )}
      </CaseStudySummaryItem>
    )}
    {platforms && (
      <CaseStudySummaryItem label="Platforms">{platforms}</CaseStudySummaryItem>
    )}
    <CaseStudySummaryItem label="Timeline">
      <span className="block whitespace-nowrap tabular-nums">
        <time dateTime={start}>{start}</time> to{" "}
        <time dateTime={end}>{end}</time>
      </span>
      {duration && (
        <span className="block text-base-content/60">{duration}</span>
      )}
    </CaseStudySummaryItem>
    {outcome && (
      <CaseStudySummaryItem label="Outcome">{outcome}</CaseStudySummaryItem>
    )}
  </dl>
);

export type SectionProps = {
  /**
   * The {@link SectionHeading} that labels this {@link Section}.
   */
  heading: SectionHeading;

  /**
   * The content of this {@link Section},
   * which may include one or more {@link Subsection}s.
   */
  children: ReactNode;
};

/**
 * Renders a top-level section of a case study, labeled by
 * the specified {@link SectionHeading} in the primary color.
 */
export const Section = ({ heading: { id, label }, children }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className="scroll-mt-28 border-base-content/10 py-12 not-first:border-t"
  >
    <h2
      id={`${id}-heading`}
      className="mb-8 text-2xl leading-tight font-bold text-primary sm:text-3xl"
    >
      {label}
    </h2>
    {children}
  </section>
);

export type SubsectionProps = {
  /**
   * The {@link Heading} that labels this {@link Subsection}.
   */
  heading: Heading;

  /**
   * The content of this {@link Subsection},
   * which should not contain any nested {@link Subsection}s.
   */
  children: ReactNode;
};

/**
 * Renders a subsection of a {@link Section}, labeled by the arrow
 * from the {@link Logo} (displayed in the secondary color) and the
 * specified {@link Heading}. The two elements are vertically aligned
 * such that arrowhead is vertically centered on the first line of
 * the {@link Heading.label}.
 */
export const Subsection = ({
  heading: { id, label },
  children,
}: SubsectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className="flex scroll-mt-44 flex-col gap-10"
  >
    <h3
      id={`${id}-heading`}
      className="flex items-start gap-3 text-xl leading-snug font-bold"
    >
      {/* The new `viewBox` crops the `Logo` to the bounds of the arrow;
          the margin aligns the center of the arrowhead with the middle of
          the (capital letter(s) in the) title */}
      {/* Math: `text-xl` yields a `font-size` of 20px, so the new `viewBox`
          is intrinsically 1.2em tall and the the center of the arrowhead is
          located 16 units -> 0.8em from the top */}
      <Logo
        viewBox="4 9 18 24"
        className="mt-[calc(0.5cap-0.8em)] h-[1.2em] w-auto shrink-0 **:fill-secondary **:data-dot:hidden **:data-letter-d:hidden"
      />
      {/* `text-box-trim` to clamp the top of the bounding
          box to the cap height of the first line of text */}
      <span className="text-box-trim">{label}</span>
    </h3>
    {children}
  </section>
);

export type ActivityAccordionItemProps = {
  /**
   * The {@link FeaturedActivity} to be rendered
   * in this {@link ActivityAccordionItem}.
   */
  activity: FeaturedActivity;

  /**
   * `true` if this {@link ActivityAccordionItem} should
   * start out open, `false` otherwise (and by default).
   */
  open?: boolean;

  /**
   * The content that should appear below the `activity.purpose`
   * of this {@link ActivityAccordionItem} while it is open.
   */
  children: ReactNode;
};

/**
 * Renders the specified {@link FeaturedActivity} as an item in an accordion.
 * Opening an `ActivityAccordionItem` reveals its content, which always begins
 * with the `purpose` of the {@link FeaturedActivity}, and closes whichever
 * other `ActivityAccordionItem` on the page was already open, if any.
 *
 * Note: This component is a daisyUI `join-item`, so
 * its direct parent must supply `join join-vertical`.
 */
export const ActivityAccordionItem = ({
  activity: { name, purpose },
  open = false,
  children,
}: ActivityAccordionItemProps) => (
  // When two or more `<details>` have the same `name`,
  // only one of them can be `open` at a time
  <details
    name="activities"
    open={open}
    className="collapse-arrow collapse join-item border border-base-content/10 bg-base-200"
  >
    <summary className="collapse-title">
      <h3 className="text-lg leading-snug font-semibold">{name}</h3>
    </summary>
    <div className="collapse-content pb-6">
      <div className="flex flex-col gap-6">
        {purpose && <Paragraph>{purpose}</Paragraph>}
        {children}
      </div>
    </div>
  </details>
);

export type AdditionalActivitiesProps = {
  /**
   * The {@link AdditionalActivity}s to be listed in this
   * {@link AdditionalActivities}, in the order in which they are to appear.
   */
  activities: AdditionalActivity[];

  /**
   * The text of the heading above the list
   * (e.g., "Additional Research Activities").
   */
  heading: string;
};

/**
 * Renders the specified `heading` above a list of the specified
 * {@link AdditionalActivity}s. Each one appears as a button that links to
 * its explainer if it has an `href`, or as a plain badge otherwise.
 */
export const AdditionalActivities = ({
  activities,
  heading,
}: AdditionalActivitiesProps) => (
  <div className="flex flex-col gap-3">
    <h3 className="text-xs font-bold tracking-widest text-base-content/50 uppercase">
      {heading}
    </h3>
    <ul className="flex flex-wrap gap-2">
      {activities.map(({ name, href }) => (
        <li key={name}>
          {href ? (
            <ExternalLink kind="button" href={href}>
              {name}
            </ExternalLink>
          ) : (
            <span className="badge badge-soft badge-md">{name}</span>
          )}
        </li>
      ))}
    </ul>
  </div>
);

export type InsightHeroProps = {
  /**
   * The {@link Insight} to be rendered in this {@link InsightHero}.
   */
  insight: Insight;
};

/**
 * Renders the specified {@link Insight}.
 *
 * Note: Hyphenated word pairs in the {@link Insight.headline}
 * never break across lines.
 */
export const InsightHero = ({
  insight: { headline, details },
}: InsightHeroProps) => (
  <div className="flex flex-col gap-3 border-s-2 border-secondary ps-5">
    <h3 className="text-xl leading-snug font-semibold text-balance">
      {renderWithoutHyphenBreaks(headline)}
    </h3>
    <Paragraph>{details}</Paragraph>
  </div>
);

/**
 * The width, in pixels, of the screen of each phone depicted in
 * recordings, and thus the width at which any picture of part of
 * said screen was designed.
 */
const PHONE_SCREEN_WIDTH = 412;

/**
 * The `sizes` attribute of each image in a {@link PhoneScreenCrop}. Assumes
 * the width of the screen of a full-size phone {@link DeviceFrame} (i.e.,
 * 298px), an upper bound for that of any crop of said screen.
 */
const PHONE_SCREEN_CROP_SIZES = "(min-width: 368px) 298px, 100vw";

/**
 * Renders the specified `children`, a crop of a phone's screen that is
 * `width` pixels wide, at the scale of a phone {@link DeviceFrame} in the
 * same column. Exists so that such crops keep their proportions relative
 * to the screen recordings they accompany.
 */
const PhoneScreenCrop = ({
  width,
  children,
}: {
  width: number;
  children: ReactNode;
}) => (
  // As wide as a phone `DeviceFrame` in the same column, so
  // `100%` below is the width of said frame, bezel included
  <div
    className={twMerge(
      "mx-auto w-full",
      PORTRAIT_FRAME_WIDTH_CLASS_NAMES.phone,
    )}
  >
    <div
      // 22px is the `mockup-phone`'s border plus padding on both sides
      className="mx-auto w-[calc((100%-22px)*var(--phone-screen-crop-fraction))]"
      style={
        {
          "--phone-screen-crop-fraction": width / PHONE_SCREEN_WIDTH,
        } as CSSProperties
      }
    >
      {children}
    </div>
  </div>
);

/**
 * Determines whether the specified {@link FeatureMedia} depicts
 * a phone or watch (and is thus taller than it is wide).
 * @param media the {@link FeatureMedia} to be checked
 * @returns `true` if the `media` depicts a phone or watch, `false` otherwise
 */
const isPortrait = (media: FeatureMedia): boolean =>
  (media.kind === "video" || media.kind === "video-carousel") &&
  (media.device ?? "window") !== "window";

/**
 * Renders the specified {@link FeatureMedia}.
 * @param media the {@link FeatureMedia} to be rendered
 * @param label a short description of the {@link Feature} to which
 *              the `media` belongs; exposed to ATs as the label of
 *              a video
 * @returns the rendered media
 */
const renderMedia = (media: FeatureMedia, label: string): ReactNode => {
  switch (media.kind) {
    case "video":
      return (
        <LoopingVideo
          src={media.src}
          label={label}
          device={media.device}
          className={
            media.device && media.device !== "window"
              ? twMerge(
                  "w-full",
                  PORTRAIT_FRAME_WIDTH_CLASS_NAMES[media.device],
                )
              : undefined
          }
        />
      );
    case "video-carousel":
      return (
        <DeviceVideoCarousel
          demos={media.demos}
          device={media.device}
          className="w-full"
        />
      );
    case "picture":
      return media.device ? (
        <PhoneScreenCrop width={media.picture.width}>
          <Figure picture={media.picture} sizes={PHONE_SCREEN_CROP_SIZES} />
        </PhoneScreenCrop>
      ) : (
        <Figure
          picture={media.picture}
          sizes="(min-width: 400px) 320px, 100vw"
          className="mx-auto max-w-xs"
        />
      );
    case "labeled-pictures":
      return (
        // Side by side, each `<figure>` spans both rows of a subgrid so that
        // the images share one row and the captions share the next
        <div className="mx-auto grid w-full max-w-sm gap-6 sm:max-w-none sm:auto-cols-[minmax(0,20rem)] sm:grid-flow-col sm:grid-rows-[auto_auto] sm:justify-center sm:gap-y-4">
          {media.pictures.map(({ src, alt, width, height, caption }) => {
            const image = (
              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                sizes={
                  media.device
                    ? PHONE_SCREEN_CROP_SIZES
                    : "(min-width: 768px) 320px, (min-width: 432px) 384px, 100vw"
                }
                className="h-auto w-full"
              />
            );

            return (
              <figure
                key={src}
                className="grid gap-4 sm:row-span-2 sm:grid-rows-subgrid sm:items-center"
              >
                {media.device ? (
                  <PhoneScreenCrop width={width}>{image}</PhoneScreenCrop>
                ) : (
                  image
                )}
                <figcaption className="self-start text-center text-xs font-bold tracking-widest text-base-content/50 uppercase text-box-trim">
                  {caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      );
    case "illustration":
      return media.illustration;
  }
};

export type FeatureShowcaseProps = {
  /**
   * The {@link Feature} to be rendered in this {@link FeatureShowcase}.
   */
  feature: Feature;

  /**
   * `true` if this {@link FeatureShowcase} is one of a pair laid out side by
   * side in a parent grid, `false` otherwise (and by default). If `true`,
   * this {@link FeatureShowcase} spans one row of that grid for its copy and
   * one for each of its media, so that those items line up with their
   * counterparts in the other {@link FeatureShowcase} in the pair.
   */
  paired?: boolean;

  /**
   * `true` if any portrait media (i.e., recordings of phones or watches)
   * should appear to the left of (rather than to the right of) the rest of
   * this {@link FeatureShowcase} on wide viewports, `false` otherwise (and by
   * default). Ignored if this {@link FeatureShowcase} is `paired`.
   */
  reversed?: boolean;
};

/**
 * Renders the specified {@link Feature}, preceded by its `eyebrow` (if any).
 * Unless this component is `paired`, its layout depends on its media: portrait
 * media (i.e., recordings of phones or watches) sit beside the rest of its
 * content (and beneath it on narrow viewports), whereas all other media sit
 * beneath its copy.
 *
 * Note: This component renders the {@link Feature.headline} as an
 * `<h4>` and as such should be placed within a {@link Subsection}.
 */
export const FeatureShowcase = ({
  feature: { eyebrow, headline, description, media },
  paired = false,
  reversed = false,
}: FeatureShowcaseProps) => {
  const copy = (
    <div className="flex flex-col gap-3">
      <h4 className="text-lg leading-snug font-semibold">
        {eyebrow && (
          <>
            <span className="mb-1 block text-xs font-bold tracking-widest text-primary uppercase">
              {eyebrow}
            </span>
            {/* Separates the eyebrow from the headline for screen readers */}
            <span className="sr-only">: </span>
          </>
        )}
        {headline}
      </h4>
      <Paragraph>{description}</Paragraph>
    </div>
  );

  if (paired) {
    return (
      // `grid-rows-subgrid` so that each item lines up with its
      // counterpart in the other `FeatureShowcase` in the pair
      <article
        className="grid grid-rows-subgrid gap-y-6"
        style={{ gridRow: `span ${1 + media.length}` }}
      >
        {copy}
        {media.map((item, i) => (
          <div key={i} className="flex items-center justify-center">
            {renderMedia(item, headline)}
          </div>
        ))}
      </article>
    );
  }

  if (!media.some(isPortrait)) {
    return (
      <article className="flex flex-col gap-4">
        {copy}
        {media.map((item, i) => (
          <Fragment key={i}>{renderMedia(item, headline)}</Fragment>
        ))}
      </article>
    );
  }

  return (
    <article className="grid items-center gap-x-10 gap-y-6 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        {copy}
        {media
          .filter((item) => !isPortrait(item))
          .map((item, i) => (
            <Fragment key={i}>{renderMedia(item, headline)}</Fragment>
          ))}
      </div>
      <div
        className={twMerge(
          "flex flex-col items-center gap-6",
          reversed && "sm:order-first",
        )}
      >
        {media.filter(isPortrait).map((item, i) => (
          <Fragment key={i}>{renderMedia(item, headline)}</Fragment>
        ))}
      </div>
    </article>
  );
};

export type FeatureGroupShowcaseProps = {
  /**
   * The {@link FeatureGroup} to be rendered
   * in this {@link FeatureGroupShowcase}.
   */
  group: FeatureGroup;
};

/**
 * Renders the specified {@link FeatureGroup} as a {@link Subsection} that
 * contains a {@link FeatureShowcase} for each of its {@link Feature}s. If the
 * {@link FeatureGroup} is `paired`, its {@link Feature}s are laid out side by
 * side in pairs (except on narrow viewports); otherwise, they're stacked, and
 * any portrait media alternate between their right and left sides.
 */
export const FeatureGroupShowcase = ({
  group: { heading, features, paired = false },
}: FeatureGroupShowcaseProps) => (
  <Subsection heading={heading}>
    {paired ? (
      // The `FeatureShowcase`s' own `gap-y-*` overrides this
      // one, which thus only applies between them when stacked
      <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
        {features.map((feature) => (
          <FeatureShowcase key={feature.headline} feature={feature} paired />
        ))}
      </div>
    ) : (
      features.map((feature, i) => (
        <FeatureShowcase
          key={feature.headline}
          feature={feature}
          reversed={i % 2 === 1}
        />
      ))
    )}
  </Subsection>
);
