import { Quote, type LucideIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import type { Client, TeamMember } from "./types";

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
   * The text of this {@link Eyebrow}.
   */
  children: ReactNode;
};

/**
 * Renders the specified `children` as a small, uppercase label
 * preceded by the specified `icon` (if any) in the primary color.
 */
export const Eyebrow = ({ icon: Icon, children }: EyebrowProps) => (
  <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-base-content/50 uppercase">
    {Icon && <Icon aria-hidden className="size-4 shrink-0 text-primary" />}
    {children}
  </p>
);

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
   * The content of this {@link Caption}.
   */
  children: ReactNode;
};

/**
 * Renders the specified `children` as a caption for the `<figure>` that
 * contains this component, centered beneath the visual that it describes.
 *
 * Note: This component uses `text-box-trim` (which clamps the top and bottom
 * of its bounding box to the cap height of the first line and the baseline of
 * the last line, respectively, making vertical spacing easier to optimize).
 */
export const Caption = ({ children }: CaptionProps) => (
  <figcaption className="px-4 text-center text-sm text-balance text-base-content/60 text-box-trim">
    {children}
  </figcaption>
);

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
