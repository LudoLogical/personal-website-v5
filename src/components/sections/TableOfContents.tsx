"use client";

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { default as Section } from "@/components/sections/Section";
import type { default as Subsection } from "@/components/sections/Subsection";
import HyphenSafe from "@/components/text/HyphenSafe";
import useCurrentSectionID from "@/hooks/useCurrentSectionID";

/**
 * A heading that labels a {@link Section} or {@link Subsection} of a page.
 */
export type Heading = {
  /**
   * The `id` of the `<section>`{@link Section} or
   * {@link Subsection} that this {@link Heading} labels.
   */
  id: string;

  /**
   * The text of this {@link Heading}.
   */
  label: string;
};

/**
 * A {@link Heading} that labels a top-level {@link Section} of a page.
 */
export type SectionHeading = Heading & {
  /**
   * The {@link Heading}s of the {@link Subsection}s that fall under this
   * {@link SectionHeading}, if any.
   */
  subheadings?: Heading[];

  /**
   * The icon to be displayed before the `label` of this {@link SectionHeading}
   * in the secondary color, in which case the `label` is displayed in the base
   * color instead of the primary color. Omitted if no icon should be displayed.
   * Note: A {@link SectionHeading} with an `icon` can't be passed to a
   * {@link TableOfContents} from a server component, since the `icon`
   * (a component) can't be serialized.
   */
  icon?: LucideIcon;
};

/**
 * Lists the `id`s of the specified `heading`s
 * and all of their `subheadings`, in document order.
 * @param headings the {@link SectionHeading}s whose `id`s are to be listed
 * @returns the list of `id`s
 */
const getIDs = (headings: SectionHeading[]): string[] =>
  headings.flatMap(({ id, subheadings = [] }) => [
    id,
    ...subheadings.map((subheading) => subheading.id),
  ]);

/**
 * Renders a daisyUI `menu` item that links to the specified {@link Heading}.
 * @param heading the {@link Heading} to which the menu item should refer
 * @param currentSectionID the `id` of the section that
 *                         is currently being read, if any
 * @param children the sub-menu to be nested beneath the `menu` item, if any
 * @returns the rendered `menu` item
 */
const renderItem = (
  { id, label }: Heading,
  currentSectionID: string | null,
  children?: ReactNode,
) => (
  <li key={id}>
    {/* `aria-current` -> highlighted by daisyUI */}
    <a
      href={`#${id}`}
      aria-current={id === currentSectionID ? "location" : undefined}
    >
      <HyphenSafe>{label}</HyphenSafe>
    </a>
    {children}
  </li>
);

export type TableOfContentsProps = {
  /**
   * The {@link SectionHeading}s to be listed in this
   * {@link TableOfContents}, in document order.
   */
  headings: SectionHeading[];

  /**
   * The {@link Heading} of a closing part of the page that isn't one of the
   * `headings` (e.g., links at the end of its last section), to be listed
   * after them and set apart by a divider. Omitted if there is none.
   */
  closingHeading?: Heading;

  /**
   * Classes for the container `<nav>` of this {@link TableOfContents}.
   */
  className?: string;
};

/**
 * Renders links to the specified `headings`, each followed by
 * an indented list of links to its `subheadings` (if any), and
 * then a divider and a link to the `closingHeading` (if any).
 *
 * The link to the section that the user is currently reading (i.e., the
 * last one whose top edge has scrolled close to the top of the viewport)
 * is highlighted and marked as the `aria-current` location.
 */
const TableOfContents = ({
  headings,
  closingHeading,
  className,
}: TableOfContentsProps) => {
  const currentSectionID = useCurrentSectionID([
    ...getIDs(headings),
    ...(closingHeading ? [closingHeading.id] : []),
  ]);
  return (
    <nav aria-label="Table of contents" className={className}>
      {/* `whitespace-normal` must be forced on sub-menus b/c
          daisyUI prevents *all* nested items from wrapping */}
      <ul className="menu w-full rounded-box border border-base-content/10 bg-base-200 p-2 text-base-content/70 [&_ul]:whitespace-normal">
        {headings.map(({ subheadings, ...heading }) =>
          renderItem(
            heading,
            currentSectionID,
            subheadings && (
              <ul>
                {subheadings.map((subheading) =>
                  renderItem(subheading, currentSectionID),
                )}
              </ul>
            ),
          ),
        )}
        {closingHeading && (
          <>
            {/* daisyUI draws an empty `menu` item as a divider; hidden b/c
                a list may only contain list items, not separators */}
            <li aria-hidden />
            {renderItem(closingHeading, currentSectionID)}
          </>
        )}
      </ul>
    </nav>
  );
};

export default TableOfContents;
