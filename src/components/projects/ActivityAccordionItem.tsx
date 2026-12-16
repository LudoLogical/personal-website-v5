import type { ReactNode } from "react";
import HyphenSafe from "@/components/text/HyphenSafe";
import Paragraph from "@/components/text/Paragraph";

/**
 * A design or research activity undertaken during
 * a project presented in a case study.
 */
export type FeaturedActivity = {
  /**
   * The name of this {@link FeaturedActivity}.
   */
  name: string;

  /**
   * A summary of what this {@link FeaturedActivity} was meant to accomplish.
   */
  purpose: ReactNode;
};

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
const ActivityAccordionItem = ({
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
      <h3 className="text-lg leading-snug font-semibold">
        <HyphenSafe>{name}</HyphenSafe>
      </h3>
    </summary>
    <div className="collapse-content pb-6">
      <div className="flex flex-col gap-6">
        {purpose && <Paragraph>{purpose}</Paragraph>}
        {children}
      </div>
    </div>
  </details>
);

export default ActivityAccordionItem;
