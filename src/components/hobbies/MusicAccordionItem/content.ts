import { AudioLines, Download, Music } from "lucide-react";
import { NO_BREAK_SPACE } from "@/utils/typography";
import type { LinkTile } from "./LinkTiles";

export const LINK_TILES: LinkTile[] = [
  {
    urlKey: "audioURL",
    icon: AudioLines,
    label: "Audio",
    description: `Listen on Google${NO_BREAK_SPACE}Drive`,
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
