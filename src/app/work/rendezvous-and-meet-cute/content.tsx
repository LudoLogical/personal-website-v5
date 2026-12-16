import { Compass, Info } from "lucide-react";
import type {
  Callout,
  CardItem,
  Picture,
  Quote,
  Video,
} from "@/components/media/Figure";
import type { FeaturedActivity } from "@/components/projects/ActivityAccordionItem";
import type { AdditionalActivity } from "@/components/projects/AdditionalActivities";
import {
  ArtifactKind,
  type Artifact,
} from "@/components/projects/ArtifactStrip";
import type { CaseStudyTeaser } from "@/components/projects/CaseStudyCard";
import type { Client } from "@/components/projects/CaseStudySummary";
import type { FeatureGroup } from "@/components/projects/FeatureGroupShowcase";
import type { Insight } from "@/components/projects/InsightHero";
import type {
  Heading,
  SectionHeading,
} from "@/components/sections/TableOfContents";
import ExternalLink from "@/components/text/ExternalLink";
import Mark from "@/components/ui/Mark";
import { CapabilityTable } from "./illustrations";

export const TITLE = "Bumble Rendezvous and Meet-Cute";

export const SUBTITLE =
  "Consent-first location swapping that brings the joy of serendipity back to dating";

export const VIDEOS = {
  senderPremiumRendezvous: {
    src: "/work/rendezvous-and-meet-cute/demos/sender-premium-rendezvous.webm",
    alt: "A screen recording in which a Premium user opens their chat with a nearby match, asks them to swap locations, and then cancels the request from the Chats page, after which the chat logs that the request was cancelled.",
    width: 616,
    height: 1336,
    device: "phone",
    caption: "Ask a match to meet up right from your chat",
  },
  receiverRendezvous: {
    src: "/work/rendezvous-and-meet-cute/demos/receiver-rendezvous.webm",
    alt: "A screen recording in which a user follows a nearby match's request to swap locations from the People page to their chat, accepts the request, sees both of their own and their match's locations on a map, and later stops the swap early, after which the chat logs how it ended.",
    width: 616,
    height: 1336,
    device: "phone",
    caption: "Agree to see each other on a map for 30 minutes",
  },
  senderPremiumMeetCute: {
    src: "/work/rendezvous-and-meet-cute/demos/sender-premium-meet-cute.webm",
    alt: "A screen recording in which a Premium user taps a new button on a nearby potential match's profile. The user then confrims that they want to both swipe right on the potential match and ask to meet up, after which the next profile appears.",
    width: 616,
    height: 1336,
    device: "phone",
    caption: "Swipe right on someone nearby and ask to meet up",
  },
  receiverMeetCute: {
    src: "/work/rendezvous-and-meet-cute/demos/receiver-meet-cute.webm",
    alt: "A screen recording in which a non-Premium user sees on their Liked You page that a potential match wants to arrange a Meet-Cute, opens a modal dialog explaining what that means, and accepts the Meet-Cute request, which opens a map showing where they both are.",
    width: 616,
    height: 1336,
    device: "phone",
    caption: "See who wants to meet you IRL, even without Premium",
  },
  config: {
    src: "/work/rendezvous-and-meet-cute/demos/config.webm",
    alt: 'A screen recording in which a user grants the Bumble app access to their precise location during onboarding. Later, on the Settings page, the user turns off "Let others know when I\'m nearby". They then briefly turn off "Use precise location," which hides the first option.',
    width: 616,
    height: 1336,
    device: "phone",
    caption: "Stay in control with opt-in location permissions",
  },
  senderFree: {
    src: "/work/rendezvous-and-meet-cute/demos/sender-free.webm",
    alt: "A screen recording in which a non-Premium user taps the Meet-Cute button on a nearby potential match's profile and the Rendezvous button in a chat with a nearby existing match; both actions open an invitation to get Premium instead.",
    width: 616,
    height: 1336,
    device: "phone",
  },
  watchSenderRendezvous: {
    src: "/work/rendezvous-and-meet-cute/demos/watch-sender-rendezvous.webm",
    alt: "A recording of a smartwatch screen in which a user opens their chat with a nearby match, sends them a Rendezvous request, and later returns to the chat to cancel it.",
    width: 1098,
    height: 1598,
    device: "watch",
    caption: "Sending a Rendezvous request",
  },
  watchReceiverRendezvous: {
    src: "/work/rendezvous-and-meet-cute/demos/watch-receiver-rendezvous.webm",
    alt: "A recording of a smartwatch screen in which a user opens their chat with a nearby match, notices a Rendezvous request from that match, and accepts it, after which the location swap icon on the match's chat turns green.",
    width: 1098,
    height: 1598,
    device: "watch",
    caption: "Responding to a Rendezvous request",
  },
  watchReceiverHelpMeFind: {
    src: "/work/rendezvous-and-meet-cute/demos/watch-receiver-help-me-find.webm",
    alt: 'A recording of a smartwatch screen in which a user taps on a "Help me find" button during a location swap, follows arrows toward their match that appear on the watch face until a celebratory "You made it!" screen appears, and then ends the swap early.',
    width: 1098,
    height: 1598,
    device: "watch",
  },
} satisfies Record<string, Video>;

