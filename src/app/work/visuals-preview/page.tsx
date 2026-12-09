import { Award } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ClientLogo } from "@/app/work/atoms";
import { Figure } from "@/app/work/figures";
import {
  CONNECTION_STAIRCASE_CAPTION,
  DESIGN_PRINCIPLES,
  DESIGN_PRINCIPLES_CAPTION,
  FEATURED_INSTRUCTOR_TESTIMONIAL,
  GUIDING_QUESTION,
  INSTRUCTOR,
  INSTRUCTOR_TESTIMONIALS,
  PICTURES as RMC_PICTURES,
  RETENTION_CAPTION,
  USER_FLOWS,
  USER_FLOWS_CAPTION,
} from "@/app/work/rendezvous-and-meet-cute/content";
import {
  CapabilityTable,
  ConnectionStaircase,
  FirstDateTimelines,
  NearbyIllustration,
  RetentionChart,
} from "@/app/work/rendezvous-and-meet-cute/illustrations";
import type { Video } from "@/app/work/types";
import {
  ACCEPTANCE_TESTING_TESTIMONIALS,
  CLIENT,
  CLIENT_EXECUTIVE_DIRECTOR,
  CLIENT_NON_PROFIT_PHOTOS,
  EXECUTIVE_DIRECTOR_TESTIMONIAL,
  GRANT_OPPORTUNITY_CAPTION,
  GRANT_OPPORTUNITY_LABEL,
  GRANT_OPPORTUNITY_PAGES,
  PICTURES as VG_PICTURES,
  SERVICES,
} from "@/app/work/vibrant-grants/content";
import {
  PageFan,
  ReceiptComparison,
  StakeholderDiagram,
} from "@/app/work/vibrant-grants/illustrations";
import ExternalLink from "@/components/ExternalLink";

// TODO: Delete this temporary route once both case studies use `Figure`

export const metadata: Metadata = {
  title: "Visuals preview",
  robots: { index: false },
};

/**
 * The {@link Video}s of `/work/vibrant-grants`,
 * built from today's data as phase 6 will build them.
 */
const VG_VIDEOS = {
  search: {
    src: "/case-studies/vibrant-grants/demos/search.webm",
    alt: "Find the perfect grant opportunity",
    width: 1920,
    height: 1200,
    device: "window",
    caption: "Find the perfect grant opportunity",
  },
  collaboration: {
    src: "/case-studies/vibrant-grants/demos/collaboration.webm",
    alt: "Team up with other like-minded organizations",
    width: 1920,
    height: 1200,
    device: "window",
    caption: "Team up with other like-minded organizations",
  },
  sources: {
    src: "/case-studies/vibrant-grants/demos/sources.webm",
    alt: "Draw from curated and familiar data sources",
    width: 1920,
    height: 1200,
    device: "window",
    caption: "Draw from curated and familiar data sources",
  },
  conversation: {
    src: "/case-studies/vibrant-grants/demos/conversation.webm",
    alt: "Convert simple conversations into usable impact data",
    width: 1920,
    height: 1200,
    device: "window",
    caption: "Convert simple conversations into usable impact data",
  },
  analysis: {
    src: "/case-studies/vibrant-grants/demos/analysis.webm",
    alt: "Understand relevant data and use it to strengthen grant applications",
    width: 1920,
    height: 1200,
    device: "window",
    caption:
      "Understand relevant data and use it to strengthen grant applications",
  },
  tracking: {
    src: "/case-studies/vibrant-grants/demos/tracking.webm",
    alt: "Stay on top of every grant from start to finish",
    width: 1920,
    height: 1200,
    device: "window",
    caption: "Stay on top of every grant from start to finish",
  },
  noWriting: {
    src: "/case-studies/vibrant-grants/demos/no-writing.webm",
    alt: "Leave the Writing to the Experts",
    width: 1920,
    height: 1200,
    device: "window",
  },
} satisfies Record<string, Video>;

/**
 * The {@link Video}s of `/work/rendezvous-and-meet-cute`,
 * built from today's data as phase 6 will build them.
 */
