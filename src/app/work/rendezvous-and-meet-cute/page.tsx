import type { Metadata } from "next";
import { Paragraph } from "@/app/work/atoms";
import { Figure } from "@/app/work/figures";
import { TableOfContents } from "@/app/work/menus";
import {
  ActivityAccordionItem,
  AdditionalActivities,
  CaseStudySummary,
  FeatureGroupShowcase,
  InsightHero,
  Section,
} from "@/app/work/sections";
import {
  ADDITIONAL_ACTIVITIES,
  CLIENT,
  CONNECTION_STAIRCASE_CAPTION,
  DESIGN_PRINCIPLES,
  DESIGN_PRINCIPLES_CAPTION,
  FEATURE_GROUPS,
  FEATURED_ACTIVITIES,
  FEATURED_INSTRUCTOR_TESTIMONIAL,
  GUIDING_QUESTION,
  HEADER_VIDEOS,
  HESITATIONS,
  HESITATIONS_CAPTION,
  INSIGHTS,
  INSTRUCTOR_TESTIMONIALS,
  PICTURES,
  PLATFORMS,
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
  NearbyIllustration,
  RetentionChart,
} from "./illustrations";

export const metadata: Metadata = {
  title: `${TITLE} | Daniel "Ludo" DeAnda`,
  description: SUBTITLE,
};

const RendezvousAndMeetCute = () => (
  // Clears the navigation bar, which floats above the top of the page
  <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-36 pb-12">
    <header className="flex flex-col gap-12 pt-4 pb-12">
      <div>
        <p className="mb-3 text-sm font-bold tracking-widest text-primary uppercase">
          Case Study
        </p>
        <h1 className="text-3xl leading-tight font-bold text-balance xs:text-4xl sm:text-5xl">
          {TITLE}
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
          className="sticky top-[calc(var(--primary-nav-inset,0px)+(--spacing(12)))] transition-[top] duration-300 ease-out motion-reduce:transition-none"
        />
      </div>

      <div className="min-w-0">
        <Section heading={SECTION_HEADINGS.opportunity}>
          <div className="flex flex-col gap-10">
            <Paragraph>
              Bumble&apos;s Customer Acquisition Team wanted to convert more
              free users into paying subscribers by{" "}
              <strong>
                using their precise location data to notify them of nearby
                matches
              </strong>
              .
            </Paragraph>
            <Figure>
              <NearbyIllustration />
            </Figure>
            <Paragraph>
              Location-aware notifications could definitely make meeting up feel
              more effortless and spontaneous, but I saw an opportunity to make
              this idea even better by{" "}
              <strong>
                focusing on the matches with whom users would actually be open
                to meeting in person
              </strong>
              . That simple change would both make the alerts more relevant and
              help protect the trust that Bumble has built in the safety of its
              platform.
            </Paragraph>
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
                  <ul className="flex flex-col items-center gap-3">
                    {HESITATIONS.map(({ reason, quote }) => (
                      <li key={reason} className="chat-start mr-3 chat w-9/10">
                        <div className="chat-header mb-1">
                          <span className="badge badge-soft badge-sm badge-primary">
                            {reason}
                          </span>
                        </div>
                        <blockquote className="chat-bubble max-w-full bg-base-100 text-base-content/85">
                          {quote}
                        </blockquote>
                      </li>
                    ))}
                  </ul>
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
              heading="Other Design Activities"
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
            <Paragraph>
              <strong>Bumble Rendezvous</strong> and{" "}
              <strong>Bumble Meet-Cute</strong> allow Premium and Premium+
              subscribers to ask current matches (Rendezvous) and nearby
              potential matches (Meet-Cute) to{" "}
              <strong>swap precise locations for 30 minutes</strong>. Nobody
              sees anything unless both people agree, and either person can stop
              the swap at any time.
            </Paragraph>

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
              <Paragraph>
                Rendezvous and Meet-Cute were praised for both the{" "}
                <strong>depth of thinking</strong> behind them and the{" "}
                <strong>craftsmanship</strong> with which they were implemented.
              </Paragraph>
              <Figure
                kind="testimonials"
                quotes={[FEATURED_INSTRUCTOR_TESTIMONIAL]}
              />
              <Figure kind="testimonials" quotes={INSTRUCTOR_TESTIMONIALS} />
            </div>

            <Paragraph>
              Rendezvous and Meet-Cute recreate the thrill of chance encounters
              with someone special. Making those moments safe meant designing
              for every way they could unfold so that the rare person with
              unpleasant intentions can&apos;t spoil the magic for everyone
              else.{" "}
              <strong>
                The result is a delightful little nudge that helps future
                couples convert &ldquo;we should meet up sometime&rdquo; into
                &ldquo;I&apos;m on my way.&rdquo;
              </strong>
            </Paragraph>
          </div>
        </Section>
      </div>
    </div>
  </main>
);

export default RendezvousAndMeetCute;