// Listed in the order in which a match would encounter them
export const HEADER_VIDEOS: Video<"phone">[] = [
  VIDEOS.senderPremiumRendezvous,
  VIDEOS.receiverRendezvous,
  VIDEOS.senderPremiumMeetCute,
  VIDEOS.receiverMeetCute,
  VIDEOS.config,
];

export const ROLE = "Sole UX Designer";

export const CLIENT: Client = {
  name: "Bumble (Concept)",
  logo: "/marks/logos/bumble.png",
  note: {
    heading: "Disclaimer",
    icon: Info,
    body: (
      <>
        <strong>
          This is a concept project. It is not affiliated with or endorsed by
          Bumble Inc.
        </strong>{" "}
        The opportunity, specifications, and analytics referenced below were
        fabricated by faculty of Carnegie Mellon University&apos;s
        Human-Computer Interaction Institute to simulate real-world practice.
      </>
    ),
  },
};

export const PLATFORMS = "Mobile and Watch";

export const TIMELINE = {
  start: "2026-01",
  end: "2026-03",
  duration: "5 weeks",
};

export const TEASER: CaseStudyTeaser = {
  href: "/work/rendezvous-and-meet-cute",
  title: TITLE,
  subtitle: SUBTITLE,
  client: CLIENT,
  role: ROLE,
  timeline: TIMELINE,
  picture: {
    src: "/work/rendezvous-and-meet-cute/cover.png",
    width: 402,
    height: 874,
    device: "phone",
  },
  stageColor: "var(--color-bumble-yellow)",
};

export const GUIDING_QUESTION: Callout = {
  kind: "eyebrow",
  heading: "Guiding Question",
  icon: Compass,
  body: "How might we help people who actually like each other meet up IRL without revealing their exact locations to anyone else?",
};

export const INSTRUCTOR = {
  name: "Meg Neumann",
  href: "https://hcii.cmu.edu/people/meg-neumann",
  title:
    "Assistant Teaching Professor, Human-Computer Interaction Institute, Carnegie Mellon University",
  portrait: "/marks/people/meg-neumann.webp",
};

export const FEATURED_ACTIVITIES = {
  reframing: {
    name: "Reframe the Challenge",
    purpose: (
      <>
        <strong>Align</strong> the business goal and user needs
      </>
    ),
  },
  principles: {
    name: "Establish Design Principles",
    purpose: (
      <>
        Decide how to approach <strong>difficult trade-offs</strong> ahead of
        time
      </>
    ),
  },
  outcomes: {
    name: "Consider Every Outcome",
    purpose: (
      <>
        Design the <strong>entire user experience</strong>, not just the happy
        path
      </>
    ),
  },
  designSystem: {
    name: "Replicate Bumble's Design System",
    purpose: (
      <>
        <strong>Make everything feel native</strong> to an app that millions of
        people already know
      </>
    ),
  },
} satisfies Record<string, FeaturedActivity>;

