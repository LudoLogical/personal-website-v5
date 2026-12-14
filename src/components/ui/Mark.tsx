import Image from "next/image";
import { twMerge } from "@/lib/twMerge";

/**
 * Computes the initials of the specified `name` from its first two words,
 * ignoring any parentheticals (e.g., "B" for "Bumble (Concept)").
 * @param name the name whose initials are to be computed
 * @returns the first character of each of the first two words of the `name`
 *          that aren't inside parentheses, concatenated
 */
const getInitials = (name: string): string =>
  name
    .replace(/\([^)]*\)/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

export type MarkProps = {
  /**
   * The name of the person or organization represented by this
   * {@link Mark}, whose initials are rendered if the `graphic` is omitted.
   */
  name: string;

  /**
   * The path (in `public/`) to a square image (e.g., an organization's logo
   * or a person's photo) to be rendered in this {@link Mark}. If omitted,
   * the initials of the `name` are rendered as a placeholder instead.
   */
  graphic?: string;

  /**
   * `true` if this {@link Mark} should be rendered at 40px (`size-10`)
   * rather than 48px (`size-12`), `false` otherwise (and by default).
   */
  small?: boolean;

  /**
   * Classes for the container `<span>` of this {@link Mark}.
   */
  className?: string;
};

/**
 * Renders the specified `graphic` (or the initials of the specified `name`,
 * if no `graphic` is specified) in a squircle. Hidden from ATs because the
 * `name` should always be displayed alongside it.
 */
const Mark = ({ name, graphic, small = false, className }: MarkProps) => (
  <span
    aria-hidden
    className={twMerge(
      "mask grid size-12 shrink-0 place-items-center bg-base-content/10 mask-squircle",
      small && "size-10",
      className,
    )}
  >
    {graphic ? (
      <Image
        src={graphic}
        alt=""
        width={256}
        height={256}
        className="size-full object-cover"
      />
    ) : (
      <span className="text-sm font-bold text-base-content/60">
        {getInitials(name)}
      </span>
    )}
  </span>
);

export default Mark;
