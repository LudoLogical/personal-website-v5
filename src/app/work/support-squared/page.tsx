import type { Metadata } from "next";
import Figure from "@/components/media/Figure";
import ActivityAccordionItem from "@/components/projects/ActivityAccordionItem";
import AdditionalActivities from "@/components/projects/AdditionalActivities";
import ArtifactStrip from "@/components/projects/ArtifactStrip";
import CaseStudySummary from "@/components/projects/CaseStudySummary";
import InsightHero from "@/components/projects/InsightHero";
import Section from "@/components/sections/Section";
import Subsection from "@/components/sections/Subsection";
import TableOfContents from "@/components/sections/TableOfContents";
import Eyebrow from "@/components/text/Eyebrow";
import HyphenSafe from "@/components/text/HyphenSafe";
import Paragraph from "@/components/text/Paragraph";
import {
  ADDITIONAL_RESEARCH_METHODS,
  ADDITIONAL_RESEARCH_METHODS_HEADING,
  ARTIFACTS,
  ARTIFACTS_HEADING,
  CLASSROOM_PARTICIPATION_CAPTION,
  CLIENT,
  COURSE,
  FEATURED_INSTRUCTOR_TESTIMONIAL,
  FEATURED_RESEARCH_METHODS,
  GUIDING_QUESTION,
  INSIGHTS,
  INSTRUCTOR_TESTIMONIALS,
  PICTURES,
  PROSE,
  SECTION_HEADINGS,
  SOLUTION_STEPS,
  STORYBOARDS,
  SUBTITLE,
  TEAM,
  TIMELINE,
  TITLE,
} from "./content";
import {
  ClassroomParticipation,
  IronTriangle,
  ProtectorViews,
  QuestionJourney,
  WorksheetAggregation,
} from "./illustrations";

export const metadata: Metadata = {
  title: TITLE,
  description: SUBTITLE,
};

const SupportSquared = () => (
  // Clears the navigation bar, which floats above the top of the page
  <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-36 pb-12">
    <header className="flex flex-col gap-12 pt-4 pb-12">
      <div>
        <Eyebrow highlighted large>
          Case Study
        </Eyebrow>
        <h1 className="text-3xl leading-tight font-bold xs:text-4xl sm:text-5xl">
          <HyphenSafe>{TITLE}</HyphenSafe>
        </h1>
        <p className="mt-3 text-lg text-balance text-base-content/70 sm:text-xl">
          {SUBTITLE}
        </p>
      </div>

      <Figure>
        <WorksheetAggregation />
      </Figure>

      <CaseStudySummary
        team={TEAM}
        client={CLIENT}
        course={COURSE}
        timeline={TIMELINE}
        className="mt-4"
      />
    </header>

    <div className="border-t border-base-content/10 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-10">
      <div className="hidden pt-12 lg:block">
        <TableOfContents
          headings={Object.values(SECTION_HEADINGS)}
          closingHeading={ARTIFACTS_HEADING}
          className="sticky top-[calc(var(--primary-nav-inset,0px)+(--spacing(12)))] transition-[top] duration-300 ease-out motion-reduce:transition-none"
        />
      </div>

      <div className="min-w-0">
        <Section heading={SECTION_HEADINGS.client}>
          <div className="flex flex-col gap-8">
            <Paragraph>{PROSE.client.intro}</Paragraph>
            <Figure kind="picture" picture={PICTURES.cobhsBuilding} />
          </div>
        </Section>

        <Section heading={SECTION_HEADINGS.opportunity}>
          <div className="flex flex-col gap-10">
            <Paragraph>{PROSE.opportunity.intro}</Paragraph>
            <Figure caption={CLASSROOM_PARTICIPATION_CAPTION} width="large">
              <ClassroomParticipation />
            </Figure>
            <Figure kind="callout" callout={GUIDING_QUESTION} />
          </div>
        </Section>

        <Section heading={SECTION_HEADINGS.approach}>
          <div className="flex flex-col gap-10">
            <Paragraph>{PROSE.approach.intro}</Paragraph>

            <div className="join join-vertical [--radius-field:var(--radius-box)]">
              <ActivityAccordionItem
                activity={FEATURED_RESEARCH_METHODS.classroomObservation}
                open
              >
                <Figure
                  kind="picture"
                  picture={PICTURES.collaborationModel}
                  expandable
                />
              </ActivityAccordionItem>

              <ActivityAccordionItem
                activity={FEATURED_RESEARCH_METHODS.focusGroup}
              >
                <Figure kind="picture" picture={PICTURES.focusGroup} />
              </ActivityAccordionItem>

              <ActivityAccordionItem
                activity={FEATURED_RESEARCH_METHODS.speedDating}
              >
                <Figure kind="picture" picture={PICTURES.speedDating} />
                <Figure
                  kind="carousel"
                  pictures={STORYBOARDS}
                  itemDuration={8000}
                  aspectRatio={4 / 3}
                  paddingClassName="p-2 sm:p-3"
                  itemName="storyboard"
                  expandable
                />
              </ActivityAccordionItem>
            </div>

            <AdditionalActivities
              activities={ADDITIONAL_RESEARCH_METHODS}
              heading={ADDITIONAL_RESEARCH_METHODS_HEADING}
            />
          </div>
        </Section>

        <Section heading={SECTION_HEADINGS.insights}>
          <div className="flex flex-col gap-10">
            {/* TODO: add a callout with a verbatim quote (one that students
                agreed to publish) about hesitating to speak up in class */}
            <article className="flex flex-col gap-8">
              <InsightHero insight={INSIGHTS.audience} />
              <Figure width="large">
                <QuestionJourney />
              </Figure>
            </article>

            <article className="flex flex-col gap-8">
              <InsightHero insight={INSIGHTS.ironTriangle} />
              <Figure width="large">
                <IronTriangle />
              </Figure>
            </article>
          </div>
        </Section>

        <Section heading={SECTION_HEADINGS.solution}>
          <div className="flex flex-col gap-10">
            <Paragraph>{PROSE.solution.intro}</Paragraph>

            <div className="flex flex-col gap-12">
              {SOLUTION_STEPS.map(({ heading, description, visual }) => (
                <Subsection key={heading.id} heading={heading}>
                  <div className="flex flex-col gap-8">
                    <Paragraph>{description}</Paragraph>
                    <Figure {...visual} />
                  </div>
                </Subsection>
              ))}
            </div>
          </div>
        </Section>

        <Section heading={SECTION_HEADINGS.reception}>
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-8">
              <Paragraph>{PROSE.reception.intro}</Paragraph>
              <Figure
                kind="picture"
                picture={PICTURES.demoDay}
                width="medium"
              />
            </div>

            <div className="flex flex-col gap-6">
              <Paragraph>{PROSE.reception.praise}</Paragraph>
              <Figure
                kind="testimonials"
                quotes={[FEATURED_INSTRUCTOR_TESTIMONIAL]}
              />
              <Figure kind="testimonials" quotes={INSTRUCTOR_TESTIMONIALS} />
            </div>
          </div>
        </Section>

        <Section heading={SECTION_HEADINGS.futureWork}>
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-6">
                <Paragraph>{PROSE.futureWork.devices}</Paragraph>
                <Paragraph>{PROSE.futureWork.sheetProtectors}</Paragraph>
              </div>
              <Figure>
                <ProtectorViews />
              </Figure>
              <Paragraph>{PROSE.futureWork.conclusion}</Paragraph>
            </div>

            <ArtifactStrip artifacts={ARTIFACTS} heading={ARTIFACTS_HEADING} />
          </div>
        </Section>
      </div>
    </div>
  </main>
);

export default SupportSquared;