const RMC_VIDEOS = {
  senderPremiumRendezvous: {
    src: "/case-studies/rendezvous-and-meet-cute/demos/sender-premium-rendezvous.webm",
    alt: "Ask a match to meet up right from your chat",
    width: 616,
    height: 1336,
    device: "phone",
    caption: "Ask a match to meet up right from your chat",
  },
  receiverRendezvous: {
    src: "/case-studies/rendezvous-and-meet-cute/demos/receiver-rendezvous.webm",
    alt: "Agree to see each other on a map for 30 minutes",
    width: 616,
    height: 1336,
    device: "phone",
    caption: "Agree to see each other on a map for 30 minutes",
  },
  senderPremiumMeetCute: {
    src: "/case-studies/rendezvous-and-meet-cute/demos/sender-premium-meet-cute.webm",
    alt: "Swipe right on someone nearby and ask to meet up",
    width: 616,
    height: 1336,
    device: "phone",
    caption: "Swipe right on someone nearby and ask to meet up",
  },
  receiverMeetCute: {
    src: "/case-studies/rendezvous-and-meet-cute/demos/receiver-meet-cute.webm",
    alt: "See who wants to meet you IRL, even without Premium",
    width: 616,
    height: 1336,
    device: "phone",
    caption: "See who wants to meet you IRL, even without Premium",
  },
  config: {
    src: "/case-studies/rendezvous-and-meet-cute/demos/config.webm",
    alt: "Stay in control with opt-in location permissions",
    width: 616,
    height: 1336,
    device: "phone",
    caption: "Stay in control with opt-in location permissions",
  },
  senderFree: {
    src: "/case-studies/rendezvous-and-meet-cute/demos/sender-free.webm",
    alt: "Upsell in Context",
    width: 616,
    height: 1336,
    device: "phone",
  },
  watchSenderRendezvous: {
    src: "/case-studies/rendezvous-and-meet-cute/demos/watch-sender-rendezvous.webm",
    alt: "Sending a Rendezvous request",
    width: 1098,
    height: 1598,
    device: "watch",
    caption: "Sending a Rendezvous request",
  },
  watchReceiverRendezvous: {
    src: "/case-studies/rendezvous-and-meet-cute/demos/watch-receiver-rendezvous.webm",
    alt: "Responding to a Rendezvous request",
    width: 1098,
    height: 1598,
    device: "watch",
    caption: "Responding to a Rendezvous request",
  },
  watchReceiverHelpMeFind: {
    src: "/case-studies/rendezvous-and-meet-cute/demos/watch-receiver-help-me-find.webm",
    alt: "Close the Distance",
    width: 1098,
    height: 1598,
    device: "watch",
  },
} satisfies Record<string, Video>;

/**
 * Renders the specified visual beneath the specified `label`,
 * which says where it appears in a case study.
 */
const PreviewBlock = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <section className="flex flex-col gap-6 border-t border-base-content/10 pt-6">
    <h2 className="font-mono text-sm text-base-content/60">{label}</h2>
    {children}
  </section>
);

