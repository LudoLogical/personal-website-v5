import type { Metadata } from "next";
import { Caption, Figure, Paragraph, Testimonial } from "@/app/work/atoms";
import { DeviceVideoCarousel, DiagramCarousel } from "@/app/work/carousels";
import { TableOfContents } from "@/app/work/menus";
import {
  ActivityAccordionItem,
  AdditionalActivities,
  CaseStudySummary,
  FeatureGroupShowcase,
  InsightHero,
  Section,
} from "@/app/work/sections";
import ExternalLink from "@/components/ExternalLink";
import { Callout } from "./atoms";
import {
  ADDITIONAL_ACTIVITIES,
  CALLOUTS,
  CLIENT,
  CONNECTION_STAIRCASE_CAPTION,
  DEMOS,
  DESIGN_PRINCIPLES,
  DESIGN_PRINCIPLES_CAPTION,
  FEATURE_GROUPS,
  FEATURED_ACTIVITIES,
  FEATURED_INSTRUCTOR_TESTIMONIAL,
  HESITATIONS,
  HESITATIONS_CAPTION,
  INSIGHTS,
  INSTRUCTOR,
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

      <DeviceVideoCarousel demos={DEMOS} device="phone" />

      <CaseStudySummary
        role={ROLE}
        client={CLIENT}
        platforms={PLATFORMS}
        timeline={TIMELINE}
        className="mt-4"
      />

      <Callout heading={CALLOUTS.aiUsage.heading} icon={CALLOUTS.aiUsage.icon}>
        {CALLOUTS.aiUsage.body}
      </Callout>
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
            <NearbyIllustration />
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
            <Callout heading={CALLOUTS.guidingQuestion.heading} featured>
              {CALLOUTS.guidingQuestion.body}
            </Callout>
          </div>
        </Section>

        <Section heading={SECTION_HEADINGS.approach}>
          <div className="flex flex-col gap-10">
            <div className="join join-vertical [--radius-field:var(--radius-box)]">
              <ActivityAccordionItem
                activity={FEATURED_ACTIVITIES.reframing}
                open
              >
                <figure className="flex flex-col gap-4">
                  <ul className="flex flex-col gap-3">
                    {HESITATIONS.map(({ reason, quote }) => (
                      <li key={reason} className="chat-start chat">
                        <div className="chat-header mb-1">
                          <span className="badge badge-soft badge-sm badge-primary">
                            {reason}
                          </span>
                        </div>
                        <blockquote className="chat-bubble bg-base-100 text-base-content/85">
                          {quote}
                        </blockquote>
                      </li>
                    ))}
                  </ul>
                  <Caption>{HESITATIONS_CAPTION}</Caption>
                </figure>
              </ActivityAccordionItem>

              <ActivityAccordionItem activity={FEATURED_ACTIVITIES.principles}>
                <figure className="flex flex-col gap-6">
                  <ul className="grid gap-4 sm:grid-cols-2">
                    {DESIGN_PRINCIPLES.map(({ name, rule, tradeOff }) => (
                      <li
                        key={name}
                        className="card border border-base-content/10 bg-base-100"
                      >
                        <div className="card-body gap-2 p-5">
                          <h4 className="leading-snug font-bold">{name}</h4>
                          <p className="text-sm text-base-content/85">
                            {rule}{" "}
                            <span className="text-base-content/50">
                              {tradeOff}
                            </span>
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <Caption>{DESIGN_PRINCIPLES_CAPTION}</Caption>
                </figure>
              </ActivityAccordionItem>

              <ActivityAccordionItem activity={FEATURED_ACTIVITIES.outcomes}>
                <DiagramCarousel
                  diagrams={USER_FLOWS}
                  caption={USER_FLOWS_CAPTION}
                />
              </ActivityAccordionItem>

              <ActivityAccordionItem
                activity={FEATURED_ACTIVITIES.designSystem}
              >
                <Figure
                  picture={PICTURES.componentsLockup}
                  sizes="(min-width: 1024px) 694px, 100vw"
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
              <figure className="flex flex-col gap-4">
                <RetentionChart />
                <Caption>{RETENTION_CAPTION}</Caption>
              </figure>
            </article>

            <article className="flex flex-col gap-8">
              <InsightHero insight={INSIGHTS.nextRung} />
              <figure className="flex flex-col gap-6">
                <ConnectionStaircase />
                <Caption>{CONNECTION_STAIRCASE_CAPTION}</Caption>
              </figure>
            </article>

            <article className="flex flex-col gap-8">
              <InsightHero insight={INSIGHTS.chanceEncounters} />
              <FirstDateTimelines />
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
              <Testimonial quote={FEATURED_INSTRUCTOR_TESTIMONIAL} featured>
                <div className="flex flex-col text-sm text-base-content/70">
                  <span className="text-base font-bold text-base-content">
                    <ExternalLink kind="underline" href={INSTRUCTOR.href}>
                      {INSTRUCTOR.name}
                    </ExternalLink>
                  </span>
                  <span>{INSTRUCTOR.title}</span>
                </div>
              </Testimonial>
              <ul className="columns-1 gap-4 sm:columns-2">
                {INSTRUCTOR_TESTIMONIALS.map((quote) => (
                  // `mb-* last:mb-0` instead of `gap-y-*` on the
                  // parent `<ul>` b/c `columns` can't space their rows
                  <li key={quote} className="mb-4 break-inside-avoid last:mb-0">
                    <Testimonial quote={quote} />
                  </li>
                ))}
              </ul>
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