export const HESITATIONS_CAPTION =
  "My reframing focused on what keeps matches from meeting in person. (The above quotes are illustrative, not from actual research participants.)";

export const DESIGN_PRINCIPLES: CardItem[] = [
  {
    title: "Safety first.",
    body: "Maximize user safety by default, even if doing so reduces the number of nearby matches that show up for subscribers.",
  },
  {
    title: "Empower users.",
    body: "Ensure users always have control over others' access to their location, even if it increases feature and/or flow complexity.",
  },
  {
    title: "Profit without inequity.",
    body: "Deliver a higher-value experience to paying subscribers, but not in a way that affords them more privacy than non-paying users.",
  },
  {
    title: "Responsible promotion.",
    body: "Do not solicit precise location data collection from users who have declined to enable it before, even if doing so means a smaller data set for internal analysis.",
  },
];

export const DESIGN_PRINCIPLES_CAPTION = (
  <>
    &ldquo;These are really well done.&rdquo; -{" "}
    <ExternalLink kind="inline" href={INSTRUCTOR.href}>
      {INSTRUCTOR.name}
    </ExternalLink>
  </>
);

// Listed in the order in which a user would encounter them
export const USER_FLOWS: Picture[] = [
  {
    src: "/work/rendezvous-and-meet-cute/user-flows/onboarding-and-settings.png",
    alt: 'A flowchart titled "Onboarding and Settings" that shows how users grant location permission during onboarding and later toggle precise location and nearby visibility on the settings page.',
    width: 981,
    height: 492,
  },
  {
    src: "/work/rendezvous-and-meet-cute/user-flows/sending-a-rendezvous-request.png",
    alt: 'A flowchart titled "Sending a Rendezvous Request" that shows how users start a request from a notification or a chat, how non-Premium users are upsold, and how a sent request can be cancelled, declined, or left to expire.',
    width: 1398,
    height: 624,
  },
  {
    src: "/work/rendezvous-and-meet-cute/user-flows/responding-to-a-rendezvous-request.png",
    alt: 'A flowchart titled "Responding to a Rendezvous Request" that shows how users respond to a request from a notification, the Chats page, or the People page, and what happens when it\'s accepted, declined, cancelled, or left to expire.',
    width: 1192,
    height: 660,
  },
  {
    src: "/work/rendezvous-and-meet-cute/user-flows/sending-a-meet-cute-request.png",
    alt: 'A flowchart titled "Sending a Meet-Cute Request" that shows how users send a request from the People page, how non-Premium users are upsold, and how a basic swipe bypasses the request.',
    width: 1023,
    height: 436,
  },
  {
    src: "/work/rendezvous-and-meet-cute/user-flows/responding-to-a-meet-cute-request.png",
    alt: 'A flowchart titled "Responding to a Meet-Cute Request" that shows how users respond to a request from the Liked You page, with outcomes that depend on whether they have Premium.',
    width: 964,
    height: 504,
  },
  {
    src: "/work/rendezvous-and-meet-cute/user-flows/swapping-locations.png",
    alt: 'A flowchart titled "Swapping Locations" that shows how users view each other\'s locations from a persistent notification or any of four pages, and what the chat logs when a swap expires or either person stops it early.',
    width: 1306,
    height: 525,
  },
];

export const USER_FLOWS_CAPTION =
  "What if someone cancels or declines? What if only one user has Premium? What if two matches want to meet up with the same user at the same time?";

