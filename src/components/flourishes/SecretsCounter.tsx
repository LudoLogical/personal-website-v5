"use client";

import { Trophy } from "lucide-react";
import {
  useAffordanceVisits,
  type AffordanceVisitsProvider,
  type default as HoverOrTapAffordance,
} from "@/components/flourishes/HoverOrTapAffordance";
import Eyebrow from "@/components/text/Eyebrow";
import { twMerge } from "@/lib/twMerge";

/**
 * Renders a game-style tally of found secrets (i.e., visited
 * {@link HoverOrTapAffordance}s within the enclosing
 * {@link AffordanceVisitsProvider}) as a label followed by a row of dashed
 * circular slots that fill in, in order, as secrets are found, and a count.
 * Once every secret is found, the label and slots change to celebrate.
 *
 * Invisible until the {@link HoverOrTapAffordance}s have registered (i.e.,
 * hydrated), at which point it fades in. Hidden from ATs, since the
 * {@link HoverOrTapAffordance}s that it tallies only respond to pointers.
 */
const SecretsCounter = () => {
  const { numAffordances, numVisited } = useAffordanceVisits();

  const isComplete = numAffordances > 0 && numVisited >= numAffordances;

  return (
    <div
      aria-hidden
      className={twMerge(
        "flex items-center gap-2.5 text-[0.625rem] leading-none transition-opacity delay-2000 duration-300 motion-reduce:transition-none xs:gap-3 xs:text-xs xl:gap-3.5 xl:text-sm",
        numAffordances === 0 && "opacity-0",
      )}
    >
      <Eyebrow
        as="span"
        highlighted={isComplete}
        // `text-[length:inherit]` so that the root's responsive font size applies
        className="flex items-center gap-2.5 text-[length:inherit] xs:gap-3 xl:gap-3.5"
      >
        {/* Springs in once every secret is found */}
        <Trophy
          className={twMerge(
            "size-3.5 shrink-0 transition-[scale,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none xs:size-4 xl:size-5",
            // `-me-*` cancels its own width and the gap so that the label sits flush
            isComplete
              ? "scale-100 opacity-100"
              : "-me-5.75 scale-0 opacity-0 xs:-me-7 xl:-me-8.75",
          )}
        />
        <span className="leading-none">
          {isComplete ? "All secrets found!" : "Secrets found"}
        </span>
      </Eyebrow>
      <span className="flex gap-1.25 xs:gap-1.5 xl:gap-2">
        {Array.from({ length: numAffordances }, (_, i) => (
          <span
            key={i}
            className={twMerge(
              "size-3 rounded-full border-2 border-dashed border-secondary transition-[scale,background-color,border-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none xs:size-3.5 xl:size-4.5",
              i < numVisited && "scale-110 border-solid bg-secondary",
              isComplete && "border-primary bg-primary glow-primary",
            )}
          />
        ))}
      </span>
      <span className="font-bold text-base-content/50 tabular-nums">
        {numVisited}/{numAffordances}
      </span>
    </div>
  );
};

export default SecretsCounter;
