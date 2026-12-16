import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import ExternalLink from "@/components/text/ExternalLink";
import { LINK_TILES } from "./content";
import type { MusicalWork } from "./MusicAccordionItem";

/**
 * A {@link MusicalWork} of the `"single"` `kind`.
 */
type SingleMusicalWork = Extract<MusicalWork, { kind: "single" }>;

/**
 * One tile in a {@link LinkTiles}, which leads to
 * one of the links of a {@link SingleMusicalWork}.
 */
export type LinkTile = {
  /**
   * The member of the {@link SingleMusicalWork} that
   * holds the URL to which this {@link LinkTile} leads.
   */
  urlKey: Extract<keyof SingleMusicalWork, `${string}URL`>;

  /**
   * The icon to be displayed before the `label` of this {@link LinkTile}.
   */
  icon: LucideIcon;

  /**
   * The label of this {@link LinkTile}.
   */
  label: string;

  /**
   * A short line of text to be displayed below the `label`
   * of this {@link LinkTile} (e.g., where it leads).
   */
  description: ReactNode;
};

export type LinkTilesProps = {
  /**
   * The {@link SingleMusicalWork} whose links are to be rendered.
   */
  work: SingleMusicalWork;
};

/**
 * Renders the links of the specified {@link SingleMusicalWork} as a row of
 * tiles (or, on narrow viewports, a column) that each open in a new tab.
 */
const LinkTiles = ({ work }: LinkTilesProps) => (
  <ul className="grid gap-2 sm:grid-cols-3">
    {LINK_TILES.map(({ urlKey, icon, label, description }) => (
      <li key={urlKey} className="flex">
        <ExternalLink
          kind="tile"
          icon={icon}
          description={description}
          href={work[urlKey]}
          className="flex-1"
        >
          {label}
        </ExternalLink>
      </li>
    ))}
  </ul>
);

export default LinkTiles;