// Shared by both orientations of the swap status diagram
const SWAP_STATUSES_ALT =
  'A state diagram of a location swap. A match who is "Not nearby" becomes one you can "Ask to rendezvous" when they come nearby, and reverts when they leave. Sending a request makes the swap pending, during which the sender sees "Cancel rendezvous request" and the recipient sees "Wants to rendezvous!" If the request is accepted, the swap becomes active ("Swapping locations"). If it\'s cancelled, declined, or expired, the match reverts to "Ask to rendezvous," as it also does after 30 minutes pass or when either person stops an active swap early.';

export const PICTURES = {
  componentsLockup: {
    src: "/work/rendezvous-and-meet-cute/components-lockup.png",
    alt: "A collage of components in Bumble's style, including chat list items, filter chips, profile cards, colored banners, settings rows, tooltips, and a match modal.",
    width: 1672,
    height: 1080,
    caption:
      "Copying Bumble's look and feel accurately meant hand-crafting more than 30 components from scratch.",
  },
  receivedRendezvousRequest: {
    src: "/work/rendezvous-and-meet-cute/notifications/received-rendezvous-request.png",
    alt: 'An Android notification from Bumble that reads "Jasmine wants to swap locations. Swaps last for 30 minutes. Either of you can stop the swap early at any time." It has Accept and Decline buttons.',
    width: 380,
    height: 152,
    device: "phone",
  },
  receivedMeetCuteRequest: {
    src: "/work/rendezvous-and-meet-cute/notifications/received-meet-cute-request.png",
    alt: 'An Android notification from Bumble that reads "Someone new wants to meet you! Open the app to see who it is and arrange a meet-cute with them."',
    width: 380,
    height: 124,
    device: "phone",
  },
  swapActive: {
    src: "/work/rendezvous-and-meet-cute/notifications/swap-active.png",
    alt: 'An Android notification from Bumble that reads "You\'re swapping locations! Jasmine can see where you are. Time remaining: 29:59." It has View map and Stop swapping buttons.',
    width: 380,
    height: 152,
    device: "phone",
    caption: "During a swap",
  },
  swapEndedEarly: {
    src: "/work/rendezvous-and-meet-cute/notifications/swap-ended-early.png",
    alt: 'An Android notification from Bumble that reads "Location swap ended early. Jasmine stopped swapping locations with you."',
    width: 380,
    height: 124,
    device: "phone",
    caption: "If a swap ends early",
  },
  swapStatuses: {
    src: "/work/rendezvous-and-meet-cute/state-diagrams/state-diagram-horizontal.png",
    alt: SWAP_STATUSES_ALT,
    width: 662,
    height: 229,
    compact: {
      src: "/work/rendezvous-and-meet-cute/state-diagrams/state-diagram-vertical.png",
      alt: SWAP_STATUSES_ALT,
      width: 313,
      height: 374,
    },
  },
  almostThereCheckWatch: {
    src: "/work/rendezvous-and-meet-cute/notifications/almost-there-check-watch.png",
    alt: 'An Android notification from Bumble that reads "You\'re almost there! Need help finding Jasmine? Check the Bumble app on your Pixel Watch 4!"',
    width: 380,
    height: 124,
    device: "phone",
  },
  nearbyUpsell: {
    src: "/work/rendezvous-and-meet-cute/notifications/nearby-upsell.png",
    alt: 'An Android notification from Bumble that reads "Jasmine is nearby! Arrange a rendezvous with Premium."',
    width: 380,
    height: 104,
    device: "phone",
  },
} satisfies Record<string, Picture>;

export const ADDITIONAL_ACTIVITIES_HEADING = "Other Design Activities";

export const ADDITIONAL_ACTIVITIES: AdditionalActivity[] = [
  { name: "Data analytics" },
  { name: "Micro-interaction design" },
  { name: "Motion design" },
  { name: "Interactive prototyping" },
];

