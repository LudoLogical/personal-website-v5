import { Award, ChartColumn, HandCoins, Sprout } from "lucide-react";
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
import type {
  Client,
  TeamMember,
} from "@/components/projects/CaseStudySummary";
import type { FeatureGroup } from "@/components/projects/FeatureGroupShowcase";
import type { Insight } from "@/components/projects/InsightHero";
import type {
  Heading,
  SectionHeading,
} from "@/components/sections/TableOfContents";
import ExternalLink from "@/components/text/ExternalLink";
import Mark from "@/components/ui/Mark";
import { NUM_GRANT_OPPORTUNITY_PAGES } from "./illustrations";

export const TITLE = "Vibrant Grants";

export const SUBTITLE =
  "An end-to-end grant workflow for community-driven non-profit leaders";

export const VIDEOS = {
  search: {
    src: "/work/vibrant-grants/demos/search.webm",
    alt: "A screen recording of Vibrant Grants in which a user searches for food-related grants from the dashboard, sees results sorted by relevance, and clicks on one of them to show its details.",
    width: 1920,
    height: 1200,
    device: "window",
    caption: "Find the perfect grant opportunity",
  },
  collaboration: {
    src: "/work/vibrant-grants/demos/collaboration.webm",
    alt: 'A screen recording of Vibrant Grants in which a user lists their organization as open to collaborating on a grant, sees that two other organizations have done the same, and sends one of them a prefilled "warm introduction".',
    width: 1920,
    height: 1200,
    device: "window",
    caption: "Team up with other like-minded organizations",
  },
  sources: {
    src: "/work/vibrant-grants/demos/sources.webm",
    alt: "A screen recording of Vibrant Grants in which a user starts gathering data for a grant application, reviews which sources the application can access, and then selects three of the four relevant data points that were found for analysis.",
    width: 1920,
    height: 1200,
    device: "window",
    caption: "Draw from curated and familiar data sources",
  },
  conversation: {
    src: "/work/vibrant-grants/demos/conversation.webm",
    alt: "A screen recording of Vibrant Grants in which a user gathers data about a report question in conversation with an AI assistant by approving suggestions sourced from their original grant application, mentioning blood pressure screenings to the assistant, and supplying a webpage from which the assistant extracts a workshop count.",
    width: 1920,
    height: 1200,
    device: "window",
    caption: "Convert simple conversations into usable impact data",
  },
  analysis: {
    src: "/work/vibrant-grants/demos/analysis.webm",
    alt: "A screen recording of Vibrant Grants in which a user submits three data points for analysis and expands one of the cards they get back, which explains a local health statistic in plain language, compares it to county figures, and suggests how to cite it in a grant application.",
    width: 1920,
    height: 1200,
    device: "window",
    caption:
      "Understand relevant data and use it to strengthen grant applications",
  },
  tracking: {
    src: "/work/vibrant-grants/demos/tracking.webm",
    alt: "A screen recording of Vibrant Grants in which a user responds to a dashboard alert about an overdue report by confirming that they submitted it, which moves the grant on to its next report deadline in the interface.",
    width: 1920,
    height: 1200,
    device: "window",
    caption: "Stay on top of every grant from start to finish",
  },
  noWriting: {
    src: "/work/vibrant-grants/demos/no-writing.webm",
    alt: "A screen recording of Vibrant Grants in which a user reaches the end of a data analysis workflow, downloads every card in that analysis as a PDF for use in writing the application, and saves and exits to the dashboard.",
    width: 1920,
    height: 1200,
    device: "window",
  },
} satisfies Record<string, Video>;

// Listed in the order in which a non-profit leader would encounter them
export const HEADER_VIDEOS: Video<"window">[] = [
  VIDEOS.search,
  VIDEOS.collaboration,
  VIDEOS.sources,
  VIDEOS.conversation,
  VIDEOS.analysis,
  VIDEOS.tracking,
];

export const TIMELINE = { start: "2026-01", end: "2026-07" };

export const CLIENT: Client = {
  name: "New Sun Rising",
  href: "https://www.newsunrising.org",
  logo: "/marks/logos/nsr.png",
};

export const CLIENT_EXECUTIVE_DIRECTOR = {
  name: "Scott Wolovich",
  href: "https://www.linkedin.com/in/scott-wolovich-91141033b/",
  portrait: "/marks/people/scott-wolovich.jpg",
};

