import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import Eyebrow from "@/components/text/Eyebrow";
import Paragraph from "@/components/text/Paragraph";
import Card, { type Tone } from "@/components/ui/Card";

/**
 * A short note that is set apart from the body copy of a page.
 */
export type Callout =
  | {
      /**
       * The layout of this {@link Callout}:
       * - `"eyebrow"`: the `heading` (preceded by the `icon`,
       *                if any) as an eyebrow above the `body`
       * - `"mark"`: the `icon`, enlarged, beside the `body`,
       *             which is set as body copy
       */
      kind: "eyebrow";

      /**
       * The label that introduces this {@link Callout}
       * (e.g., "Guiding Question").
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
      body: ReactNode;
    }
  | {
      kind: "mark"; // inherits doc comment from other branch

      /**
       * The icon to be displayed beside the `body`.
       */
      icon: LucideIcon;

      body: ReactNode; // inherits doc comment from other branch
    };

export type CalloutBodyProps = {
  /**
   * The {@link Callout} to be rendered in this {@link CalloutBody}.
   */
  callout: Callout;

  /**
   * The level of the heading (`<h3>` or `<h4>`) that holds the `heading` of
   * the `callout`, which should be one below that of the heading of the
   * section that contains this {@link CalloutBody}. Ignored for a `"mark"`
   * {@link Callout}, which has no `heading`. Defaults to 3.
   */
  headingLevel?: 3 | 4;

  /**
   * The {@link Tone} of the {@link Card} on which
   * the `callout` sits. Defaults to `"normal"`.
   */
  tone?: Tone;
};

/**
 * Renders the specified {@link Callout} on a {@link Card}, laid out by its
 * `kind`: for `"eyebrow"`, its `heading` (preceded by its `icon`, if any) as
 * an {@link Eyebrow} heading above its `body`; for `"mark"`, its `icon`,
 * enlarged, beside its `body`, which is set as a {@link Paragraph}.
 */
const CalloutBody = ({
  callout,
  headingLevel = 3,
  tone = "normal",
}: CalloutBodyProps) => {
  if (callout.kind === "mark") {
    const { icon: Icon, body } = callout;
    return (
      <Card tone={tone} className="flex-row items-center gap-5">
        <Icon aria-hidden className="size-8 shrink-0 text-primary" />
        <Paragraph>{body}</Paragraph>
      </Card>
    );
  }

  const { heading, icon, body } = callout;
  return (
    <Card tone={tone} className="gap-3">
      <Eyebrow icon={icon} as={`h${headingLevel}`}>
        {heading}
      </Eyebrow>
      <p>{body}</p>
    </Card>
  );
};

export default CalloutBody;