export const INSIGHTS = {
  mutualInterest: {
    headline: "Location sharing features should build on mutual interest.",
    details: (
      <>
        Bumble&apos;s user retention data suggests that{" "}
        <strong>
          previous proximity features fell short in part because they cast a
          wide net
        </strong>{" "}
        when disclosing users&apos; precise locations instead of focusing on
        matches who share a mutual interest in meeting IRL.
      </>
    ),
  },
  nextRung: {
    headline: "Meeting up is the next rung on a ladder users already climb.",
    details: (
      <>
        Matches interact in ways that reflect increasing levels of trust.
        Texting comes first, then voice calls, then video calls.{" "}
        <strong>Meeting in person is the natural next step</strong>, so the
        entry point for IRL encounters should live right next to the entry
        points for virtual ones.
      </>
    ),
  },
  chanceEncounters: {
    headline: "Swiping sacrifices the magic of a chance encounter.",
    details:
      "Dating apps make it easy to find potential partners, but turning a match into a meeting can take a lot of time and effort. Learning that a match is nearby can simulate the spontaneity of randomly running into a love interest.",
  },
} satisfies Record<string, Insight>;

export const RETENTION_CAPTION =
  "According to data provided at the start of the project, the user retention rates for two earlier proximity features fell by about two-thirds in just six months.";

export const CONNECTION_STAIRCASE_CAPTION =
  "Each way to connect with a match is a little more intimate than the one that precedes it.";