export const OUTCOME = (
  <>
    Endorsed for full implementation and integration by Executive Director{" "}
    <ExternalLink kind="inline" href={CLIENT_EXECUTIVE_DIRECTOR.href}>
      {CLIENT_EXECUTIVE_DIRECTOR.name}
    </ExternalLink>
  </>
);

export const TEAM: TeamMember[] = [
  {
    name: 'Daniel "Ludo" DeAnda',
    href: "https://www.linkedin.com/in/danielchristiandeanda/",
    role: "Lead Engineer",
    portrait: "/marks/people/daniel-ludo-deanda.png",
  },
  {
    name: "Soyon Kim",
    href: "https://www.linkedin.com/in/soyon-kim/",
    role: "Co-Lead Researcher and Designer",
    portrait: "/marks/people/soyon-kim.png",
  },
  {
    name: "Anissa Patel",
    href: "https://www.linkedin.com/in/anissa-patel/",
    role: "Project Manager and Data Engineer",
    portrait: "/marks/people/anissa-patel.png",
  },
  {
    name: "Priyal Shrivastava",
    href: "https://www.linkedin.com/in/priyalshri/",
    role: "Co-Lead Researcher and AI Strategist",
    portrait: "/marks/people/priyal-shrivastava.png",
  },
  {
    name: "Cameron Thompson",
    href: "https://www.linkedin.com/in/cameron-jaede-thompson/",
    role: "Co-Lead Designer",
    portrait: "/marks/people/cameron-thompson.png",
  },
];

export const TEASER: CaseStudyTeaser = {
  href: "/work/vibrant-grants",
  title: TITLE,
  subtitle: SUBTITLE,
  client: CLIENT,
  role: TEAM[0].role!, // every member of `TEAM` has a role
  timeline: TIMELINE,
  picture: {
    src: "/work/vibrant-grants/cover.png",
    width: 2559,
    height: 1599,
    device: "window",
  },
  // Matches the background of Vibrant Grants' UI
  stageColor: "#f2e2cf",
};

export const SERVICES: CardItem[] = [
  {
    icon: Sprout,
    title: "Capacity Building",
    body: "Growing from an idea to a fully developed organization",
  },
  {
    icon: HandCoins,
    title: "Accessible Funding",
    body: "Raising the capital necessary to deliver impact",
  },
  {
    icon: ChartColumn,
    title: "Data and Advocacy",
    body: "Helping orgs leverage data to communicate their impact and value",
  },
];

export const FEATURED_RESEARCH_METHODS = {
  systemMapping: {
    name: "Participatory System Mapping",
    purpose: (
      <>
        Discover how NSR&apos;s many services <strong>fit together</strong>
      </>
    ),
  },
  fieldWorkAndSSIs: {
    name: "Field Work and Semi-Structured Interviews",
    purpose: (
      <>
        Appreciate the <strong>experiences, processes, and pain points</strong>{" "}
        of non-profit leaders
      </>
    ),
  },
  cardSortingAndUsabilityTesting: {
    name: "Card Sorting and Usability Testing",
    purpose: (
      <>
        Assess how non-profit leaders intuit the{" "}
        <strong>organization and structure</strong> of NSR&apos;s digital
        services
      </>
    ),
  },
} satisfies Record<string, FeaturedActivity>;

