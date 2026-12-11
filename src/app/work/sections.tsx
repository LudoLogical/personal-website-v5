import {
  AppWindow,
  ArrowUpRight,
  CirclePlay,
  CodeXml,
  FileText,
  Library,
  PenTool,
  Presentation,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import ExternalLink from "@/components/ExternalLink";
import InfoDialog from "@/components/InfoDialog";
import Logo from "@/components/Logo";
import { twMerge } from "@/lib/twMerge";
import { ClientLogo, Eyebrow, Paragraph } from "./atoms";
import { Figure, type Visual } from "./figures";
import {
  ArtifactKind,
  type AdditionalActivity,
  type Artifact,
  type Client,
  type Feature,
  type FeaturedActivity,
  type FeatureGroup,
  type Heading,
  type Insight,
  type SectionHeading,
  type TeamMember,
} from "./types";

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
 * The icon that marks each link to an
 * {@link Artifact}, by its {@link ArtifactKind}.
 */
const ARTIFACT_KIND_ICONS: Record<ArtifactKind, LucideIcon> = {
  [ArtifactKind.Document]: FileText,
  [ArtifactKind.Slides]: Presentation,
  [ArtifactKind.Video]: CirclePlay,
  [ArtifactKind.DesignFile]: PenTool,
  [ArtifactKind.Prototype]: AppWindow,
  [ArtifactKind.SourceCode]: CodeXml,
};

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
      <Eyebrow
        as="dt"
        className={twMerge("mb-1", spacious && (logo ? "md:mb-3" : "mb-3"))}
      >
        {label}
      </Eyebrow>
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
    <Eyebrow as="h3">{heading}</Eyebrow>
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

export type ArtifactStripProps = {
  /**
   * The {@link Artifact}s to be linked in this
   * {@link ArtifactStrip}, in the order in which they are to appear.
   */
  artifacts: Artifact[];

  /**
   * The {@link Heading} that labels this {@link ArtifactStrip}, whose `id`
   * lets the table of contents link to it (e.g., "Behind the Scenes").
   */
  heading: Heading;
};

/**
 * Renders the specified `heading` as an eyebrow above a row of links to the
 * specified {@link Artifact}s, in a strip tinted with the primary color. Each
 * link is a small button marked with the icon of its {@link Artifact}'s
 * {@link ArtifactKind} and opens in a new tab.
 *
 * Note: This component is meant to close out the copy of the last
 * {@link Section} of a case study rather than to stand on its own.
 */
export const ArtifactStrip = ({
  artifacts,
  heading: { id, label },
}: ArtifactStripProps) => (
  // `aria-label` b/c `Eyebrow` takes no `id` for `aria-labelledby`
  <section
    id={id}
    aria-label={label}
    className="flex scroll-mt-28 flex-col gap-3 rounded-box border border-primary/20 bg-linear-to-r from-primary/10 to-base-200 p-4"
  >
    <Eyebrow as="h3" icon={Library} highlighted>
      {label}
    </Eyebrow>
    <ul className="flex flex-wrap gap-2">
      {artifacts.map(({ label: artifactLabel, href, kind }) => {
        const Icon = ARTIFACT_KIND_ICONS[kind];
        return (
          <li key={href}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn gap-2 btn-soft btn-sm"
            >
              <Icon aria-hidden className="size-4 shrink-0 text-primary" />
              {artifactLabel}
              <ArrowUpRight
                aria-hidden
                className="size-3.5 shrink-0 text-base-content/50"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        );
      })}
    </ul>
  </section>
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

export type FeatureShowcaseProps = {
  /**
   * The {@link Feature} to be rendered in this {@link FeatureShowcase}.
   */
  feature: Feature;

  /**
   * `true` if this {@link FeatureShowcase} is one of a pair laid out side by
   * side in a parent grid, `false` otherwise (and by default). If `true`,
   * this {@link FeatureShowcase} spans one row of that grid for its copy and
   * one for each of its `visuals`, so that those items line up with their
   * counterparts in the other {@link FeatureShowcase} in the pair, and its
   * {@link Feature} can't have `asideVisuals`.
   */
  paired?: boolean;

  /**
   * `true` if the `asideVisuals` of the {@link Feature} should appear to the
   * left of (rather than to the right of) the rest of this
   * {@link FeatureShowcase} on wide viewports, `false` otherwise (and by
   * default). Ignored if this {@link FeatureShowcase} is `paired` or its
   * {@link Feature} has no `asideVisuals`.
   */
  reversed?: boolean;
};

/**
 * Renders the specified {@link Feature}, preceded by its `eyebrow` (if any),
 * with each of its {@link Visual}s in a {@link Figure}. Unless this component
 * is `paired`, its `visuals` sit beneath its copy, and its `asideVisuals` (if
 * any) sit beside both (and beneath them on narrow viewports).
 *
 * Note: This component renders the {@link Feature.headline} as an
 * `<h4>` and as such should be placed within a {@link Subsection}.
 */
export const FeatureShowcase = ({
  feature: { eyebrow, headline, description, visuals = [], asideVisuals = [] },
  paired = false,
  reversed = false,
}: FeatureShowcaseProps) => {
  const copy = (
    <div className="flex flex-col gap-3">
      <h4 className="text-lg leading-snug font-semibold">
        {eyebrow && (
          <>
            <Eyebrow as="span" highlighted className="mb-1">
              {eyebrow}
            </Eyebrow>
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
        style={{ gridRow: `span ${1 + visuals.length}` }}
      >
        {copy}
        {visuals.map((visual, i) => (
          // Centered in its row, which its counterpart may make taller
          <div key={i} className="flex items-center">
            <Figure {...visual} />
          </div>
        ))}
      </article>
    );
  }

  // Keyed by index, since visuals have no stable
  // identity and every list of them is static
  const figures = visuals.map((visual, i) => <Figure key={i} {...visual} />);

  if (!asideVisuals.length) {
    return (
      <article className="flex flex-col gap-4">
        {copy}
        {figures}
      </article>
    );
  }

  return (
    <article className="grid items-center gap-x-10 gap-y-6 sm:grid-cols-2">
      <div className="flex flex-col gap-6">
        {copy}
        {figures}
      </div>
      <div
        className={twMerge(
          "flex flex-col items-center gap-6",
          reversed && "sm:order-first",
        )}
      >
        {asideVisuals.map((visual, i) => (
          <Figure key={i} {...visual} />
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
 * any `asideVisuals` alternate between their right and left sides.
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
