import {
  BadgeCheck,
  Briefcase,
  Download,
  GraduationCap,
  Trophy,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Eyebrow from "@/components/Eyebrow";
import LabeledExpandable from "@/components/LabeledExpandable";
import RecognitionList from "@/components/RecognitionList";
import Section from "@/components/Section";
import SkillChipGroup from "@/components/SkillChipGroup";
import Timeline, {
  EducationEntry,
  ExperienceEntry,
  TimelineItem,
} from "@/components/Timeline";
import {
  CERTIFICATIONS,
  EDUCATIONS,
  EXPERIENCES,
  HONORS,
  SKILL_GROUPS,
} from "./content";

export const metadata: Metadata = {
  title: 'Resume | Daniel "Ludo" DeAnda',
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
          <Eyebrow highlighted large className="mb-3">
            Resume
          </Eyebrow>
          <h1 className="text-3xl leading-tight font-bold xs:text-4xl sm:text-5xl">
            Daniel <span className="text-primary">&ldquo;Ludo&rdquo;</span>{" "}
            DeAnda
          </h1>
          <p className="mt-3 text-lg text-base-content/70 sm:text-xl">
            <strong className="text-base-content">Software Engineer</strong>,
            Systems Thinker,{" "}
            <span className="whitespace-nowrap">Sense-Maker</span>
          </p>
        </div>
        <a
          href="/resume-daniel-ludo-deanda.pdf"
          download
          className="btn shrink-0 gap-2 rounded-lg btn-soft"
        >
          <Download aria-hidden className="size-4" />
          Download PDF
        </a>
      </header>

      <Section
        heading={{ id: "experience", label: "Experience" }}
        icon={Briefcase}
        sidebar
      >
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

      <Section
        heading={{ id: "education", label: "Education" }}
        icon={GraduationCap}
        sidebar
      >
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

      <Section
        heading={{ id: "skills", label: "Skills" }}
        icon={Wrench}
        sidebar
      >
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

      <Section
        heading={{ id: "certifications", label: "Certifications" }}
        icon={BadgeCheck}
        sidebar
      >
        <RecognitionList recognitions={CERTIFICATIONS} />
      </Section>

      <Section
        heading={{ id: "honors", label: "Honors" }}
        icon={Trophy}
        sidebar
      >
        <RecognitionList recognitions={HONORS} />
      </Section>
    </main>
  );
};

export default Resume;