export const PICTURES = {
  nsrTeam: {
    src: "/work/vibrant-grants/photos/new-sun-rising-team.jpg",
    alt: "The New Sun Rising staff cheering with their arms raised in front of an ivy-covered wall.",
    width: 2560,
    height: 1472,
  },
  dataFlowModel: {
    src: "/work/vibrant-grants/diagrams/data-flow-model-simplified.png",
    alt: "A diagram in which more than a dozen generic data stores and processes are joined by a tangle of criss-crossing solid and dashed arrows.",
    width: 2936,
    height: 1988,
    caption:
      "Modeling how data flowed through NSR revealed a disorganized and unnecessarily complex status quo.",
  },
  systemMappingFigurines: {
    src: "/work/vibrant-grants/photos/system-mapping-figurines.jpg",
    alt: 'Clay figurines with handwritten labels like "Non Profit," "Social Enterprise," and "Vibrancy Portal" sitting on a wooden table.',
    width: 4032,
    height: 3024,
    caption:
      "We made a custom set of figurines and pre-labeled some based on our initial research.",
  },
  systemMappingInProgress: {
    src: "/work/vibrant-grants/photos/system-mapping-in-progress.jpg",
    alt: "An NSR staff member gesturing at an arrangement of clay figurines, sticky notes, and hand-drawn arrows on a paper-covered table.",
    width: 5712,
    height: 4284,
    caption:
      "NSR staff helped us make a model out of our miniatures in an on-site workshop.",
  },
  dendrogram: {
    src: "/work/vibrant-grants/diagrams/dendrogram-mini.png",
    alt: "A diagram in which twenty concepts merge into six color-coded clusters at levels of consensus that range from 100% to 50%.",
    width: 1352,
    height: 1212,
    caption: (
      <>
        This diagram (known as a &ldquo;
        <ExternalLink
          kind="inline"
          href="https://en.wikipedia.org/wiki/Dendrogram"
        >
          dendrogram
        </ExternalLink>
        &rdquo;) shows how often{" "}
        <ExternalLink
          kind="inline"
          href="https://www.nngroup.com/articles/card-sorting-definition/"
        >
          card sorting
        </ExternalLink>{" "}
        participants grouped the concepts and content we gave them. Consensus
        decreases from left to right, so the leftmost merges represent the most
        common groupings.
      </>
    ),
    expanded: {
      src: "/work/vibrant-grants/diagrams/dendrogram-full.png",
      alt: 'A diagram in which twenty labeled concepts merge into six color-coded clusters at levels of consensus that range from 100% to 50%. The yellow cluster contains "Capacity Assessment," "Financial Tracking," "Virtual Support Center," and "Manage Organizational Data." The orange one contains "Explore Community Data," "Neighborhood Stories," "Community Voices," "Environmental Justice Tracks," and "Sustainability Sub-Index." Pink, which is a sub-cluster of orange, contains "The Vibrancy Index," "Interactive Analysis," "Opportunity Sub-Index," and "Culture Sub-Index." Red contains "About the Portal" and "Public Data Explorer." Green contains "Impact Tracking" and "Data Story Reports." Finally, three blue concepts remain completely isolated until the universal merge at 50% concensus: "Creative Advocacy Playbook," "Ecosystem Mapping," and "Sustainable Development Goals."',
      width: 2279,
      height: 1481,
    },
  },
  usabilityTesting: {
    src: "/work/vibrant-grants/diagrams/usability-testing.png",
    alt: 'A screenshot of NSR\'s Vibrancy Portal in which specific interface elements are annotated with the design questions "Noticeable?", "Known to users?", "Meaningful?", "Helpful?", and "Important?"',
    width: 1703,
    height: 1471,
    caption:
      "We were particularly interested in NSR's Vibrancy Index because our initial research suggested that it was underutilized. Our testing revealed that few people knew when, why, or even how to use it.",
  },
  // Alt text adapted from the SVG's own `aria-label`, which `<img>` ignores
  communityOriented: {
    src: "/work/vibrant-grants/diagrams/community-oriented.svg",
    alt: "A photo of a community supper annotated with handwritten circles and notes about the people in it.",
    width: 540,
    height: 380,
    caption: "Community-oriented",
  },
  // Alt text adapted from the SVG's own `aria-label`, which `<img>` ignores
  dataDriven: {
    src: "/work/vibrant-grants/diagrams/data-driven.svg",
    alt: "A photo of a community supper annotated with object labels and confidence scores that evoke computer vision interfaces.",
    width: 540,
    height: 380,
    caption: "Data-driven",
  },
  ingestionMechanism: {
    src: "/work/vibrant-grants/diagrams/ingestion-mechanism.png",
    alt: "A flowchart that shows a list of grant hub URLs being supplied to an algorithmic web scraper, the output of which is fed through an AI-powered grant parser before ending up in the Vibrant Grants database.",
    width: 936,
    height: 840,
  },
} satisfies Record<string, Picture>;

