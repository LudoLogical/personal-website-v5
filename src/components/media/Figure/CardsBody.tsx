import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import HyphenSafe from "@/components/text/HyphenSafe";
import Card, { type Tone } from "@/components/ui/Card";
import { twMerge } from "@/lib/twMerge";
import type { default as Figure } from "./Figure";

/**
 * A short item (e.g., a service or a principle) to be presented on a card.
 */
export type CardItem = {
  /**
   * The icon to be displayed above the `title`.
   * Omitted if no icon should be displayed.
   */
  icon?: LucideIcon;

  /**
   * The name of this {@link CardItem}, which heads its card.
   */
  title: string;

  /**
   * A description of this {@link CardItem}, which must be phrasing content.
   */
  body: ReactNode;
};

/**
 * The classes that lay out a {@link CardsBody}
 * from `sm` up, by its number of columns.
 */
const COLUMNS_CLASS_NAMES: Record<1 | 2 | 3, string> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
};

export type CardsBodyProps = {
  /**
   * The {@link CardItem}s to be rendered in this {@link CardsBody},
   * in order from left to right, then from top to bottom.
   */
  cards: CardItem[];

  /**
   * The number of columns in which the `cards` are laid out from `sm`
   * up, below which they're stacked in one column. Defaults to 1.
   */
  columns?: 1 | 2 | 3;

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
const CardsBody = ({
  cards,
  columns = 1,
  headingLevel = 3,
  tone = "normal",
}: CardsBodyProps) => {
  const TitleElement = `h${headingLevel}` as const;
  return (
    <ul className={twMerge("grid gap-4", COLUMNS_CLASS_NAMES[columns])}>
      {cards.map(({ icon: Icon, title, body }) => (
        <li key={title}>
          {/* `h-full` so that every card in a row is as tall as the row */}
          <Card tone={tone} className="h-full gap-2">
            {Icon && <Icon aria-hidden className="mb-1 size-6 text-primary" />}
            <TitleElement className="text-sm leading-snug font-bold">
              <HyphenSafe>{title}</HyphenSafe>
            </TitleElement>
            <p className="text-sm text-base-content/75">{body}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
};

export default CardsBody;
