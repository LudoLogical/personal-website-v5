import type { Metadata } from "next";
import CaseStudyCard from "@/components/CaseStudyCard";
import DemoVideoCard from "@/components/DemoVideoCard";
import { CASE_STUDIES, DEMO_VIDEOS } from "./content";

export const metadata: Metadata = {
  title: 'Work | Daniel "Ludo" DeAnda',
  // description: '', TODO
};

const Work = () => (
  // Clears the navigation bar, which floats above the top of the page
  <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-36 pb-24">
    <header className="pt-4 pb-12">
      {/* TODO: Write a heading and an intro */}
      <h1 className="text-3xl leading-tight font-bold xs:text-4xl sm:text-5xl">
        Work
      </h1>
    </header>
    <div className="flex flex-col gap-8">
      <ul aria-label="Case studies" className="flex flex-col gap-8">
        {CASE_STUDIES.map((teaser, i) => (
          <li key={teaser.href}>
            <CaseStudyCard teaser={teaser} reversed={i % 2 === 1} />
          </li>
        ))}
      </ul>
      <ul
        aria-label="Demo videos"
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {DEMO_VIDEOS.map((teaser) => (
          <li key={teaser.videoID}>
            <DemoVideoCard teaser={teaser} />
          </li>
        ))}
      </ul>
    </div>
  </main>
);

export default Work;
