import { Grid3x3, KeyRound } from "lucide-react";
import ExternalLink from "@/components/text/ExternalLink";
import Eyebrow from "@/components/text/Eyebrow";
import HyphenSafe from "@/components/text/HyphenSafe";
import Card from "@/components/ui/Card";
import { twMerge } from "@/lib/twMerge";

/**
 * How hard a {@link Crossword} is to solve.
 */
export enum Difficulty {
  Easy = "easy",
  Medium = "medium",
  Hard = "hard",
}

/**
 * The number of filled squares that depict each {@link Difficulty},
 * out of one per {@link Difficulty}.
 */
const DIFFICULTY_LEVELS: Record<Difficulty, number> = {
  [Difficulty.Easy]: 1,
  [Difficulty.Medium]: 2,
  [Difficulty.Hard]: 3,
};

/**
 * The number of squares in the depiction of a {@link Difficulty}.
 */
const NUM_DIFFICULTY_LEVELS = Object.keys(DIFFICULTY_LEVELS).length;

/**
 * A crossword puzzle, along with its solution.
 */
export type Crossword = {
  /**
   * The title of this {@link Crossword}.
   */
  title: string;

  /**
   * The {@link Difficulty} of this {@link Crossword}.
   */
  difficulty: Difficulty;

  /**
   * The URL of the blank puzzle of this {@link Crossword}.
   */
  puzzleURL: string;

  /**
   * The URL of the solution to this {@link Crossword}.
   */
  solutionURL: string;
};

export type CrosswordCardProps = {
  /**
   * The {@link Crossword} to be rendered by this {@link CrosswordCard}.
   */
  crossword: Crossword;
};

/**
 * Renders the specified {@link Crossword} as a card that shows its title and
 * {@link Difficulty} and links to its puzzle and its solution, both of which
 * open in a new tab. Depending on the card's width, these sit in a row (with
 * the {@link Difficulty} centered), in a column, or in between: the title
 * above the {@link Difficulty} on the left, and the links on the right.
 */
const CrosswordCard = ({
  crossword: { title, difficulty, puzzleURL, solutionURL },
}: CrosswordCardProps) => (
  <Card flush className="@container px-5 py-3.5">
    <div className="grid items-center gap-x-5 gap-y-3 @lg:grid-cols-[minmax(0,1fr)_auto] @2xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
      <h3 className="text-lg font-bold">
        <HyphenSafe>{title}</HyphenSafe>
      </h3>
      {/* `w-33` so that the squares line up across cards */}
      <p className="flex w-33 items-center gap-2.5 @lg:col-start-1 @lg:row-start-2 @2xl:col-start-2 @2xl:row-start-1">
        <span aria-hidden className="flex gap-0.75">
          {Array.from({ length: NUM_DIFFICULTY_LEVELS }, (_, i) => (
            <span
              key={i}
              className={twMerge(
                "size-3.5 rounded-xs bg-base-content/15",
                i < DIFFICULTY_LEVELS[difficulty] && "bg-primary",
              )}
            />
          ))}
        </span>
        <Eyebrow as="span">
          <span className="sr-only">Difficulty: </span>
          {difficulty}
        </Eyebrow>
      </p>
      <span className="flex gap-2 @lg:col-start-2 @lg:row-span-2 @lg:row-start-1 @2xl:col-start-3 @2xl:row-span-1 @2xl:justify-self-end">
        <ExternalLink kind="icon-button" icon={Grid3x3} href={puzzleURL}>
          Puzzle
        </ExternalLink>
        <ExternalLink kind="icon-button" icon={KeyRound} href={solutionURL}>
          Solution
        </ExternalLink>
      </span>
    </div>
  </Card>
);

export default CrosswordCard;