export const WATCH_VIDEOS: Video<"watch">[] = [
  VIDEOS.watchSenderRendezvous,
  VIDEOS.watchReceiverRendezvous,
];

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    heading: { id: "ask-to-swap-locations", label: "Ask to Swap Locations" },
    features: [
      {
        eyebrow: "Rendezvous",
        headline: "Meet Up With Current Matches",
        description: (
          <>
            The new Rendezvous button{" "}
            <strong>
              only appears when a match is nearby, exactly when it&apos;s
              actionable
            </strong>
            . Requests appear in the conversations themselves because asking to
            meet up happens there already.
          </>
        ),
        visuals: [
          {
            kind: "video",
            video: VIDEOS.senderPremiumRendezvous,
            noCaption: true,
          },
        ],
      },
      {
        eyebrow: "Meet-Cute",
        headline: "Meet Up With Potential Matches",
        description: (
          <>
            The new Meet-Cute button looks and works like the ones for
            Compliments and SuperSwipes, so it{" "}
            <strong>
              builds on a design pattern that users already recognize
            </strong>
            . Plus, its confirmation modal clarifies that requesting a Meet-Cute
            also means swiping right to ensure that users understand exactly
            what&apos;s going on.
          </>
        ),
        visuals: [
          {
            kind: "video",
            video: VIDEOS.senderPremiumMeetCute,
            noCaption: true,
          },
        ],
      },
    ],
    paired: true,
  },
  {
    heading: { id: "answer-in-a-heartbeat", label: "Answer in a Heartbeat" },
    features: [
      {
        eyebrow: "Rendezvous",
        headline: "Requests You Can't Miss",
        description: (
          <>
            Receiving a Rendezvous request means that someone is ready to meet
            you right now, which is both time-sensitive and exciting.
            That&apos;s why active requests are shown in multiple places
            throughout the app and appear in Bumble&apos;s secondary blue so
            that they <strong>immediately grab users&apos; attention</strong>.
          </>
        ),
        visuals: [
          { kind: "picture", picture: PICTURES.receivedRendezvousRequest },
          { kind: "video", video: VIDEOS.receiverRendezvous, noCaption: true },
        ],
      },
      {
        eyebrow: "Meet-Cute",
        headline: "Requests That Skip the Paywall",
        description:
          "Normally, only Premium users can see who has liked them, but Meet-Cutes don't work unless you can see who sent them. Letting every Meet-Cute through the paywall circumvents this issue without reducing the value of Premium because it makes the ability to send Meet-Cutes even more powerful.",
        visuals: [
          { kind: "picture", picture: PICTURES.receivedMeetCuteRequest },
          { kind: "video", video: VIDEOS.receiverMeetCute, noCaption: true },
        ],
      },
    ],
    paired: true,
  },
  {
    heading: {
      id: "stay-on-top-of-every-swap",
      label: "Stay on Top of Every Swap",
    },
    features: [
      {
        headline: "Persistent Notifications",
        description: (
          <>
            Precise location data is intimate, so its visibility should always
            be visible. Persistent notifications{" "}
            <strong>keep active swaps in view</strong> and empower either person
            to stop a swap at any time.
          </>
        ),
        visuals: [
          {
            kind: "group",
            captionStyle: "label",
            visuals: [
              { kind: "picture", picture: PICTURES.swapActive },
              { kind: "picture", picture: PICTURES.swapEndedEarly },
            ],
          },
        ],
      },
      {
        headline: "Swap Statuses",
        description: (
          <>
            Whether a match is nearby, a Rendezvous request is pending, or a
            Meet-Cute is underway,{" "}
            <strong>
              every stage of a location swap has its own consistent color and
              wording
            </strong>{" "}
            that are easy to grasp at a glance. Chat histories also log how each
            request turned out, a useful touch inspired by the alerts that
            Snapchat displays when someone screenshots a snap.
          </>
        ),
        visuals: [{ kind: "picture", picture: PICTURES.swapStatuses }],
      },
    ],
  },
  {
    heading: {
      id: "meet-up-from-your-wrist",
      label: "Meet Up From Your Wrist",
    },
    features: [
      {
        headline: "Ask and Answer",
        description: (
          <>
            Location swaps are time-sensitive and likely to be sought while out
            and about, so you can{" "}
            <strong>
              send, cancel, and respond to Rendezvous requests in the new Bumble
              smartwatch app
            </strong>
            . Meet-Cute requests remain exclusive to phones, though, since
            discovering someone new deserves a larger screen.
          </>
        ),
        asideVisuals: [{ kind: "carousel", videos: WATCH_VIDEOS }],
      },
      {
        headline: "Close the Distance",
        description: (
          <>
            Maps make it easy to get to the right venue, but can&apos;t help
            with finding the right person in a crowd. The new Bumble smartwatch
            app{" "}
            <strong>
              guides you directly to your match so you don&apos;t have to
              navigate the last few hundred feet while fussing with your phone.
            </strong>
          </>
        ),
        visuals: [{ kind: "picture", picture: PICTURES.almostThereCheckWatch }],
        asideVisuals: [
          { kind: "video", video: VIDEOS.watchReceiverHelpMeFind },
        ],
      },
    ],
  },
  {
    heading: {
      id: "responsible-service-design",
      label: "Responsible Service Design",
    },
    features: [
      {
        headline: "Paywall Proposals, Not Participation",
        description: (
          <>
            Only subscribers can send requests, but{" "}
            <strong>anyone can receive and respond to one</strong>. That makes
            Premium more valuable without making it more privileged, since
            access to other users&apos; precise locations is gated not by a
            paywall, but by mutual consent.
          </>
        ),
        visuals: [{ children: <CapabilityTable /> }],
      },
      {
        headline: "Upsell in Context",
        description: (
          <>
            Free users are invited to upgrade{" "}
            <strong>
              at the exact moments in which the power to initiate a Rendezvous
              or Meet-Cute would be the most compelling
            </strong>
            : when one of their matches is nearby and when they tap to ask for a
            swap. Being on the receiving end is also an effective sales pitch
            since every request a free user gets shows off what asking could do
            for them.
          </>
        ),
        visuals: [{ kind: "picture", picture: PICTURES.nearbyUpsell }],
        asideVisuals: [{ kind: "video", video: VIDEOS.senderFree }],
      },
    ],
  },
];

export const SECTION_HEADINGS = {
  opportunity: { id: "opportunity", label: "The Opportunity" },
  approach: { id: "approach", label: "My Approach" },
  insights: { id: "insights", label: "Key Insights" },
  solution: {
    id: "solution",
    label: "My Solution",
    subheadings: FEATURE_GROUPS.map(({ heading }) => heading),
  },
  reception: { id: "reception", label: "Reception" },
} satisfies Record<string, SectionHeading>;

