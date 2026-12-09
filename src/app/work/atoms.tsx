import { Quote, type LucideIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { twMerge } from "@/lib/twMerge";
import type { AdditionalActivities, FeatureShowcase } from "./sections";
import type { Client, TeamMember } from "./types";

/**
 * The classes that set the font size of an {@link Eyebrow}, by size.
 */
const EYEBROW_SIZE_CLASS_NAMES: Record<"xs", string> = { xs: "text-xs" };

export type ParagraphProps = {
  /**
   * The content of this {@link Paragraph}.
   */
  children: ReactNode;
};

/**
 * Renders the specified `children` as a paragraph
 * of body copy in which `<strong>` text stands out.
 */
export const Paragraph = ({ children }: ParagraphProps) => (
  <p className="text-base-content/75 [&_strong]:text-base-content">
    {children}
  </p>
);

export type EyebrowProps = {
  /**
   * The icon to be displayed before the `children`.
   * Omitted if no icon should be displayed.
   */
  icon?: LucideIcon;

  /**
   * `true` if the text of this {@link Eyebrow} should be rendered in
   * the primary color (like its `icon`), `false` otherwise (and by default).
   */
  highlighted?: boolean;

  /**
   * `true` if this {@link Eyebrow} captions the `<figure>` that contains it
   * and should thus be rendered as a `<figcaption>`, centered and trimmed
   * like a {@link Caption}, `false` otherwise (and by default).
   */
  isCaption?: boolean;

  /**
   * Classes for the `<p>` (or `<figcaption>`) of this {@link Eyebrow}.
   * Note: `text-box-trim` has no effect if there's an `icon`, since
   * said element is then a flex container.
   */
  className?: string;

  /**
   * The text of this {@link Eyebrow}.
   */
  children: ReactNode;
};

/**
 * Renders the specified `children` as a small, uppercase label
 * preceded by the specified `icon` (if any) in the primary color.
 *
 * @privateRemarks
 *
 * To add the general element and size props that the look-alikes in
 * `TODO.md`'s Docket need, without changing any existing caller:
 * - Element: add `as?: "p" | "span" | "h3"` (default `"p"`) as the other
 *   branch of a union with `isCaption`, so that a caption is always a
 *   `<figcaption>`, and resolve it where `RootElement` is resolved now.
 *   Note that a `<span>` without an `icon` would be inline.
 * - Size: add `size?: "xs" | "sm"` (default `"xs"`), keyed into
 *   {@link EYEBROW_SIZE_CLASS_NAMES}.
 * - The callers waiting for them:
 *   - the feature eyebrow in {@link FeatureShowcase}: `as="span"` and
 *     `highlighted`, inside its `<h4>`;
 *   - the case-study header's kicker: `size="sm"` and `highlighted`;
 *   - {@link AdditionalActivities}' heading: `as="h3"`.
 */
export const Eyebrow = ({
  icon: Icon,
  highlighted = false,
  isCaption = false,
  className,
  children,
}: EyebrowProps) => {
  const RootElement = isCaption ? "figcaption" : "p";
  return (
    <RootElement
      className={twMerge(
        EYEBROW_SIZE_CLASS_NAMES.xs,
        "font-bold tracking-widest text-base-content/50 uppercase",
        // `flex` only with an icon, since `text-box-trim`
        // has no effect on flex containers
        Icon && "flex items-center gap-2",
        highlighted && "text-primary",
        isCaption && "text-center text-box-trim",
        className,
      )}
    >
      {Icon && <Icon aria-hidden className="size-4 shrink-0 text-primary" />}
      {children}
    </RootElement>
  );
};

export type CalloutProps = {
  /**
   * The label that introduces this {@link Callout} (e.g., "Disclaimer").
   */
  heading: string;

  /**
   * The icon to be displayed before the `heading`.
   * Omitted if no icon should be displayed.
   */
  icon?: LucideIcon;

  /**
   * The body of this {@link Callout}, which must be phrasing content.
   */
  children: ReactNode;
};

/**
 * Renders the specified `children` in bold beneath the specified
 * `heading` (preceded by the specified `icon`, if any) in a card.
 */
export const Callout = ({ heading, icon, children }: CalloutProps) => (
  <div className="card border border-base-content/10 bg-base-200">
    {/* `text-base` overrides the smaller font size of `card-body` */}
    <div className="card-body gap-3 p-5 text-base sm:p-6">
      <Eyebrow icon={icon}>{heading}</Eyebrow>
      <p>{children}</p>
    </div>
  </div>
);

export type CaptionProps = {
  /**
   * `true` if this {@link Caption} is detached from any `<figure>` and
   * thus rendered as a `<p>`, `false` otherwise (and by default).
   */
  detached?: boolean;

  /**
   * Classes for the `<figcaption>` (or `<p>`) of this {@link Caption}.
   * Applied after (and thus take precedence over) internal defaults.
   */
  className?: string;

  /**
   * The content of this {@link Caption}.
   */
  children: ReactNode;
};

/**
 * Renders the specified `children` as a caption centered beneath the visual
 * that it describes: the `<figcaption>` of the `<figure>` that contains this
 * component, or a `<p>` if it's `detached`.
 *
 * Note: This component uses `text-box-trim` (which clamps the top and bottom
 * of its bounding box to the cap height of the first line and the baseline of
 * the last line, respectively, making vertical spacing easier to optimize).
 */
export const Caption = ({
  detached = false,
  className,
  children,
}: CaptionProps) => {
  const RootElement = detached ? "p" : "figcaption";
  return (
    <RootElement
      className={twMerge(
        "px-4 text-center text-sm text-balance text-base-content/60 text-box-trim",
        className,
      )}
    >
      {children}
    </RootElement>
  );
};

export type TestimonialProps = {
  /**
   * The content of this {@link Testimonial}
   * (without surrounding quotation marks).
   */
  quote: string;

  /**
   * `true` if this {@link Testimonial} should be visually
   * emphasized, `false` otherwise (and by default).
   */
  featured?: boolean;

  /**
   * The attribution to be displayed beneath the `quote`.
   */
  children?: ReactNode;
};

/**
 * Renders the specified `quote` as a callout,
 * followed by the specified attribution (if any).
 */
export const Testimonial = ({
  quote,
  featured = false,
  children,
}: TestimonialProps) => (
  <figure
    className={twMerge(
      "card border border-base-content/10 bg-base-200",
      featured && "border-primary/40",
    )}
  >
    <div className="card-body gap-4 p-5 sm:p-6">
      <Quote aria-hidden className="size-5 fill-current text-primary" />
      <blockquote
        className={twMerge(
          "text-base font-semibold",
          featured && "text-lg leading-snug sm:text-2xl",
        )}
      >
        {quote}
      </blockquote>
      {children && <figcaption>{children}</figcaption>}
    </div>
  </figure>
);

export type ClientLogoProps = {
  /**
   * The {@link Client} whose logo is
   * to be rendered in this {@link ClientLogo}.
   */
  client: Client;

  /**
   * `true` if the logo should be rendered at 48px (the size of a
   * {@link TeamMember}'s portrait) rather than 40px, `false` otherwise
   * (and by default).
   */
  large?: boolean;
};

/**
 * Renders the logo of the specified {@link Client} in a squircle.
 * Hidden from ATs because the name of the {@link Client} should
 * always be displayed alongside it.
 */
export const ClientLogo = ({
  client: { logo },
  large = false,
}: ClientLogoProps) => (
  <Image
    src={logo}
    alt=""
    width={256}
    height={256}
    sizes={large ? "48px" : "40px"}
    aria-hidden
    className={twMerge(
      "mask size-10 shrink-0 mask-squircle",
      large && "size-12",
    )}
  />
);
