"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Section, Subsection } from "./sections";
import type { Heading, SectionHeading } from "./types";

/**
 * The distance, in pixels, between the top of the viewport and the line
 * that the top edge of a section must cross for a {@link TableOfContents}
 * to consider that section to be the one currently being read.
 *
 * Note: This value must exceed the `scroll-mt` of every {@link Section}
 * and {@link Subsection} so that following a link to a section is guaranteed
 * to make that section current.
 */
const READING_THRESHOLD_OFFSET = 256;

/**
 * The distance, in pixels, from the bottom of the page within which
 * a {@link TableOfContents} considers the page to be scrolled to the
 * bottom (which absorbs fractional scroll offsets when zoomed).
 */
const SCROLL_BOTTOM_TOLERANCE = 2;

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
 * Tracks which of the elements with the specified `id`s is currently
 * being read (defined as the last such element that appears above the
 * line defined by {@link READING_THRESHOLD_OFFSET}, or the last element
 * outright once the page is scrolled to the bottom, since elements near
 * the bottom may never reach that line). Updates whenever the page
 * scrolls or the viewport is resized.
 * @param ids the `id`s of the elements to be tracked, in document order
 * @returns the `id` of the element currently being read, or `null` if
 *          the page isn't scrolled to the bottom and none of the
 *          elements' top edges have reached the
 *          {@link READING_THRESHOLD_OFFSET}.
 */
const useCurrentSectionID = (ids: string[]): string | null => {
  const [currentSectionID, setCurrentSectionID] = useState<string | null>(null);

  // Keyed by value so receiving an identical copy won't re-run the effect
  const serializedIDs = JSON.stringify(ids);

  useEffect(() => {
    const sections = (JSON.parse(serializedIDs) as string[])
      .map((id) => document.getElementById(id))
      .filter((section) => section !== null);
    let pendingFrameRequestID = 0;

    const handleScroll = () => {
      pendingFrameRequestID = 0;
      const isScrolledToBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - SCROLL_BOTTOM_TOLERANCE;
      const currentSection = isScrolledToBottom
        ? sections.at(-1)
        : sections.findLast(
            (section) =>
              section.getBoundingClientRect().top <= READING_THRESHOLD_OFFSET,
          );
      setCurrentSectionID(currentSection?.id ?? null);
    };

    // Throttle to one `handleScroll()` invocation per frame
    const onScroll = () => {
      if (!pendingFrameRequestID) {
        pendingFrameRequestID = requestAnimationFrame(handleScroll);
      }
    };

    // Run immediately because the page may have
    // loaded partway down (e.g., at an anchor tag)
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(pendingFrameRequestID);
    };
  }, [serializedIDs]);

  return currentSectionID;
};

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
      {label}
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
   * The {@link Heading} of a closing part of the case study that isn't one
   * of the `headings` (e.g., links at the end of its last section), to be
   * listed after them and set apart by a divider. Omitted if there is none.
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
export const TableOfContents = ({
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
