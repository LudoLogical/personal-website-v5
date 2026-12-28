import { Info } from "lucide-react";
import { TEASER as RENDEZVOUS_AND_MEET_CUTE_TEASER } from "@/app/work/rendezvous-and-meet-cute/content";
import { TEASER as SUPPORT_SQUARED_TEASER } from "@/app/work/support-squared/content";
import { TEASER as VIBRANT_GRANTS_TEASER } from "@/app/work/vibrant-grants/content";
import type { CaseStudyTeaser } from "@/components/projects/CaseStudyCard";
import type { DemoVideoTeaser } from "@/components/projects/DemoVideoCard";
import OrgName, { type Organization } from "@/components/text/OrgName";

export const INTRO = (
  <>
    <strong>
      Each of these projects began as nothing more than an unmet user&nbsp;need.
    </strong>{" "}
    Case&nbsp;studies take you through the full story of how I figured out what
    to build and then made it real; video demos just show off the final product.
  </>
);

export const LABELS = {
  demoVideos: "Demo videos",
  contactCTA: "Get in touch",
};

// Reverse chronological order
export const CASE_STUDIES: CaseStudyTeaser[] = [
  VIBRANT_GRANTS_TEASER,
  RENDEZVOUS_AND_MEET_CUTE_TEASER,
  SUPPORT_SQUARED_TEASER,
];

/**
 * The organization for which Workday Universal Identity was
 * conceived, named in its subtitle alongside a disclaimer.
 */
const WORKDAY: Organization = {
  name: "Workday",
  note: {
    heading: "Disclaimer",
    icon: Info,
    body: (
      <strong>
        This is a concept project. It is not affiliated with or endorsed by
        Workday Inc.
      </strong>
    ),
  },
};

// Chronological order
export const DEMO_VIDEOS: DemoVideoTeaser[] = [
  {
    videoID: "w-HiFiojk4w",
    title: "Workday Universal Identity",
    subtitle: (
      <>
        A single federated profile with AI-assisted autofill for every job
        application on <OrgName organization={WORKDAY} />
      </>
    ),
    timeline: { start: "2026-01", end: "2026-02", duration: "4 weeks" },
    picture: {
      src: "/work/workday-universal-identity-cover.png",
      width: 2559,
      height: 1330,
    },
    // A tint of the UI's link blue
    stageColor: "#d6e0ff",
  },
  {
    videoID: "bR_zniObK1A",
    title: "Aether",
    subtitle:
      "Context-aware inbox and productivity management that intelligently protects deep focus",
    timeline: { start: "2026-02", end: "2026-03", duration: "3 weeks" },
    picture: { src: "/work/aether-cover.png", width: 2002, height: 1263 },
    // A tint of the UI's violet logo
    stageColor: "#e4dcff",
  },
  {
    videoID: "LjQs6W8sS_k",
    title: "PersonaSync",
    subtitle:
      "Research synthesis and automated prototype auditing for persona-oriented UX designers",
    timeline: { start: "2026-03", end: "2026-04", duration: "4 weeks" },
    prototypeURL: "https://persona-sync-teal.vercel.app",
    picture: { src: "/work/personasync-cover.png", width: 2559, height: 1599 },
    // Neutral, like the UI
    stageColor: "#e4e4e7",
  },
];

export const UPCOMING_CASE_STUDIES_NOTE = (
  <>
    <strong>More case studies are in the works.</strong> Want a sneak peek
    before they go live?
  </>
);
