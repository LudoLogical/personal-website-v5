import { QuoteIcon } from "lucide-react";
import type { ReactNode } from "react";
import ExternalLink from "@/components/ExternalLink";
import { twMerge } from "@/lib/twMerge";
import { Eyebrow, Paragraph } from "./atoms";
import type { Figure } from "./figures";
import type { ActivityAccordionItem } from "./sections";
import type { Callout, CardItem, Quote } from "./types";

/**
 * The surface on which a {@link Card} sits, which sets its background:
 * `"normal"` (`bg-base-200`) for the page itself, or `"inset"` (`bg-base-100`)
 * for a `bg-base-200` surface, such as an {@link ActivityAccordionItem}.
 */
type Tone = "normal" | "inset";

/**
 * The background class of a {@link Card}, by {@link Tone}.
 */
const TONE_CLASS_NAMES: Record<Tone, string> = {
  normal: "bg-base-200",
  inset: "bg-base-100",
};

/**
 * The classes that lay out a {@link CardsBody}
 * from `sm` up, by its number of columns.
 */
const COLUMNS_CLASS_NAMES: Record<2 | 3, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
};

export type CardProps = {
  /**
   * The {@link Tone} of this {@link Card}. Defaults to `"normal"`.
   */
  tone?: Tone;

  /**
   * `true` if this {@link Card} should have no padding (e.g., because its
   * content pads itself), `false` otherwise (and by default).
   */
  flush?: boolean;

  /**
   * Classes for the container `<div>` of this {@link Card} (e.g., its
   * gap, or padding of its own). Applied after (and thus take precedence
   * over) internal defaults.
   */
  className?: string;

  /**
   * The content of this {@link Card}, which is laid out in a column.
   */
  children: ReactNode;
};

/**
 * Renders the specified `children` in a column on a bordered, rounded card
 * whose background follows its `tone`. It's padded by 20px (24px from `sm`
 * up), unless it's `flush`. Unlike daisyUI's `card-body`, it doesn't shrink
 * its text.
 */
export const Card = ({
  tone = "normal",
  flush = false,
  className,
  children,
}: CardProps) => (
  <div
    className={twMerge(
      "flex flex-col rounded-box border border-base-content/10",
      TONE_CLASS_NAMES[tone],
      !flush && "p-5 sm:p-6",
      className,
    )}
  >
    {children}
  </div>
);

export type CalloutBodyProps = {
  /**
   * The {@link Callout} to be rendered in this {@link CalloutBody}.
   */
  callout: Callout;

  /**
   * The {@link Tone} of the {@link Card} on which
   * the `callout` sits. Defaults to `"normal"`.
   */
  tone?: Tone;
};

/**
 * Renders the specified {@link Callout} on a {@link Card}, laid out by its
 * `kind`: for `"eyebrow"`, its `heading` (preceded by its `icon`, if any) as
 * an {@link Eyebrow} above its `body`; for `"mark"`, its `icon`, enlarged,
 * beside its `body`, which is set as a {@link Paragraph}.
 */
export const CalloutBody = ({ callout, tone = "normal" }: CalloutBodyProps) => {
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
      <Eyebrow icon={icon}>{heading}</Eyebrow>
      <p>{body}</p>
    </Card>
  );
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
                <ExternalLink kind="underline" href={attribution.href}>
                  {attribution.name}
                </ExternalLink>
              </span>
              <span>{attribution.title}</span>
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
export const TestimonialsBody = ({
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

export type CardsBodyProps = {
  /**
   * The {@link CardItem}s to be rendered in this {@link CardsBody},
   * in order from left to right, then from top to bottom.
   */
  cards: CardItem[];

  /**
   * The number of columns in which the `cards` are laid out from `sm` up.
   * Omitted if they should be stacked in one column at every width.
   */
  columns?: 2 | 3;

  /**
   * The level of the heading (`<h3>` or `<h4>`) that holds each card's
   * `title`, which should be one below that of the heading of the section
   * that contains this {@link CardsBody}. Defaults to 3.
   */
  headingLevel?: 3 | 4;

  /**
   * The {@link Tone} of every {@link Card} in
   * this {@link CardsBody}. Defaults to `"normal"`.
   */
  tone?: Tone;
};

/**
 * Renders the specified {@link CardItem}s as a grid of equally tall
 * {@link Card}s, each holding its `icon` (if any), its `title` as a heading,
 * and its `body`. Its {@link Figure} renders any caption beneath it.
 */
export const CardsBody = ({
  cards,
  columns,
  headingLevel = 3,
  tone = "normal",
}: CardsBodyProps) => {
  const TitleElement = `h${headingLevel}` as const;
  return (
    <ul
      className={twMerge("grid gap-4", columns && COLUMNS_CLASS_NAMES[columns])}
    >
      {cards.map(({ icon: Icon, title, body }) => (
        <li key={title}>
          {/* `h-full` so that every card in a row is as tall as the row */}
          <Card tone={tone} className="h-full gap-2">
            {Icon && <Icon aria-hidden className="mb-1 size-6 text-primary" />}
            <TitleElement className="text-sm leading-snug font-bold">
              {title}
            </TitleElement>
            <p className="text-sm text-base-content/75">{body}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
};
