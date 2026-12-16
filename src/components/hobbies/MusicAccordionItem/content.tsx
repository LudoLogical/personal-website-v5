import { AudioLines, Download, Music } from "lucide-react";
import type { LinkTile } from "./LinkTiles";

export const LINK_TILES: LinkTile[] = [
  {
    urlKey: "audioURL",
    icon: AudioLines,
    label: "Audio",
    description: <>Listen on Google&nbsp;Drive</>,
  },
  {
    urlKey: "scoreURL",
    icon: Music,
    label: "Score",
    description: "Follow along on MuseScore",
  },
  {
    urlKey: "filesURL",
    icon: Download,
    label: "Download",
    description: "mp3 · pdf · mscz",
  },
];
