import type { Metadata } from "next";
import Figure from "@/components/media/Figure";
import ActivityAccordionItem from "@/components/projects/ActivityAccordionItem";
import AdditionalActivities from "@/components/projects/AdditionalActivities";
import ArtifactStrip from "@/components/projects/ArtifactStrip";
import CaseStudySummary from "@/components/projects/CaseStudySummary";
import FeatureGroupShowcase from "@/components/projects/FeatureGroupShowcase";
import InsightHero from "@/components/projects/InsightHero";
import Section from "@/components/sections/Section";
import TableOfContents from "@/components/sections/TableOfContents";
import Eyebrow from "@/components/text/Eyebrow";
import HyphenSafe from "@/components/text/HyphenSafe";
import Paragraph from "@/components/text/Paragraph";
import {
  ADDITIONAL_ACTIVITIES,
  ADDITIONAL_ACTIVITIES_HEADING,
  ARTIFACTS,
  ARTIFACTS_HEADING,
  CLIENT,
  CONNECTION_STAIRCASE_CAPTION,
  DESIGN_PRINCIPLES,
  DESIGN_PRINCIPLES_CAPTION,
  FEATURE_GROUPS,
  FEATURED_ACTIVITIES,
  FEATURED_INSTRUCTOR_TESTIMONIAL,
  GUIDING_QUESTION,
  HEADER_VIDEOS,
  HESITATIONS_CAPTION,
  INSIGHTS,
  INSTRUCTOR_TESTIMONIALS,
  PICTURES,
  PLATFORMS,
  PROSE,
  RETENTION_CAPTION,
  ROLE,
  SECTION_HEADINGS,
  SUBTITLE,
  TIMELINE,
  TITLE,
  USER_FLOWS,
  USER_FLOWS_CAPTION,
} from "./content";
import {
  ConnectionStaircase,
  FirstDateTimelines,
  HesitationBubbles,
  NearbyIllustration,
  RetentionChart,
} from "./illustrations";

export const metadata: Metadata = {
  title: TITLE,
  description: SUBTITLE,
};

const RendezvousAndMeetCute = () => (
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

      <Figure kind="carousel" videos={HEADER_VIDEOS} />

      <CaseStudySummary
        role={ROLE}
        client={CLIENT}
        platforms={PLATFORMS}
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
        <Section heading={SECTION_HEADINGS.opportunity}>
          <div className="flex flex-col gap-10">
            <Paragraph>{PROSE.opportunity.intro}</Paragraph>
            <Figure>
              <NearbyIllustration />
            </Figure>
            <Paragraph>{PROSE.opportunity.reframing}</Paragraph>
            <Figure kind="callout" callout={GUIDING_QUESTION} />
          </div>
        </Section>

        <Section heading={SECTION_HEADINGS.approach}>
          <div className="flex flex-col gap-10">
            <div className="join join-vertical [--radius-field:var(--radius-box)]">
              <ActivityAccordionItem
                activity={FEATURED_ACTIVITIES.reframing}
                open
              >
                <Figure caption={HESITATIONS_CAPTION}>
                  <HesitationBubbles />
                </Figure>
              </ActivityAccordionItem>

              <ActivityAccordionItem activity={FEATURED_ACTIVITIES.principles}>
                <Figure
                  kind="cards"
                  cards={DESIGN_PRINCIPLES}
                  columns={2}
                  headingLevel={4}
                  tone="inset"
                  caption={DESIGN_PRINCIPLES_CAPTION}
                />
              </ActivityAccordionItem>

              <ActivityAccordionItem activity={FEATURED_ACTIVITIES.outcomes}>
                <Figure
                  kind="carousel"
                  pictures={USER_FLOWS}
                  itemDuration={10000}
                  paddingClassName="p-3 sm:p-5"
                  itemName="diagram"
                  expandable
                  caption={USER_FLOWS_CAPTION}
                />
              </ActivityAccordionItem>

              <ActivityAccordionItem
                activity={FEATURED_ACTIVITIES.designSystem}
              >
                <Figure
                  kind="picture"
                  picture={PICTURES.componentsLockup}
                  expandable
                />
              </ActivityAccordionItem>
            </div>

            <AdditionalActivities
              activities={ADDITIONAL_ACTIVITIES}
              heading={ADDITIONAL_ACTIVITIES_HEADING}
            />
          </div>
        </Section>

        <Section heading={SECTION_HEADINGS.insights}>
          <div className="flex flex-col gap-10">
            <article className="flex flex-col gap-8">
              <InsightHero insight={INSIGHTS.mutualInterest} />
              <Figure caption={RETENTION_CAPTION}>
                <RetentionChart />
              </Figure>
            </article>

            <article className="flex flex-col gap-8">
              <InsightHero insight={INSIGHTS.nextRung} />
              <Figure caption={CONNECTION_STAIRCASE_CAPTION}>
                <ConnectionStaircase />
              </Figure>
            </article>

            <article className="flex flex-col gap-8">
              <InsightHero insight={INSIGHTS.chanceEncounters} />
              <Figure>
                <FirstDateTimelines />
              </Figure>
            </article>
          </div>
        </Section>

        <Section heading={SECTION_HEADINGS.solution}>
          <div className="flex flex-col gap-10">
            <Paragraph>{PROSE.solution.intro}</Paragraph>

            <div className="flex flex-col gap-12">
              {FEATURE_GROUPS.map((group) => (
                <FeatureGroupShowcase key={group.heading.id} group={group} />
              ))}
            </div>
          </div>
        </Section>

        <Section heading={SECTION_HEADINGS.reception}>
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <Paragraph>{PROSE.reception.intro}</Paragraph>
              <Figure
                kind="testimonials"
                quotes={[FEATURED_INSTRUCTOR_TESTIMONIAL]}
              />
              <Figure kind="testimonials" quotes={INSTRUCTOR_TESTIMONIALS} />
            </div>

            <Paragraph>{PROSE.reception.conclusion}</Paragraph>

            <ArtifactStrip artifacts={ARTIFACTS} heading={ARTIFACTS_HEADING} />
          </div>
        </Section>
      </div>
    </div>
  </main>
);

export default RendezvousAndMeetCute;
