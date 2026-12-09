import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Figure } from "@/app/work/figures";
import {
  CONNECTION_STAIRCASE_CAPTION,
  PICTURES as RMC_PICTURES,
  RETENTION_CAPTION,
} from "@/app/work/rendezvous-and-meet-cute/content";
import {
  CapabilityTable,
  ConnectionStaircase,
  FirstDateTimelines,
  NearbyIllustration,
  RetentionChart,
} from "@/app/work/rendezvous-and-meet-cute/illustrations";
import {
  GRANT_OPPORTUNITY_CAPTION,
  GRANT_OPPORTUNITY_LABEL,
  GRANT_OPPORTUNITY_PAGES,
  PICTURES as VG_PICTURES,
} from "@/app/work/vibrant-grants/content";
import {
  PageFan,
  ReceiptComparison,
  StakeholderDiagram,
} from "@/app/work/vibrant-grants/illustrations";

// TODO: Delete this temporary route once both case studies use `Figure`

export const metadata: Metadata = {
  title: "Visuals preview",
  robots: { index: false },
};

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

    {/* The case studies' content column, beside an empty
        stand-in for their table of contents */}
    <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-10">
      <div className="hidden lg:block" />

      <div className="flex min-w-0 flex-col gap-16">
        {/* Vibrant Grants */}
        <PreviewBlock label="VG / The Client / nsrTeam">
          <Figure kind="picture" picture={VG_PICTURES.nsrTeam} />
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

        {/* Rendezvous and Meet-Cute */}
        <PreviewBlock label="R&MC / The Opportunity / NearbyIllustration">
          <Figure>
            <NearbyIllustration />
          </Figure>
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

        <PreviewBlock label="R&MC / Requests You Can't Miss / receivedRendezvousRequest (phone)">
          <Figure
            kind="picture"
            picture={{
              ...RMC_PICTURES.receivedRendezvousRequest,
              device: "phone",
            }}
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

        <PreviewBlock label="R&MC / Close the Distance / almostThereCheckWatch (phone)">
          <Figure
            kind="picture"
            picture={{ ...RMC_PICTURES.almostThereCheckWatch, device: "phone" }}
          />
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
      </div>
    </div>
  </main>
);

export default VisualsPreview;
