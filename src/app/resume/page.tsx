import { Download } from "lucide-react";
import type { Metadata } from "next";
import RecognitionList from "@/components/career/RecognitionList";
import SkillChipGroup from "@/components/career/SkillChipGroup";
import Timeline, {
  EducationEntry,
  ExperienceEntry,
  TimelineItem,
} from "@/components/career/Timeline";
import Section from "@/components/sections/Section";
import Eyebrow from "@/components/text/Eyebrow";
import HyphenSafe from "@/components/text/HyphenSafe";
import LabeledExpandable from "@/components/ui/LabeledExpandable";
import {
  CERTIFICATIONS,
  EDUCATIONS,
  EXPERIENCES,
  HONORS,
  LABELS,
  SECTION_HEADINGS,
  SKILL_GROUPS,
} from "./content";

export const metadata: Metadata = {
  title: "Resume",
  // description: '', TODO
};

const numExtraExperiences = EXPERIENCES.filter(
  ({ featured }) => !featured,
).length;

const lastFeaturedExperienceIndex = EXPERIENCES.findLastIndex(
  ({ featured }) => featured,
);

const numExtraSkills = Object.values(SKILL_GROUPS)
  .flat()
  .filter(({ featured }) => !featured).length;

const Resume = () => {
  return (
    // Clears the navigation bar, which floats above the top of the page
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-36 pb-12">
      <header className="flex flex-col items-start gap-8 pt-4 pb-12 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow highlighted large>
            Resume
          </Eyebrow>
          <h1 className="text-3xl leading-tight font-bold xs:text-4xl sm:text-5xl">
            Daniel <span className="text-primary">&ldquo;Ludo&rdquo;</span>{" "}
            DeAnda
          </h1>
          <p className="mt-3 text-lg text-base-content/70 sm:text-xl [&_strong]:text-base-content">
            <strong>Software Engineer</strong>, Systems Thinker,{" "}
            <HyphenSafe>Sense-Maker</HyphenSafe>
          </p>
        </div>
        <a
          href="/resume-daniel-ludo-deanda.pdf"
          download
          className="btn shrink-0 gap-2 rounded-lg btn-soft"
        >
          <Download aria-hidden className="size-4" />
          {LABELS.downloadCTA}
        </a>
      </header>

      <Section heading={SECTION_HEADINGS.experience} sidebar>
        <LabeledExpandable
          numExtras={numExtraExperiences}
          singleItemName="role"
          pluralItemName="roles"
          className="gap-6"
        >
          <Timeline>
            {EXPERIENCES.map((entry, i) => (
              <TimelineItem
                key={`${entry.organization.name} ${entry.start}`}
                organization={entry.organization}
                extra={!entry.featured}
                lastFeatured={i === lastFeaturedExperienceIndex}
                last={i === EXPERIENCES.length - 1}
              >
                <ExperienceEntry entry={entry} />
              </TimelineItem>
            ))}
          </Timeline>
        </LabeledExpandable>
      </Section>

      <Section heading={SECTION_HEADINGS.education} sidebar>
        <Timeline>
          {EDUCATIONS.map((entry, i) => (
            <TimelineItem
              key={`${entry.institution.name} ${entry.start}`}
              organization={entry.institution}
              last={i === EDUCATIONS.length - 1}
            >
              <EducationEntry entry={entry} />
            </TimelineItem>
          ))}
        </Timeline>
      </Section>

      <Section heading={SECTION_HEADINGS.skills} sidebar>
        <LabeledExpandable
          numExtras={numExtraSkills}
          singleItemName="skill"
          pluralItemName="skills"
          className="gap-8"
        >
          <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
            {Object.entries(SKILL_GROUPS).map(([name, skills]) => (
              <SkillChipGroup key={name} name={name} skills={skills} />
            ))}
          </div>
        </LabeledExpandable>
      </Section>

      <Section heading={SECTION_HEADINGS.certifications} sidebar>
        <RecognitionList recognitions={CERTIFICATIONS} />
      </Section>

      <Section heading={SECTION_HEADINGS.honors} sidebar>
        <RecognitionList recognitions={HONORS} />
      </Section>
    </main>
  );
};

export default Resume;