export const CLIENT_NON_PROFIT_PHOTOS: Picture[] = [
  {
    src: "/work/vibrant-grants/photos/client-non-profits-001.png",
    alt: "Four children crouching to examine a tree stump.",
    width: 1458,
    height: 1084,
    caption: (
      <ExternalLink
        kind="underline"
        href="https://www.newsunrising.org/project/art-in-the-garden/"
      >
        Art in the Garden
      </ExternalLink>
    ),
  },
  {
    src: "/work/vibrant-grants/photos/client-non-profits-002.jpg",
    alt: 'A room full of people seated at round tables and listening to a presenter. A slide projected on the walls reads "Who is in the room?"',
    width: 2560,
    height: 1920,
    caption: (
      <ExternalLink
        kind="underline"
        href="https://www.newsunrising.org/project/millvale-food-and-energy-hub/"
      >
        Millvale Food + Energy Hub
      </ExternalLink>
    ),
  },
  {
    src: "/work/vibrant-grants/photos/client-non-profits-003.jpg",
    alt: "A large room in which many neat rows of packed brown paper bags cover the floor.",
    width: 2016,
    height: 1512,
    caption: (
      <ExternalLink
        kind="underline"
        href="https://www.newsunrising.org/project/millvale-food-and-energy-hub/"
      >
        Millvale Food + Energy Hub
      </ExternalLink>
    ),
  },
  {
    src: "/work/vibrant-grants/photos/client-non-profits-004.jpg",
    alt: "Three people posing with a painting of raised fists in many skin tones and symbols from various religions above a single yellow bridge.",
    width: 1169,
    height: 894,
    caption: (
      <ExternalLink
        kind="underline"
        href="https://www.newsunrising.org/project/building-bridges-day/"
      >
        Building Bridges Day
      </ExternalLink>
    ),
  },
  {
    src: "/work/vibrant-grants/photos/client-non-profits-005.jpg",
    alt: "A handful of people sharing coffee and doughnuts around a table in a colorful café.",
    width: 2048,
    height: 1536,
    caption: (
      <ExternalLink
        kind="underline"
        href="https://www.newsunrising.org/project/arts-excursions-unlimited/"
      >
        Arts Excursions Unlimited
      </ExternalLink>
    ),
  },
];

export const ADDITIONAL_RESEARCH_METHODS_HEADING =
  "Additional Research Activities";

export const ADDITIONAL_RESEARCH_METHODS: AdditionalActivity[] = [
  {
    name: "Directed storytelling",
    href: "https://www.youtube.com/watch?v=x8OJd4tpMoM",
  },
  {
    name: "MoSCoW analysis",
    href: "https://en.wikipedia.org/wiki/MoSCoW_method",
  },
  {
    name: "Mixed-methods survey",
    href: "https://www.nngroup.com/articles/mixed-methods-research/",
  },
  {
    name: "Speed dating",
    href: "https://www.designreference.xyz/ux-methods/ideation/speed-dating",
  },
  { name: "Co-design", href: "https://ixdf.org/literature/topics/codesign" },
  {
    name: "Concept testing",
    href: "https://maze.co/guides/concept-testing/",
  },
];

export const INSIGHTS = {
  communityOriented: {
    headline:
      "Non-profit leaders are community-oriented, not business-minded or data-driven.",
    details:
      "They excel at qualitative thinking and delivering impact, but struggle with the admin work that keeps their orgs up and running. In their eyes, that extra work gets in the way of doing good.",
  },
  grantFinding: {
    headline:
      "Finding relevant grant opportunities can be overwhelming and time-consuming.",
    details:
      "The world of grants has no central database and no standardization. Plus, many listings are lengthy and exhausting to read. Helping non-profit leaders locate relevant grants would save them a lot of valuable time and energy.",
  },
  riskAversion: {
    headline: "Non-profits avoid experimenting with new tools to manage risk.",
    details: (
      <>
        When both time and money are hard to come by and existing tools are
        &ldquo;good enough,&rdquo; searching for the perfect solution just
        isn&apos;t worth it. To overcome this obstacle, tools targeting
        non-profit leaders must be able to deliver significant value with
        minimal setup.
      </>
    ),
  },
} satisfies Record<string, Insight>;

