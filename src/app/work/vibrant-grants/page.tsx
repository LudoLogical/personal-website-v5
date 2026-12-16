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
  ACCEPTANCE_TESTING_TESTIMONIALS,
  ADDITIONAL_RESEARCH_METHODS,
  ADDITIONAL_RESEARCH_METHODS_HEADING,
  ARTIFACTS,
  ARTIFACTS_HEADING,
  CLIENT,
  CLIENT_NON_PROFIT_PHOTOS,
  EXECUTIVE_DIRECTOR_TESTIMONIAL,
  FEATURE_GROUPS,
  FEATURED_RESEARCH_METHODS,
  GRANT_OPPORTUNITY_CAPTION,
  HEADER_VIDEOS,
  INSIGHTS,
  OUTCOME,
  PARTIAL_FUNDING_CALLOUT,
  PICTURES,
  PROSE,
  SECTION_HEADINGS,
  SERVICES,
  SUBTITLE,
  TEAM,
  TIMELINE,
  TITLE,
} from "./content";
import {
  PageFan,
  ReceiptComparison,
  StakeholderDiagram,
} from "./illustrations";

export const metadata: Metadata = {
  title: TITLE,
  description: SUBTITLE,
};

const VibrantGrants = () => (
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

      <Figure kind="carousel" videos={HEADER_VIDEOS} expandable />

      <CaseStudySummary
        team={TEAM}
        client={CLIENT}
        timeline={TIMELINE}
        outcome={OUTCOME}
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
            <Figure kind="picture" picture={PICTURES.nsrTeam} />
            <div className="flex flex-col gap-4">
              <Paragraph>{PROSE.client.services}</Paragraph>
              <Figure kind="cards" cards={SERVICES} columns={3} />
            </div>
          </div>
        </Section>

        <Section heading={SECTION_HEADINGS.opportunity}>
          <div className="flex flex-col gap-8">
            <Paragraph>{PROSE.opportunity.intro}</Paragraph>
            <Figure
              kind="picture"
              picture={PICTURES.dataFlowModel}
              width="medium"
            />
          </div>
        </Section>

        <Section heading={SECTION_HEADINGS.strategy}>
          <div className="flex flex-col gap-10">
            <Paragraph>{PROSE.strategy.intro}</Paragraph>
            <Figure width="small">
              <StakeholderDiagram />
            </Figure>

            <div className="join join-vertical [--radius-field:var(--radius-box)]">
              <ActivityAccordionItem
                activity={FEATURED_RESEARCH_METHODS.systemMapping}
                open
              >
                <Figure
                  kind="group"
                  visuals={[
                    {
                      kind: "picture",
                      picture: PICTURES.systemMappingFigurines,
                    },
                    {
                      kind: "picture",
                      picture: PICTURES.systemMappingInProgress,
                    },
                  ]}
                />
              </ActivityAccordionItem>

              <ActivityAccordionItem
                activity={FEATURED_RESEARCH_METHODS.fieldWorkAndSSIs}
              >
                <Figure
                  kind="carousel"
                  pictures={CLIENT_NON_PROFIT_PHOTOS}
                  aspectRatio={4 / 3}
                  itemName="photo"
                  width="large"
                />
              </ActivityAccordionItem>

              <ActivityAccordionItem
                activity={
                  FEATURED_RESEARCH_METHODS.cardSortingAndUsabilityTesting
                }
              >
                <Figure
                  kind="group"
                  align="start"
                  visuals={[
                    {
                      kind: "picture",
                      picture: PICTURES.dendrogram,
                      expandable: true,
                    },
                    {
                      kind: "picture",
                      picture: PICTURES.usabilityTesting,
                      expandable: true,
                    },
                  ]}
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
            <article className="flex flex-col gap-8">
              <InsightHero insight={INSIGHTS.communityOriented} />
              <Figure
                kind="split-picture"
                left={PICTURES.communityOriented}
                right={PICTURES.dataDriven}
              />
            </article>

            <article className="flex flex-col gap-8">
              <InsightHero insight={INSIGHTS.grantFinding} />
              <Figure caption={GRANT_OPPORTUNITY_CAPTION}>
                <PageFan />
              </Figure>
            </article>

            <article className="flex flex-col gap-8">
              <InsightHero insight={INSIGHTS.riskAversion} />
              <Figure>
                <ReceiptComparison />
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

        <Section heading={SECTION_HEADINGS.impact}>
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <Paragraph>{PROSE.impact.intro}</Paragraph>
              <Figure
                kind="testimonials"
                quotes={ACCEPTANCE_TESTING_TESTIMONIALS}
              />
            </div>

            <div className="flex flex-col gap-6">
              <Paragraph>{PROSE.impact.integration}</Paragraph>
              <Figure
                kind="testimonials"
                quotes={[EXECUTIVE_DIRECTOR_TESTIMONIAL]}
              />
              <Figure kind="callout" callout={PARTIAL_FUNDING_CALLOUT} />
            </div>

            <Paragraph>{PROSE.impact.conclusion}</Paragraph>

            <ArtifactStrip artifacts={ARTIFACTS} heading={ARTIFACTS_HEADING} />
          </div>
        </Section>
      </div>
    </div>
  </main>
);

export default VibrantGrants;