// Keyed like `SECTION_HEADINGS`, then by each paragraph's role
export const PROSE = {
  opportunity: {
    intro: (
      <>
        Bumble&apos;s Customer Acquisition Team wanted to convert more free
        users into paying subscribers by{" "}
        <strong>
          using their precise location data to notify them of nearby matches
        </strong>
        .
      </>
    ),
    reframing: (
      <>
        Location-aware notifications could definitely make meeting up feel more
        effortless and spontaneous, but I saw an opportunity to make this idea
        even better by{" "}
        <strong>
          focusing on the matches with whom users would actually be open to
          meeting in person
        </strong>
        . That simple change would both make the alerts more relevant and help
        protect the trust that Bumble has built in the safety of its platform.
      </>
    ),
  },
  solution: {
    intro: (
      <>
        <strong>Bumble Rendezvous</strong> and <strong>Bumble Meet-Cute</strong>{" "}
        allow Premium and Premium+ subscribers to ask current matches
        (Rendezvous) and nearby potential matches (Meet-Cute) to{" "}
        <strong>swap precise locations for 30 minutes</strong>. Nobody sees
        anything unless both people agree, and either person can stop the swap
        at any time.
      </>
    ),
  },
  reception: {
    intro: (
      <>
        Rendezvous and Meet-Cute were praised for both the{" "}
        <strong>depth of thinking</strong> behind them and the{" "}
        <strong>craftsmanship</strong> with which they were implemented.
      </>
    ),
    conclusion: (
      <>
        Rendezvous and Meet-Cute recreate the thrill of chance encounters with
        someone special. Making those moments safe meant designing for every way
        they could unfold so that the rare person with unpleasant intentions
        can&apos;t spoil the magic for everyone else.{" "}
        <strong>
          The result is a delightful little nudge that helps future couples
          convert &ldquo;we should meet up sometime&rdquo; into &ldquo;I&apos;m
          on my way.&rdquo;
        </strong>
      </>
    ),
  },
};

export const FEATURED_INSTRUCTOR_TESTIMONIAL: Quote = {
  text: "This project demonstrates a high-quality, highly consistent body of work with unusually deep end-to-end systems thinking.",
  attribution: {
    name: INSTRUCTOR.name,
    href: INSTRUCTOR.href,
    title: INSTRUCTOR.title,
    mark: <Mark name={INSTRUCTOR.name} graphic={INSTRUCTOR.portrait} small />,
  },
  featured: true,
};

export const INSTRUCTOR_TESTIMONIALS: Quote[] = [
  {
    text: "[The designs] show a mature ability to reason about how a feature impacts the full product ecosystem, not just individual screens.",
  },
  {
    text: "No other student, for example, is telling me the differences in different types of notifications in Android's system, in terms of how long they persist.",
  },
  {
    text: "[The project] overall was extremely well thought-through and beautifully executed.",
  },
  { text: "You should feel very proud of what you've produced here." },
];

export const ARTIFACTS_HEADING: Heading = {
  id: "artifacts",
  label: "Behind the Scenes",
};

export const ARTIFACTS: Artifact[] = [
  {
    label: "Design Brief (Original)",
    href: "/work/rendezvous-and-meet-cute/artifacts/original-design-brief.pdf",
    kind: ArtifactKind.Document,
  },
  {
    label: "Design Brief (My Reframing)",
    href: "/work/rendezvous-and-meet-cute/artifacts/reframed-design-brief.pdf",
    kind: ArtifactKind.Document,
  },
  {
    label: "Figma File",
    href: "https://www.figma.com/design/aLgwZhLon6tuO9HCRjss5Q/project-002",
    kind: ArtifactKind.DesignFile,
  },
];
