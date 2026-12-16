import Eyebrow from "@/components/text/Eyebrow";
import HyphenSafe from "@/components/text/HyphenSafe";
import LinkTiles from "./LinkTiles";
import TrackList from "./TrackList";

/**
 * One song in a {@link MusicalWork} that's a collection of them.
 */
export type MusicTrack = {
  /**
   * The title of this {@link MusicTrack}.
   */
  title: string;

  /**
   * The URL at which a recording of this {@link MusicTrack} can be heard.
   */
  audioURL: string;

  /**
   * The URL at which the score of this {@link MusicTrack}
   * can be viewed in an interactive player (BeepBox).
   */
  scoreURL: string;
};

/**
 * A musical composition or arrangement, which is either a single
 * piece of music or a collection of {@link MusicTrack}s.
 */
export type MusicalWork = {
  /**
   * The title of this {@link MusicalWork}.
   */
  title: string;

  /**
   * The person or people credited with this {@link MusicalWork}: its
   * composer for a composition, or its original artist for an arrangement.
   */
  byLine: string;

  /**
   * The voices, instruments, or styles for which this
   * {@link MusicalWork} is written (e.g., "Synth", "A Cappella").
   */
  parts: string[];
} & (
  | {
      /**
       * The manner in which this {@link MusicalWork} is presented.
       * - `"single"`: one piece of music, with its own `audioURL`,
       *               `scoreURL`, and `filesURL`
       * - `"collection"`: several `tracks`, each with its own links
       */
      kind: "single";

      /**
       * The URL at which a recording of this {@link MusicalWork} can be heard.
       */
      audioURL: string;

      /**
       * The URL at which the score of this {@link MusicalWork}
       * can be viewed in an interactive player (MuseScore).
       */
      scoreURL: string;

      /**
       * The URL of a folder from which the files of this
       * {@link MusicalWork} (`.mp3`, `.pdf`, `.mscz`) can be downloaded.
       */
      filesURL: string;
    }
  | {
      // All props inherit doc comments from other `kind`s
      kind: "collection";

      /**
       * The {@link MusicTrack}s in this {@link MusicalWork}, in order.
       */
      tracks: MusicTrack[];
    }
);

export type MusicAccordionItemProps = {
  /**
   * The {@link MusicalWork} to be rendered
   * in this {@link MusicAccordionItem}.
   */
  work: MusicalWork;

  /**
   * The name shared by the {@link MusicAccordionItem}s of which at most one
   * may be open at a time (e.g., those in the same section of a page).
   */
  accordionName: string;
};

/**
 * Renders the specified {@link MusicalWork} as an item in an accordion.
 * Opening a `MusicAccordionItem` reveals the links of its {@link MusicalWork}
 * (for a `"single"` work, tiles that lead to its audio, interactive score,
 * and files, and for a `"collection"`, a list of its {@link MusicTrack}s)
 * and closes whichever other `MusicAccordionItem` with the same
 * `accordionName` was already open, if any.
 */
const MusicAccordionItem = ({
  work,
  accordionName,
}: MusicAccordionItemProps) => (
  // When two or more `<details>` have the same `name`,
  // only one of them can be `open` at a time
  <details
    name={accordionName}
    className="collapse-arrow collapse border border-base-content/10 bg-base-200 open:border-primary/30"
  >
    {/* Only `ps-5`, since daisyUI's end padding leaves room for the arrow */}
    <summary className="collapse-title flex min-h-16 flex-wrap items-center gap-x-4 gap-y-2 py-3.5 ps-5">
      {/* `<hgroup>`, not `<div>`, since `<summary>` only
          permits phrasing and heading content */}
      <hgroup className="min-w-0 flex-1">
        <h3 className="text-lg font-bold">
          <HyphenSafe>{work.title}</HyphenSafe>
        </h3>
        <p className="text-sm text-base-content/60">{work.byLine}</p>
      </hgroup>
      {/* Wraps onto a row of its own below `sm`
          so that the title keeps its width */}
      <span className="flex flex-wrap items-center gap-x-4 gap-y-1.5 max-sm:basis-full sm:justify-end">
        {work.kind === "collection" && (
          <Eyebrow as="span">{work.tracks.length} tracks</Eyebrow>
        )}
        <span className="flex flex-wrap gap-1.5 sm:justify-end">
          {work.parts.map((part) => (
            <span
              key={part}
              className="badge badge-outline border-base-content/20 text-base-content/70"
            >
              {part}
            </span>
          ))}
        </span>
      </span>
    </summary>
    <div className="collapse-content px-5 pb-5">
      {work.kind === "single" ? (
        <LinkTiles work={work} />
      ) : (
        <TrackList tracks={work.tracks} />
      )}
    </div>
  </details>
);

export default MusicAccordionItem;