const VisualsPreview = () => (
  // Clears the navigation bar, which floats above the top of the page
  <main className="mx-auto w-full max-w-5xl flex-1 px-6 pt-36 pb-12">
    <h1 className="pb-12 text-3xl font-bold">Visuals preview</h1>

    {/* The case studies' headers, which are wider than their content column */}
    <div className="flex flex-col gap-16 pb-16">
      <PreviewBlock label="VG / Header / carousel (window videos, expandable)">
        <Figure
          kind="carousel"
          videos={[
            VG_VIDEOS.search,
            VG_VIDEOS.collaboration,
            VG_VIDEOS.sources,
            VG_VIDEOS.conversation,
            VG_VIDEOS.analysis,
            VG_VIDEOS.tracking,
          ]}
          expandable
        />
      </PreviewBlock>

      <PreviewBlock label="R&MC / Header / carousel (phone videos)">
        <Figure
          kind="carousel"
          videos={[
            RMC_VIDEOS.senderPremiumRendezvous,
            RMC_VIDEOS.receiverRendezvous,
            RMC_VIDEOS.senderPremiumMeetCute,
            RMC_VIDEOS.receiverMeetCute,
            RMC_VIDEOS.config,
          ]}
        />
      </PreviewBlock>
    </div>

    {/* The case studies' content column, beside an empty
        stand-in for their table of contents */}
    <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-10">
      <div className="hidden lg:block" />

      <div className="flex min-w-0 flex-col gap-16">
        {/* Vibrant Grants */}
        <PreviewBlock label="VG / The Client / nsrTeam">
          <Figure kind="picture" picture={VG_PICTURES.nsrTeam} />
        </PreviewBlock>

        <PreviewBlock label="VG / The Client / cards (SERVICES, 3 columns)">
          <Figure
            kind="cards"
            cards={SERVICES.map(({ name, description, icon }) => ({
              icon,
              title: name,
              body: description,
            }))}
            columns={3}
          />
        </PreviewBlock>

        <PreviewBlock label="VG / The Opportunity / dataFlowModel (medium)">
          <Figure
            kind="picture"
            picture={VG_PICTURES.dataFlowModel}
            width="medium"
          />
        </PreviewBlock>

        <PreviewBlock label="VG / Our Strategy / StakeholderDiagram (small)">
          <Figure width="small">
            <StakeholderDiagram />
          </Figure>
        </PreviewBlock>

        <PreviewBlock label="VG / System Mapping / group">
          <Figure
            kind="group"
            visuals={[
              { kind: "picture", picture: VG_PICTURES.systemMappingFigurines },
              { kind: "picture", picture: VG_PICTURES.systemMappingInProgress },
            ]}
          />
        </PreviewBlock>

        <PreviewBlock label="VG / Field Work and SSIs / carousel (pictures, large)">
          <Figure
            kind="carousel"
            pictures={CLIENT_NON_PROFIT_PHOTOS.map(
              ({ caption, href, ...photo }) => ({
                ...photo,
                caption: (
                  <ExternalLink kind="underline" href={href}>
                    {caption}
                  </ExternalLink>
                ),
              }),
            )}
            aspectRatio={4 / 3}
            itemName="photo"
            width="large"
          />
        </PreviewBlock>

        <PreviewBlock label='VG / Card Sorting and Usability / group (align: "start")'>
          <Figure
            kind="group"
            align="start"
            visuals={[
              {
                kind: "picture",
                picture: VG_PICTURES.dendrogram,
                expandable: true,
              },
              {
                kind: "picture",
                picture: VG_PICTURES.usabilityTesting,
                expandable: true,
              },
            ]}
          />
        </PreviewBlock>

        <PreviewBlock label="VG / What We Learned / split-picture">
          <Figure
            kind="split-picture"
            left={VG_PICTURES.communityOriented}
            right={VG_PICTURES.dataDriven}
          />
        </PreviewBlock>

        <PreviewBlock label="VG / What We Learned / PageFan">
          <Figure caption={GRANT_OPPORTUNITY_CAPTION}>
            <PageFan
              pages={GRANT_OPPORTUNITY_PAGES}
              label={GRANT_OPPORTUNITY_LABEL}
            />
          </Figure>
        </PreviewBlock>

        <PreviewBlock label="VG / What We Learned / ReceiptComparison">
          <Figure>
            <ReceiptComparison />
          </Figure>
        </PreviewBlock>

        <PreviewBlock label="VG / Multi-Modal Ingestion / ingestionMechanism (small)">
          <Figure
            kind="picture"
            picture={VG_PICTURES.ingestionMechanism}
            width="small"
          />
        </PreviewBlock>

        <PreviewBlock label="VG / Holistic Relevance Assessments / search (expandable)">
          <Figure kind="video" video={VG_VIDEOS.search} noCaption expandable />
        </PreviewBlock>

        <PreviewBlock label="VG / Leverage Existing Sources / sources (expandable)">
          <Figure kind="video" video={VG_VIDEOS.sources} noCaption expandable />
        </PreviewBlock>

        <PreviewBlock label="VG / Generate Step-by-Step Guidance / analysis (expandable)">
          <Figure
            kind="video"
            video={VG_VIDEOS.analysis}
            noCaption
            expandable
          />
        </PreviewBlock>

        <PreviewBlock label="VG / Leave the Writing to the Experts / noWriting (expandable)">
          <Figure kind="video" video={VG_VIDEOS.noWriting} expandable />
        </PreviewBlock>

        <PreviewBlock label="VG / Conversational Data Gathering / conversation (expandable)">
          <Figure
            kind="video"
            video={VG_VIDEOS.conversation}
            noCaption
            expandable
          />
        </PreviewBlock>

        <PreviewBlock label="VG / Our Impact / testimonials">
          <Figure
            kind="testimonials"
            quotes={ACCEPTANCE_TESTING_TESTIMONIALS.map((text) => ({ text }))}
          />
        </PreviewBlock>

        <PreviewBlock label="VG / Our Impact / testimonials (featured, attributed, with a mark)">
          <Figure
            kind="testimonials"
            quotes={[
              {
                text: EXECUTIVE_DIRECTOR_TESTIMONIAL,
                attribution: {
                  name: CLIENT_EXECUTIVE_DIRECTOR.name,
                  href: CLIENT_EXECUTIVE_DIRECTOR.href,
                  title: `Executive Director, ${CLIENT.name}`,
                  mark: <ClientLogo client={CLIENT} />,
                },
                featured: true,
              },
            ]}
          />
        </PreviewBlock>

        <PreviewBlock label='VG / Our Impact / callout ("mark")'>
          <Figure
            kind="callout"
            callout={{
              kind: "mark",
              icon: Award,
              body: (
                <>
                  NSR had already <strong>secured partial funding</strong> less
                  than two weeks after our initial presentation of the
                  near-final concept.
                </>
              ),
            }}
          />
        </PreviewBlock>

        {/* Rendezvous and Meet-Cute */}
        <PreviewBlock label="R&MC / The Opportunity / NearbyIllustration">
          <Figure>
            <NearbyIllustration />
          </Figure>
        </PreviewBlock>

        <PreviewBlock label='R&MC / The Opportunity / callout ("eyebrow")'>
          <Figure
            kind="callout"
            callout={{ kind: "eyebrow", ...GUIDING_QUESTION }}
          />
        </PreviewBlock>

        <PreviewBlock label='R&MC / Establish Design Principles / cards (2 columns, h4, "inset", captioned)'>
          {/* Stands in for the `bg-base-200` accordion item that holds it */}
          <div className="rounded-box border border-base-content/10 bg-base-200 p-4">
            <Figure
              kind="cards"
              cards={DESIGN_PRINCIPLES.map(({ name, rule }) => ({
                title: name,
                body: rule,
              }))}
              columns={2}
              headingLevel={4}
              tone="inset"
              caption={DESIGN_PRINCIPLES_CAPTION}
            />
          </div>
        </PreviewBlock>

        <PreviewBlock label="R&MC / Consider Every Outcome / carousel (pictures, padded, expandable)">
          <Figure
            kind="carousel"
            pictures={USER_FLOWS}
            itemDuration={10000}
            paddingClassName="p-3 sm:p-5"
            itemName="diagram"
            expandable
            caption={USER_FLOWS_CAPTION}
          />
        </PreviewBlock>

        <PreviewBlock label="R&MC / Replicate Bumble's Design System / componentsLockup">
          <Figure
            kind="picture"
            picture={RMC_PICTURES.componentsLockup}
            expandable
          />
        </PreviewBlock>

        <PreviewBlock label="R&MC / Key Insights / RetentionChart">
          <Figure caption={RETENTION_CAPTION}>
            <RetentionChart />
          </Figure>
        </PreviewBlock>

        <PreviewBlock label="R&MC / Key Insights / ConnectionStaircase">
          <Figure caption={CONNECTION_STAIRCASE_CAPTION}>
            <ConnectionStaircase />
          </Figure>
        </PreviewBlock>

        <PreviewBlock label="R&MC / Key Insights / FirstDateTimelines">
          <Figure>
            <FirstDateTimelines />
          </Figure>
        </PreviewBlock>

        <PreviewBlock label="R&MC / Meet Up With Current Matches / senderPremiumRendezvous">
          <Figure
            kind="video"
            video={RMC_VIDEOS.senderPremiumRendezvous}
            noCaption
          />
        </PreviewBlock>

        <PreviewBlock label="R&MC / Meet Up With Potential Matches / senderPremiumMeetCute">
          <Figure
            kind="video"
            video={RMC_VIDEOS.senderPremiumMeetCute}
            noCaption
          />
        </PreviewBlock>

        <PreviewBlock label="R&MC / Requests You Can't Miss / receivedRendezvousRequest (phone)">
          <Figure
            kind="picture"
            picture={{
              ...RMC_PICTURES.receivedRendezvousRequest,
              device: "phone",
            }}
          />
        </PreviewBlock>

        <PreviewBlock label="R&MC / Requests You Can't Miss / receiverRendezvous">
          <Figure
            kind="video"
            video={RMC_VIDEOS.receiverRendezvous}
            noCaption
          />
        </PreviewBlock>

        <PreviewBlock label="R&MC / Requests That Skip the Paywall / receivedMeetCuteRequest (phone)">
          <Figure
            kind="picture"
            picture={{
              ...RMC_PICTURES.receivedMeetCuteRequest,
              device: "phone",
            }}
          />
        </PreviewBlock>

        <PreviewBlock label="R&MC / Requests That Skip the Paywall / receiverMeetCute">
          <Figure kind="video" video={RMC_VIDEOS.receiverMeetCute} noCaption />
        </PreviewBlock>

        <PreviewBlock label='R&MC / Persistent Notifications / group (captionStyle: "label", phone)'>
          <Figure
            kind="group"
            captionStyle="label"
            visuals={[
              {
                kind: "picture",
                picture: { ...RMC_PICTURES.swapActive, device: "phone" },
              },
              {
                kind: "picture",
                picture: { ...RMC_PICTURES.swapEndedEarly, device: "phone" },
              },
            ]}
          />
        </PreviewBlock>

        <PreviewBlock label="R&MC / Swap Statuses / swapStatuses (compact)">
          <Figure
            kind="picture"
            picture={{
              ...RMC_PICTURES.swapStatusesHorizontal,
              compact: RMC_PICTURES.swapStatusesVertical,
            }}
          />
        </PreviewBlock>

        <PreviewBlock label="R&MC / Ask and Answer / carousel (watch videos)">
          <Figure
            kind="carousel"
            videos={[
              RMC_VIDEOS.watchSenderRendezvous,
              RMC_VIDEOS.watchReceiverRendezvous,
            ]}
          />
        </PreviewBlock>

        <PreviewBlock label="R&MC / Close the Distance / almostThereCheckWatch (phone)">
          <Figure
            kind="picture"
            picture={{ ...RMC_PICTURES.almostThereCheckWatch, device: "phone" }}
          />
        </PreviewBlock>

        <PreviewBlock label="R&MC / Close the Distance / watchReceiverHelpMeFind">
          <Figure kind="video" video={RMC_VIDEOS.watchReceiverHelpMeFind} />
        </PreviewBlock>

        <PreviewBlock label="R&MC / Paywall Proposals, Not Participation / CapabilityTable">
          <Figure>
            <CapabilityTable />
          </Figure>
        </PreviewBlock>

        <PreviewBlock label="R&MC / Upsell in Context / nearbyUpsell (phone)">
          <Figure
            kind="picture"
            picture={{ ...RMC_PICTURES.nearbyUpsell, device: "phone" }}
          />
        </PreviewBlock>

        <PreviewBlock label="R&MC / Upsell in Context / senderFree">
          <Figure kind="video" video={RMC_VIDEOS.senderFree} />
        </PreviewBlock>

        <PreviewBlock label="R&MC / Reception / testimonials (featured, attributed)">
          <Figure
            kind="testimonials"
            quotes={[
              {
                text: FEATURED_INSTRUCTOR_TESTIMONIAL,
                attribution: INSTRUCTOR,
                featured: true,
              },
            ]}
          />
        </PreviewBlock>

        <PreviewBlock label="R&MC / Reception / testimonials">
          <Figure
            kind="testimonials"
            quotes={INSTRUCTOR_TESTIMONIALS.map((text) => ({ text }))}
          />
        </PreviewBlock>
      </div>
    </div>
  </main>
);

export default VisualsPreview;
