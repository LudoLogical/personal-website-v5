import { ArrowRight, PencilLine } from "lucide-react";
import type { Metadata } from "next";
import CaseStudyCard from "@/components/projects/CaseStudyCard";
import DemoVideoCard from "@/components/projects/DemoVideoCard";
import Card from "@/components/ui/Card";
import { CASE_STUDIES, DEMO_VIDEOS, INTRO } from "./content";

export const metadata: Metadata = {
  title: 'Work | Daniel "Ludo" DeAnda',
  // description: '', TODO
};

const Work = () => (
  // Clears the navigation bar, which floats above the top of the page
  <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-36 pb-24">
    <header className="pt-4 pb-12">
      <h1 className="text-3xl leading-tight font-bold text-primary xs:text-4xl sm:text-5xl">
        Work
      </h1>
      <p className="mt-6 max-w-180 text-lg text-pretty text-base-content/70 sm:text-xl [&_strong]:text-base-content">
        {INTRO}
      </p>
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
      <Card className="gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-5">
          <PencilLine aria-hidden className="size-6 shrink-0 text-primary" />
          <div className="flex flex-col gap-1">
            <p className="text-balance text-base-content/70">
              <strong className="text-base-content">
                More case studies are in the works.
              </strong>{" "}
              Want a sneak peek before they go live?
            </p>
          </div>
        </div>
        <a
          href="mailto:hello@danieldeanda.com"
          className="btn shrink-0 gap-2 self-auto rounded-lg btn-soft"
        >
          Get in touch
          <ArrowRight aria-hidden className="size-4" />
        </a>
      </Card>
    </div>
  </main>
);

export default Work;
