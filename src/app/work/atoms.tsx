import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { twMerge } from "@/lib/twMerge";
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
   * The element of this {@link Eyebrow}. A `"span"` is displayed as a block,
   * like the others. A `"figcaption"` captions the `<figure>` that contains
   * it and is thus centered and trimmed like a {@link Caption}.
   * Defaults to `"p"`.
   */
  as?: "dt" | "figcaption" | "h3" | "p" | "span";

  /**
   * `true` if the text of this {@link Eyebrow} should be rendered in
   * the primary color (like its `icon`), `false` otherwise (and by default).
   */
  highlighted?: boolean;

  /**
   * `true` if the text of this {@link Eyebrow} should be rendered in
   * `text-sm` (e.g., for a page's kicker) rather than `text-xs`,
   * `false` otherwise (and by default).
   */
  large?: boolean;

  /**
   * Classes for the root element (the `as` element) of this {@link Eyebrow}.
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
 */
export const Eyebrow = ({
  icon: Icon,
  as: RootElement = "p",
  highlighted = false,
  large = false,
  className,
  children,
}: EyebrowProps) => (
  <RootElement
    className={twMerge(
      "text-xs font-bold tracking-widest text-base-content/50 uppercase",
      large && "text-sm",
      RootElement === "span" && "block",
      // `flex` only with an icon, since `text-box-trim`
      // has no effect on flex containers
      Icon && "flex items-center gap-2",
      highlighted && "text-primary",
      RootElement === "figcaption" && "text-center text-box-trim",
      className,
    )}
  >
    {Icon && <Icon aria-hidden className="size-4 shrink-0 text-primary" />}
    {children}
  </RootElement>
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
