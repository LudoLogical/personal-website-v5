import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { default as Caption } from "@/components/text/Caption";
import { twMerge } from "@/lib/twMerge";

export type EyebrowProps = {
  /**
   * The `id` of the root element of this {@link Eyebrow} (e.g., for
   * `aria-labelledby`). Omitted if no `id` is necessary.
   */
  id?: string;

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
  as?: "dt" | "figcaption" | "h2" | "h3" | "h4" | "p" | "span";

  /**
   * `true` if the text of this {@link Eyebrow} should be rendered in
   * the primary color (like its `icon`), `false` otherwise (and by default).
   */
  highlighted?: boolean;

  /**
   * `true` if the text of this {@link Eyebrow} should be rendered in
   * `text-sm` (e.g., for a page's kicker) rather than `text-xs` and
   * followed by a bottom margin, `false` otherwise (and by default).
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
const Eyebrow = ({
  id,
  icon: Icon,
  as: RootElement = "p",
  highlighted = false,
  large = false,
  className,
  children,
}: EyebrowProps) => (
  <RootElement
    id={id}
    className={twMerge(
      "text-xs font-bold tracking-widest text-base-content/50 uppercase",
      large && "mb-3 text-sm",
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

export default Eyebrow;