export const GRANT_OPPORTUNITY_CAPTION = (
  <>
    An early, {NUM_GRANT_OPPORTUNITY_PAGES}-page(!) outline of a single grant
    opportunity published on <time dateTime="2026-05-04">2026-05-04</time> (
    <ExternalLink
      kind="inline"
      href="https://simpler.grants.gov/opportunity/bd1b6f4b-400a-451b-9af9-14b572457e6f"
    >
      source
    </ExternalLink>
    ).
  </>
);

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    heading: { id: "find-relevant-grants", label: "Find Relevant Grants" },
    features: [
      {
        headline: "Multi-Modal Ingestion",
        description: (
          <>
            Despite how unstructured the grant ecosystem often is, Vibrant
            Grants can <strong>source grant opportunities automatically</strong>{" "}
            thanks to a novel ingestion mechanism that leverages both a
            deterministic web scraper and an asynchronous, AI-powered data
            extraction workload.
          </>
        ),
        visuals: [
          {
            kind: "picture",
            picture: PICTURES.ingestionMechanism,
            width: "small",
          },
        ],
      },
      {
        headline: "Holistic Relevance Assessments",
        description: (
          <>
            Vibrant Grants <strong>ranks search results by relevance</strong>{" "}
            using a specially designed formula that accounts for 13 heuristic
            factors and features 21 fine-tunable hyperparameters.
          </>
        ),
        visuals: [
          {
            kind: "video",
            video: VIDEOS.search,
            noCaption: true,
            expandable: true,
          },
        ],
      },
    ],
  },
  {
    heading: {
      id: "weave-data-into-applications",
      label: "Weave Data into Applications",
    },
    features: [
      {
        headline: "Leverage Existing Sources",
        description: (
          <>
            Vibrant Grants <strong>intelligently surfaces relevant data</strong>{" "}
            from NSR&apos;s existing digital services and any additional sources
            that users supply to it.
          </>
        ),
        visuals: [
          {
            kind: "video",
            video: VIDEOS.sources,
            noCaption: true,
            expandable: true,
          },
        ],
      },
      {
        headline: "Generate Step-by-Step Guidance",
        description: (
          <>
            Vibrant Grants leverages AI to{" "}
            <strong>
              help qualitative thinkers like non-profit leaders understand
              quantitative data
            </strong>
            , contextualize it, and apply it to prove their potential as
            grantees.
          </>
        ),
        visuals: [
          {
            kind: "video",
            video: VIDEOS.analysis,
            noCaption: true,
            expandable: true,
          },
        ],
      },
      {
        headline: "Leave the Writing to the Experts",
        description: (
          <>
            Non-profit leaders are deeply committed to their communities, which
            makes them exceptional storytellers. Generating grant applications
            for them would mean{" "}
            <strong>
              trading their powerful prose for relatively forgettable writing
              and much higher operating costs
            </strong>
            , so we deliberately chose not to.
          </>
        ),
        visuals: [{ kind: "video", video: VIDEOS.noWriting, expandable: true }],
      },
    ],
  },
  {
    heading: {
      id: "prove-impact-in-reports",
      label: "Prove Impact in Reports",
    },
    features: [
      {
        headline: "Conversational Data Gathering",
        description: (
          <>
            As qualitative thinkers, non-profit leaders may not always recognize
            when or what quantitative data might be useful. Vibrant Grants helps
            by{" "}
            <strong>
              converting that analytical question into an AI-driven
              conversational interaction
            </strong>{" "}
            that better aligns with how non-profit leaders actually think.
          </>
        ),
        visuals: [
          {
            kind: "video",
            video: VIDEOS.conversation,
            noCaption: true,
            expandable: true,
          },
        ],
      },
    ],
  },
];

export const SECTION_HEADINGS = {
  client: { id: "client", label: "The Client" },
  opportunity: { id: "opportunity", label: "The Opportunity" },
  strategy: { id: "strategy", label: "Our Strategy" },
  insights: { id: "insights", label: "What We Learned" },
  solution: {
    id: "solution",
    label: "Our Solution",
    subheadings: FEATURE_GROUPS.map(({ heading }) => heading),
  },
  impact: { id: "impact", label: "Our Impact" },
} satisfies Record<string, SectionHeading>;

