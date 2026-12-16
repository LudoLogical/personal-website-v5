import type { Metadata } from "next";
import CrosswordCard from "@/components/hobbies/CrosswordCard";
import MusicAccordionItem from "@/components/hobbies/MusicAccordionItem";
import Section from "@/components/sections/Section";
import {
  ARRANGEMENTS,
  COMPOSITIONS,
  CROSSWORDS,
  INTRO,
  SECTION_HEADINGS,
} from "./content";

export const metadata: Metadata = {
  title: 'Extras | Daniel "Ludo" DeAnda',
  // description: '', TODO
};

const Extras = () => (
  // Clears the navigation bar, which floats above the top of the page
  <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-36 pb-12">
    <header className="pt-4 pb-12">
      <h1 className="text-3xl leading-tight font-bold text-primary xs:text-4xl sm:text-5xl">
        Extras
      </h1>
      <p className="mt-6 max-w-180 text-lg text-pretty text-base-content/70 sm:text-xl">
        {INTRO}
      </p>
    </header>

    <Section heading={SECTION_HEADINGS.compositions} sidebar baselineAligned>
      <ul className="flex flex-col gap-2">
        {COMPOSITIONS.map((work) => (
          <li key={work.title}>
            <MusicAccordionItem
              work={work}
              accordionName={SECTION_HEADINGS.compositions.id}
            />
          </li>
        ))}
      </ul>
    </Section>

    <Section heading={SECTION_HEADINGS.arrangements} sidebar baselineAligned>
      <ul className="flex flex-col gap-2">
        {ARRANGEMENTS.map((work) => (
          <li key={work.title}>
            <MusicAccordionItem
              work={work}
              accordionName={SECTION_HEADINGS.arrangements.id}
            />
          </li>
        ))}
      </ul>
    </Section>

    <Section heading={SECTION_HEADINGS.crosswords} sidebar baselineAligned>
      <ul className="flex flex-col gap-2">
        {CROSSWORDS.map((crossword) => (
          <li key={crossword.title}>
            <CrosswordCard crossword={crossword} />
          </li>
        ))}
      </ul>
    </Section>
  </main>
);

export default Extras;
