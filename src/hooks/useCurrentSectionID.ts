import { useEffect, useState } from "react";
import type { default as Section } from "@/components/sections/Section";
import type { default as Subsection } from "@/components/sections/Subsection";
import type { default as TableOfContents } from "@/components/sections/TableOfContents";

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

export default useCurrentSectionID;
