import { QuoteIcon } from "lucide-react";
import type { ReactNode } from "react";
import ExternalLink from "@/components/text/ExternalLink";
import Card, { type Tone } from "@/components/ui/Card";
import type { default as Mark } from "@/components/ui/Mark";
import { twMerge } from "@/lib/twMerge";

/**
 * A statement made about a project or a person (e.g., praise).
 */
export type Quote = {
  /**
   * The content of this {@link Quote} (without surrounding quotation marks).
   */
  text: string;

  /**
   * The person to whom this {@link Quote} is attributed.
   * Omitted if it isn't attributed to anyone in particular.
   */
  attribution?: {
    /**
     * The full name of said person.
     */
    name: string;

    /**
     * A webpage about said person (e.g., their LinkedIn profile), to which
     * their `name` links. Omitted if their `name` shouldn't link anywhere.
     */
    href?: string;

    /**
     * The title of said person (e.g., their role and organization).
     * Omitted if their `name` (e.g., "CodeDay Labs alum") says enough.
     */
    title?: string;

    /**
     * An image (e.g., a {@link Mark}) to be displayed to the left of
     * the `name` and `title`. Omitted if no such image should be displayed.
     */
    mark?: ReactNode;
  };

  /**
   * `true` if this {@link Quote} should be visually
   * emphasized, `false` otherwise (and by default).
   */
  featured?: boolean;
};

/**
 * Renders the specified {@link Quote} on a {@link Card}, beneath a quotation
 * mark. An attributed {@link Quote} is a `<figure>` whose `<figcaption>`
 * holds its attribution, and any other a bare `<blockquote>`.
 */
const QuoteCard = ({
  quote: { text, attribution, featured = false },
  tone,
}: {
  quote: Quote;
  tone: Tone;
}) => {
  const blockquote = (
    <blockquote
      className={twMerge(
        "font-semibold",
        featured && "text-lg leading-snug sm:text-2xl",
      )}
    >
      {text}
    </blockquote>
  );

  return (
    <Card
      tone={tone}
      className={twMerge("gap-4", featured && "border-primary/40")}
    >
      <QuoteIcon aria-hidden className="size-5 fill-current text-primary" />
      {attribution ? (
        <figure className="flex flex-col gap-4">
          {blockquote}
          <figcaption className="flex items-center gap-3">
            {attribution.mark}
            <div className="flex flex-col text-sm text-base-content/70">
              <span className="text-base font-bold text-base-content">
                {attribution.href ? (
                  <ExternalLink kind="underline" href={attribution.href}>
                    {attribution.name}
                  </ExternalLink>
                ) : (
                  attribution.name
                )}
              </span>
              {attribution.title && <span>{attribution.title}</span>}
            </div>
          </figcaption>
        </figure>
      ) : (
        blockquote
      )}
    </Card>
  );
};

export type TestimonialsBodyProps = {
  /**
   * The {@link Quote}s to be rendered in this {@link TestimonialsBody}, in
   * order from top to bottom (column by column from `sm` up).
   */
  quotes: Quote[];

  /**
   * The {@link Tone} of every {@link Card} in
   * this {@link TestimonialsBody}. Defaults to `"normal"`.
   */
  tone?: Tone;
};

/**
 * Renders each of the specified {@link Quote}s on a {@link Card} beneath a
 * quotation mark, with its attribution (if any) beneath it and its `featured`
 * styling (if any). A single {@link Quote} is rendered as a lone {@link Card},
 * and several are rendered as a list that flows into two columns from `sm` up.
 */
const TestimonialsBody = ({
  quotes,
  tone = "normal",
}: TestimonialsBodyProps) =>
  quotes.length === 1 ? (
    <QuoteCard quote={quotes[0]} tone={tone} />
  ) : (
    <ul className="columns-1 gap-4 sm:columns-2">
      {quotes.map((quote) => (
        // `mb-* last:mb-0` instead of `gap-y-*` on the
        // parent `<ul>` b/c `columns` can't space their rows
        <li key={quote.text} className="mb-4 break-inside-avoid last:mb-0">
          <QuoteCard quote={quote} tone={tone} />
        </li>
      ))}
    </ul>
  );

export default TestimonialsBody;
