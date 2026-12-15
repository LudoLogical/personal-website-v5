"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { default as HoverOrTapAffordance } from "./HoverOrTapAffordance";

/**
 * The visits of the {@link HoverOrTapAffordance}s within an
 * {@link AffordanceVisitsProvider}, along with the means to report them.
 */
export type AffordanceVisits = {
  /**
   * The number of {@link HoverOrTapAffordance}s
   * that are currently registered.
   */
  numAffordances: number;

  /**
   * The number of registered {@link HoverOrTapAffordance}s
   * that have been visited.
   */
  numVisited: number;

  /**
   * Registers the {@link HoverOrTapAffordance} with the specified `id`.
   * @param id the unique ID of the {@link HoverOrTapAffordance}
   *           to be registered
   * @returns a function that unregisters said {@link HoverOrTapAffordance}
   *          and forgets whether it was visited
   */
  registerAffordance: (id: string) => () => void;

  /**
   * Marks the {@link HoverOrTapAffordance} with the specified `id` as visited.
   * @param id the unique ID of the {@link HoverOrTapAffordance}
   *           that has been visited
   */
  markVisited: (id: string) => void;
};

/**
 * The context through which an {@link AffordanceVisitsProvider} shares its
 * {@link AffordanceVisits}. Outside of a provider, it holds no-op defaults so
 * that {@link HoverOrTapAffordance}s can be used anywhere.
 */
const AffordanceVisitsContext = createContext<AffordanceVisits>({
  numAffordances: 0,
  numVisited: 0,
  registerAffordance: () => () => {},
  markVisited: () => {},
});

/**
 * Reads the {@link AffordanceVisits} of the nearest
 * enclosing {@link AffordanceVisitsProvider}.
 * @returns said {@link AffordanceVisits}, or no-op
 *          defaults if there is no such provider
 */
export const useAffordanceVisits = (): AffordanceVisits =>
  useContext(AffordanceVisitsContext);

export type AffordanceVisitsProviderProps = {
  /**
   * The content within which the visits of
   * {@link HoverOrTapAffordance}s should be tracked.
   */
  children: ReactNode;
};

/**
 * Renders the specified `children` and tracks which of the
 * {@link HoverOrTapAffordance}s among them have been visited,
 * sharing the tally through `useAffordanceVisits()`.
 * Renders no DOM of its own.
 *
 * Each {@link HoverOrTapAffordance} registers itself while mounted,
 * so the tally is empty until the `children` have hydrated.
 */
const AffordanceVisitsProvider = ({
  children,
}: AffordanceVisitsProviderProps) => {
  const [registeredIDs, setRegisteredIDs] = useState<ReadonlySet<string>>(
    new Set(),
  );
  const [visitedIDs, setVisitedIDs] = useState<ReadonlySet<string>>(new Set());

  // Stable so that consumers' registration effects don't re-run
  const registerAffordance = useCallback((id: string) => {
    setRegisteredIDs((previousValue) => new Set(previousValue).add(id));
    return () => {
      const forget = (previousValue: ReadonlySet<string>) => {
        const nextValue = new Set(previousValue);
        nextValue.delete(id);
        return nextValue;
      };
      setRegisteredIDs(forget);
      setVisitedIDs(forget);
    };
  }, []);

  const markVisited = useCallback((id: string) => {
    setVisitedIDs((previousValue) => new Set(previousValue).add(id));
  }, []);

  const visits = useMemo(
    () => ({
      numAffordances: registeredIDs.size,
      numVisited: visitedIDs.size,
      registerAffordance,
      markVisited,
    }),
    [registeredIDs, visitedIDs, registerAffordance, markVisited],
  );

  return (
    <AffordanceVisitsContext value={visits}>{children}</AffordanceVisitsContext>
  );
};

export default AffordanceVisitsProvider;