// Keyed like `SECTION_HEADINGS`, then by each paragraph's role
export const PROSE = {
  client: {
    intro: (
      <>
        Meet <strong>New Sun Rising (NSR), a non-profit incubator</strong>{" "}
        serving Greater Pittsburgh. Think of it as a{" "}
        <ExternalLink kind="inline" href="https://www.ycombinator.com">
          Y&nbsp;Combinator
        </ExternalLink>{" "}
        for public benefit initiatives.
      </>
    ),
    services: (
      <>
        NSR delivers on its mission of inspiring community-driven development in
        three key ways:
      </>
    ),
  },
  opportunity: {
    intro: (
      <>
        NSR and its clients were{" "}
        <strong>struggling to secure grant funding</strong>. Its digital service
        ecosystem had the potential to help with that, but it had grown into a
        fragmented and unwieldy set of tools that were each built to address a
        specific, emergent need. We were challenged to tackle this problem.
      </>
    ),
  },
  strategy: {
    intro: (
      <>
        <strong>
          This design challenge involved many different stakeholders
        </strong>
        . We took care to ensure that our work would benefit them all by
        routinely seeking input from each one throughout the project.
      </>
    ),
  },
  solution: {
    intro: (
      <>
        <strong>Vibrant Grants</strong> empowers non-profit leaders at every
        step of the grant lifecycle, from finding and applying for grants to
        reporting on their outcomes.
      </>
    ),
  },
  impact: {
    intro: (
      <>
        NSR and its clients <strong>overwhelmingly endorsed</strong> Vibrant
        Grants as useful, usable, and a powerful time saver.
      </>
    ),
    integration: (
      <>
        NSR staff also praised our design work as setting a new standard for
        their organization and have since made plans to{" "}
        <strong>
          fully integrate Vibrant Grants into their digital service ecosystem
        </strong>
        .
      </>
    ),
    conclusion: (
      <>
        Thanks to Vibrant Grants, NSR and its clients will soon be able to spend
        significantly less time on grant work and submit stronger, data-rich
        applications. Instead of being slowed and drained by a never-ending
        struggle for funding,{" "}
        <strong>
          non-profit leaders can focus on doing what they do best: actually
          supporting and improving their communities.
        </strong>
      </>
    ),
  },
};

export const ACCEPTANCE_TESTING_TESTIMONIALS: Quote[] = [
  {
    text: "[The interface is] not too much for my brain and not overwhelming.",
  },
  {
    text: "The plain[-]language [analysis] is great! This is where we see a lot of people struggle.",
  },
  {
    text: "This is all amazing! Who would've thought grants could be exciting[?]",
  },
  {
    text: "This is awesome! I can already see the increase in grant apps going out!",
  },
];

export const EXECUTIVE_DIRECTOR_TESTIMONIAL: Quote = {
  text: "The UI [of Vibrant Grants] can help us set more modern, more accessible, cleaner ways for the information to be presented on [NSR's Vibrancy Portal].",
  attribution: {
    name: CLIENT_EXECUTIVE_DIRECTOR.name,
    href: CLIENT_EXECUTIVE_DIRECTOR.href,
    title: `Executive Director, ${CLIENT.name}`,
    mark: (
      <Mark
        name={CLIENT_EXECUTIVE_DIRECTOR.name}
        graphic={CLIENT_EXECUTIVE_DIRECTOR.portrait}
        small
      />
    ),
  },
  featured: true,
};

// TODO: ask Scott about the exact amount he had secured back
// then and for a status update on the funding/integration
export const PARTIAL_FUNDING_CALLOUT: Callout = {
  kind: "mark",
  icon: Award,
  body: (
    <>
      NSR had already <strong>secured partial funding</strong> less than two
      weeks after our initial presentation of the near-final concept.
    </>
  ),
};

export const ARTIFACTS_HEADING: Heading = {
  id: "artifacts",
  label: "Behind the Scenes",
};

export const ARTIFACTS: Artifact[] = [
  {
    label: "Final Report",
    href: "https://drive.google.com/file/d/1UVxNzxAdl2T6pmu-kuVHQAmY5hBDONXi/view?usp=sharing",
    kind: ArtifactKind.Document,
  },
  {
    label: "Final Presentation (Slides)",
    href: "https://drive.google.com/file/d/17HemijgzuVmfemjm05bS7ZpfgORYylsc/view?usp=sharing",
    kind: ArtifactKind.Slides,
  },
  {
    label: "Final Presentation (Livestream)",
    href: "https://drive.google.com/file/d/1vZlGnbEX9vZ7NJV_YbQAhxvJE7f0dshX/view?usp=sharing",
    kind: ArtifactKind.Video,
  },
  {
    label: "Final Prototype",
    href: "https://capstone-project-eight-pied.vercel.app",
    kind: ArtifactKind.Prototype,
  },
  {
    label: "Source Code",
    href: "https://github.com/LudoLogical/capstone-project",
    kind: ArtifactKind.SourceCode,
  },
  {
    label: "Relevance Formula Docs",
    href: "https://github.com/LudoLogical/capstone-project/blob/main/docs/RELEVANCE.md",
    kind: ArtifactKind.Document,
  },
];
