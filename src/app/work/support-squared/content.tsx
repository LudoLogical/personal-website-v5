import { Compass } from "lucide-react";
import type { ReactNode } from "react";
import type {
  Callout,
  Picture,
  Quote,
  Visual,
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
import type { Insight } from "@/components/projects/InsightHero";
import type { default as Subsection } from "@/components/sections/Subsection";
import type {
  Heading,
  SectionHeading,
} from "@/components/sections/TableOfContents";
import ExternalLink from "@/components/text/ExternalLink";
import Mark from "@/components/ui/Mark";
import { SchedulingCalendar, WorksheetAggregationCover } from "./illustrations";

export const TITLE = "Support Squared";

export const SUBTITLE =
  "A plug-and-play approach to Q&A that keeps students out of the spotlight";

export const TIMELINE = { start: "2025-09", end: "2025-12" };

export const CLIENT: Client = {
  name: "City of Bridges High School",
  href: "https://www.cityofbridgeshighschool.org",
  logo: "/marks/logos/cobhs.png",
};

export const COURSE = "Learning Media Design, Carnegie Mellon University";

export const TEAM: TeamMember[] = [
  {
    name: 'Daniel "Ludo" DeAnda',
    href: "https://www.linkedin.com/in/danielchristiandeanda/",
    portrait: "/marks/people/daniel-ludo-deanda.png",
  },
  {
    name: "Samantha Joseph",
    href: "https://www.linkedin.com/in/samanthavjoseph/",
    portrait: "/marks/people/samantha-joseph.jpg",
  },
  {
    name: "Yufei Li",
    href: "https://www.linkedin.com/in/yufei-li-5b0064241/",
    portrait: "/marks/people/yufei-li.jpg",
  },
  {
    name: "Grace Malinger",
    href: "https://www.linkedin.com/in/gracemalinger/",
    portrait: "/marks/people/grace-malinger.jpg",
  },
];

export const TEASER: CaseStudyTeaser = {
  href: "/work/support-squared",
  title: TITLE,
  subtitle: SUBTITLE,
  client: CLIENT,
  role: "UX Researcher and Designer",
  timeline: TIMELINE,
  illustration: <WorksheetAggregationCover />,
  stageColor: "var(--color-base-300)",
};

export const GUIDING_QUESTION: Callout = {
  kind: "eyebrow",
  heading: "Guiding Question",
  icon: Compass,
  body: "How might we empower CoBHS math students to request and receive help from their teacher discreetly?",
};

export const CLASSROOM_PARTICIPATION_CAPTION =
  "A minority of students did the majority of the talking. The rest either kept their thoughts to themselves or whispered them only to trusted friends.";

export const FEATURED_RESEARCH_METHODS = {
  classroomObservation: {
    name: "Classroom Observation",
    purpose: (
      <>
        See how confusion and participation <strong>actually unfold</strong>{" "}
        during class
      </>
    ),
  },
  focusGroup: {
    name: "Focus Group",
    purpose: (
      <>
        Learn <strong>why some students hesitate</strong> to speak up during
        class
      </>
    ),
  },
  speedDating: {
    name: "Speed Dating",
    purpose: (
      <>
        Get students&apos; gut reactions to many{" "}
        <strong>provocative design ideas</strong> at once
      </>
    ),
  },
} satisfies Record<string, FeaturedActivity>;

export const PICTURES = {
  cobhsBuilding: {
    src: "/work/support-squared/photos/cobhs-building.jpg",
    alt: 'A red-brick building with a white-trimmed porch at the top of a long flight of concrete steps, beneath a clear blue sky. A white sign on the lawn reads "460 Gulliver\'s Travels."',
    width: 4000,
    height: 3008,
    caption: (
      <>
        CoBHS recently moved into a new building that used to house a{" "}
        <ExternalLink
          kind="inline"
          href="https://www.yellowpages.com/pittsburgh-pa/mip/gullivers-travels-inc-2631852"
        >
          travel&nbsp;agency.
        </ExternalLink>
        They haven&apos;t replaced the sign, but &ldquo;Gulliver&apos;s
        Travels&rdquo; is a fitting declaration in front of a school that treats
        the whole city as a classroom.
      </>
    ),
  },
  collaborationModel: {
    src: "/work/support-squared/collaboration-model.png",
    alt: "A diagram of how an outgoing student, a reserved student, and their teacher, Blain, interact. The outgoing student asks many questions, jokes around, and may cause distractions, while the reserved student is anxious in class, avoids speaking, and worries about affecting class pacing. Blain monitors both students' progress, tries to regain attention after distractions, encourages participation, and calls on students to balance it. The two students discuss and compare answers, and the outgoing one helps with the material and tries to joke around, but the reserved one feels self-conscious about how other students perceive them.",
    width: 1864,
    height: 1266,
    caption:
      "Our collaboration model depicted a lively learning environment that suited outgoing students perfectly, but left more reserved ones without a way to voice confusion that worked for them.",
  },
  focusGroup: {
    src: "/work/support-squared/photos/focus-group.png",
    alt: "Our team and four high school students seated around a wooden table in a classroom with a chalkboard, talking while two team members take notes.",
    width: 2316,
    height: 1737,
    caption:
      "We spoke with four CoBHS students about what makes voicing confusion easier or harder for them.",
  },
  speedDating: {
    src: "/work/support-squared/photos/speed-dating.png",
    alt: "Our team and three high school students gathered around a table scattered with printed storyboards, with two team members taking notes on laptops.",
    width: 2316,
    height: 1737,
    caption:
      "We presented storyboards depicting hypothetical solutions to CoBHS students at the school itself.",
  },
  annotation: {
    src: "/work/support-squared/prototype/annotation.png",
    alt: 'A worksheet answer key in Google Drive in which a student has highlighted the equation "3p + 2s = 12.09" and commented beside it, "Where did this come from? I am confused.... :((((".',
    width: 835,
    height: 550,
  },
  aggregation: {
    src: "/work/support-squared/prototype/aggregation.png",
    alt: 'A page of a worksheet answer key overlaid with several students\' highlights. Overlapping highlights, such as the ones on "a = 34 - c or c = 34 - a" and "Replace c with 34 - a," appear darker than the rest.',
    width: 624,
    height: 760,
  },
  demoDay: {
    src: "/work/support-squared/photos/demo-day.jpg",
    alt: "A member of our team, standing in front of a poster of Support Squared's learning experience map, explains the project to a visitor holding a printed quick start guide.",
    width: 4284,
    height: 5712,
    caption:
      "At Demo Day, attendees from CoBHS and CMU agreed that Support Squared was a great fit for the school and its students.",
  },
} satisfies Record<string, Picture>;

export const STORYBOARDS: Picture[] = [
  {
    src: "/work/support-squared/storyboards/online-exit-ticket.png",
    alt: "A three-panel storyboard titled \"Online Exit Ticket.\" A student can't describe exactly what they don't understand, students highlight their questions on electronic handouts at the end of class, and Blain targets the flagged sections in the next class.",
    width: 5668,
    height: 4419,
    caption: "Online Exit Ticket: The earliest version of Support Squared",
  },
  {
    src: "/work/support-squared/storyboards/ninja-toss.png",
    alt: 'A three-panel storyboard titled "Ninja Toss." Students have questions but don\'t want to be regarded as "stupid," so they write them down, crumple them up, and discreetly toss them to Blain, who addresses them without anyone knowing who asked.',
    width: 5582,
    height: 4391,
    caption: "Ninja Toss: A particularly provocative idea that broke anonymity",
  },
  {
    src: "/work/support-squared/storyboards/pair-and-share.png",
    alt: 'A three-panel storyboard titled "Pair & Share." An introverted student is lost but too nervous to raise her hand, a "pair and share" prompt has her connect with a classmate, and with that classmate\'s help, she keeps up with the lesson.',
    width: 5793,
    height: 4670,
    caption:
      "Pair & Share: Students help each other out through on-task sidebar conversations",
  },
  {
    src: "/work/support-squared/storyboards/ask-without-judgement.png",
    alt: 'A four-panel storyboard titled "Ask Without Judgement." A student doesn\'t want to ask a "dumb" question in class and goes home still confused. That night, they submit an anonymous question form, and the next day, Blain tells the class that several people had the same question and walks through it.',
    width: 908,
    height: 728,
    caption:
      "Ask Without Judgement: Students submit anonymous questions online and from home",
  },
  {
    src: "/work/support-squared/storyboards/ventriloquism.jpg",
    alt: 'A three-panel storyboard titled "Ventriloquism." A student is afraid to ask peers for help, so every student hands in a sticky note (even if it just says "no questions here") so that no one feels called out, and Blain has the class discuss the questions in small groups.',
    width: 4000,
    height: 3008,
    caption:
      "Ventriloquism: Students write questions on sticky notes, then Blain reads them aloud",
  },
  {
    src: "/work/support-squared/storyboards/i-get-it-now.jpg",
    alt: 'A three-panel storyboard titled "1 G3T 1T N0W." A student who was made fun of for a wrong answer stops participating, so students submit answers anonymously on their phones, only the distribution of answers is shown, and Blain explains why each wrong answer is wrong without singling anyone out.',
    width: 4000,
    height: 3008,
    caption:
      "1 G3T 1T N0W: An online portal aggregates answers to in-class questions",
  },
  {
    src: "/work/support-squared/storyboards/light-show.jpg",
    alt: 'A three-panel storyboard titled "Light Show." Students get stuck but Blain doesn\'t notice, so students wear light-up arm bands that change color to show whether they understand, and Blain sees that several students are lost and backtracks.',
    width: 4000,
    height: 3008,
    caption:
      "Light Show: Students wear light-up arm bands that signal their level of understanding",
  },
  {
    src: "/work/support-squared/storyboards/heads-down-hands-up.jpg",
    alt: "A three-panel storyboard. Students are confused but don't want to say so out loud, so Blain has everyone close their eyes and raise their hands above, at, or below their heads to show how well they understand, and he quickly sees that the class is struggling and reviews the topic.",
    width: 1999,
    height: 1500,
    caption:
      "Heads Down, Hands Up: Students close their eyes and raise their hands to signal their level of understanding",
  },
  {
    src: "/work/support-squared/storyboards/lunch-and-learn-organizer.jpg",
    alt: "A storyboard in three panels. So many confused students come to Blain's lunchtime Q&A that some never get to ask their questions, so students submit them through a form that uses AI to tell Blain which topics to focus on, and Blain addresses the troubles that most students have.",
    width: 1999,
    height: 1500,
    caption:
      "Lunch & Learn Organizer: Students submit questions online, then Blain handles the common ones at his lunchtime Q&A",
  },
];

export const ADDITIONAL_RESEARCH_METHODS_HEADING =
  "Additional Research Activities";

export const ADDITIONAL_RESEARCH_METHODS: AdditionalActivity[] = [
  {
    name: "Stakeholder interviews",
    href: "https://www.nngroup.com/articles/stakeholder-interviews/",
  },
  {
    name: "Affinity diagramming",
    href: "https://www.nngroup.com/articles/affinity-diagram/",
  },
  {
    name: "Experience mapping",
    href: "https://www.nngroup.com/articles/ux-mapping-cheat-sheet/#toc-experience-mapping-4",
  },
  {
    name: "Prototype testing",
    href: "https://www.nngroup.com/articles/ux-prototype-hi-lo-fidelity/",
  },
];

export const INSIGHTS = {
  audience: {
    headline: "The barrier wasn't ability or motivation. It was the audience.",
    details: (
      <>
        The students who weren&apos;t speaking up in class were just as capable
        and motivated to learn as their more outgoing peers.{" "}
        <strong>
          They only stayed quiet because they didn&apos;t want those peers to
          perceive them as lost or behind.
        </strong>{" "}
        What&apos;s more, because students trusted Blain not to judge them, they
        only needed anonymity from each other.
      </>
    ),
  },
  ironTriangle: {
    headline: "Designing for anonymity created an iron triangle.",
    details: (
      <>
        Any good system for resolving confusion should do so quickly and
        specifically. However, hiding who&apos;s asking often means limiting
        what the asker can say or creating a delay between request and response.{" "}
        <strong>We turned these trade-offs into a rubric</strong> by assessing
        how well our ideas handled each one.
      </>
    ),
  },
} satisfies Record<string, Insight>;

/**
 * A step in the workflow of Support Squared, presented
 * in its own {@link Subsection} of "Our Solution".
 */
type SolutionStep = {
  /**
   * The {@link Heading} that labels this {@link SolutionStep}.
   */
  heading: Heading;

  /**
   * An explanation of what happens during this
   * {@link SolutionStep} and why it matters.
   */
  description: ReactNode;

  /**
   * The {@link Visual} to be displayed beneath the `description`.
   */
  visual: Visual;
};

export const SOLUTION_STEPS: SolutionStep[] = [
  {
    heading: {
      id: "annotate-the-answer-key",
      label: "Annotate the Answer Key",
    },
    description: (
      <>
        Support Squared captures students&apos; confusion as highlights and
        comments on PDFs of the worksheets they complete in class. Google Drive,
        which students already use for class, lets them{" "}
        <strong>
          annotate whenever and wherever they feel comfortable on their own
          private copy
        </strong>
        , so their classmates can&apos;t see what they flagged.
      </>
    ),
    visual: { kind: "picture", picture: PICTURES.annotation, expandable: true },
  },
  {
    heading: {
      id: "aggregate-the-annotations",
      label: "Aggregate the Annotations",
    },
    description: (
      <>
        Support Squared overlays every student&apos;s highlights on a separate
        copy of the worksheet so that{" "}
        <strong>common sources of confusion stand out at a glance</strong>. A
        supplemental analysis groups students&apos; comments by topic and uses
        AI to distill common themes, so teachers can easily identify the
        &ldquo;why&rdquo; behind the &ldquo;where.&rdquo;
      </>
    ),
    visual: {
      kind: "picture",
      picture: PICTURES.aggregation,
      width: "medium",
      expandable: true,
    },
  },
  {
    heading: { id: "answer-in-aggregate", label: "Answer in Aggregate" },
    description: (
      <>
        Instead of addressing the same source of confusion in multiple
        one-on-one meetings, Blain can{" "}
        <strong>
          invite every student with that question to the same support session
        </strong>
        , stretching his limited lunch and Friday time further. What&apos;s
        more, because everyone in attendance is stuck on the same question, the
        fear of judgement ends up getting replaced with the relief of not being
        alone.
      </>
    ),
    visual: { children: <SchedulingCalendar /> },
  },
];

export const SECTION_HEADINGS = {
  client: { id: "client", label: "The Client" },
  opportunity: { id: "opportunity", label: "The Opportunity" },
  approach: { id: "approach", label: "Our Approach" },
  insights: { id: "insights", label: "What We Learned" },
  solution: {
    id: "solution",
    label: "Our Solution",
    subheadings: SOLUTION_STEPS.map(({ heading }) => heading),
  },
  reception: { id: "reception", label: "Reception" },
  futureWork: { id: "future-work", label: "Future Work" },
} satisfies Record<string, SectionHeading>;

// Keyed like `SECTION_HEADINGS`, then by each paragraph's role
export const PROSE = {
  client: {
    intro: (
      <>
        <strong>City of Bridges High School (CoBHS)</strong> brings a
        community-focused and project-based approach to secondary education in
        Pittsburgh, PA. Its intentionally small student body makes for close
        teacher-student relationships and a{" "}
        <strong>highly interactive classroom culture</strong>.
      </>
    ),
  },
  opportunity: {
    intro: (
      <>
        Blain, the math teacher at CoBHS, knew that some of his students{" "}
        <strong>
          were hesitant to voice confusion in front of their classmates
        </strong>
        , which made it hard for him to figure out whether they understood the
        material. He challenged us to give those students a better way to
        communicate their learning needs.
      </>
    ),
  },
  approach: {
    intro: (
      <>
        <strong>
          Any idea for asking discreetly has to actually feel discreet to
          whoever&apos;s asking
        </strong>
        , so we checked every concept against students&apos; own sense of what
        would and wouldn&apos;t work in their class.
      </>
    ),
  },
  solution: {
    intro: (
      <>
        <strong>Support Squared</strong> is a minimally disruptive workflow that
        lets students flag sources of confusion and helps their teacher turn
        that feedback into targeted support.
      </>
    ),
  },
  reception: {
    intro: (
      <>
        Students appreciated being able to{" "}
        <strong>pinpoint exactly what confused them</strong> and said the
        workflow would help them remember what to ask later. Blain found the
        aggregated highlights <strong>extremely valuable</strong> for
        identifying patterns of confusion quickly.
      </>
    ),
    praise: (
      <>
        Our design process and the clarity of our communication were also widely
        praised.
      </>
    ),
  },
  futureWork: {
    devices: (
      <>
        Support Squared empowers students to instantly document confusion as
        long as they have access to a device, but a few of them don&apos;t have
        one of their own. Those students would need to hunt down one of the
        school&apos;s few shared Chromebooks every time they get stuck, during
        which time they&apos;d likely lose their train of thought.
      </>
    ),
    sheetProtectors: (
      <>
        <strong>
          With more time, we&apos;d embed Support Squared directly into the one
          thing that every student is guaranteed to have: the physical worksheet
          itself.
        </strong>{" "}
        We imagine students slipping their worksheets into sheet protectors when
        they get stuck, annotating confusing sections with whiteboard markers,
        and then slipping just the sheet protectors into private folders that
        Blain can peek into periodically. Without the worksheet inside, the
        contents of the sheet protectors wouldn&apos;t make much sense,
        effectively preserving anonymity. Blain would have to look out for
        class-wide patterns on his own, but the educators we spoke to as we
        wrapped up this project strongly supported the idea anyway.
      </>
    ),
    conclusion: (
      <>
        Quiet students have questions, too.{" "}
        <strong>
          We designed Support Squared to help make sure those questions get
          heard.
        </strong>
      </>
    ),
  },
};

const INSTRUCTOR = {
  name: "Marti Louw",
  href: "https://hcii.cmu.edu/people/marti-louw",
  title:
    "Director, Learning Media Design Center, Human-Computer Interaction Institute, Carnegie Mellon University",
  portrait: "/marks/people/marti-louw.webp",
};

export const FEATURED_INSTRUCTOR_TESTIMONIAL: Quote = {
  text: "Wow, your team really worked through a wonderful design process here. The thinking behind the choices is solid and well communicated.",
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
    text: "[Your] team has a deep understanding of the design challenge and the underlying dynamics at play.",
  },
  {
    text: "Fantastic work... [your team] executed a strong prototyping process and produced a well-organized write-up, all under a very tight timeline.",
  },
];

export const ARTIFACTS_HEADING: Heading = {
  id: "artifacts",
  label: "Behind the Scenes",
};

export const ARTIFACTS: Artifact[] = [
  {
    label: "Final Report",
    href: "/work/support-squared/artifacts/final-report.pdf",
    kind: ArtifactKind.Document,
  },
  {
    label: "Learning Experience Map",
    href: "/work/support-squared/artifacts/learning-experience-map.png",
    kind: ArtifactKind.Image,
  },
  {
    label: "Quick Start Guide",
    href: "/work/support-squared/artifacts/quick-start-guide.pdf",
    kind: ArtifactKind.Document,
  },
];
