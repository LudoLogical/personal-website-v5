import { AudioLines, Music } from "lucide-react";
import ExternalLink from "@/components/text/ExternalLink";
import type { MusicalWork, MusicTrack } from "./MusicAccordionItem";

export type TrackListProps = {
  /**
   * The {@link MusicTrack}s to be listed, in order.
   */
  tracks: MusicTrack[];
};

/**
 * Renders the specified {@link MusicTrack}s of a `"collection"`
 * {@link MusicalWork} as a numbered list in which each track links to its
 * audio and its score (in BeepBox), both of which open in a new tab.
 */
const TrackList = ({ tracks }: TrackListProps) => (
  <ol className="rounded-box border border-base-content/10 bg-base-100 py-1">
    {tracks.map(({ title, audioURL, scoreURL }, i) => (
      <li
        key={title}
        className="flex flex-wrap items-center gap-x-2 gap-y-3 px-3.5 py-2"
      >
        {/* Hidden b/c the `<ol>` already conveys each track's position */}
        <span
          aria-hidden
          className="w-5 text-sm leading-none font-bold text-base-content/40 tabular-nums"
        >
          {String(i + 1).padStart(2, "0")}
        </span>
        <span className="grow basis-40 font-semibold">{title}</span>
        {/* `ps-7` (the number's width plus the gap after it) so that,
            once wrapped, the buttons line up with the title */}
        <span className="flex flex-wrap gap-3 ps-7">
          <ExternalLink kind="icon-button" icon={AudioLines} href={audioURL}>
            Audio<span className="sr-only"> for {title}</span>
          </ExternalLink>
          <ExternalLink kind="icon-button" icon={Music} href={scoreURL}>
            Score<span className="sr-only"> for {title} (BeepBox)</span>
          </ExternalLink>
        </span>
      </li>
    ))}
  </ol>
);

export default TrackList;
