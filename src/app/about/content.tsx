import { Boxes, Route, Signpost, Sparkles } from "lucide-react";
import type { ComponentType } from "react";
import { ACCOUNTS } from "@/app/content";
import type { CardItem, Picture, Quote } from "@/components/media/Figure";
import type { SectionHeading } from "@/components/sections/TableOfContents";
import type { Organization } from "@/components/text/OrgName";
import Mark from "@/components/ui/Mark";

export const PICTURES = {
  portrait: {
    src: "/about/portrait.jpg",
    alt: 'Daniel "Ludo" DeAnda smiling in a white shirt, plaid tie, and black suit with a Triforce pin fixed to the lappel.',
    width: 3456,
    height: 4608,
  },
  dungeonsAndDragons: {
    src: "/about/life/dungeons-and-dragons.jpg",
    alt: "Ludo smiling beside a table set up for a tabletop roleplaying game, with open rulebooks, a game master's screen, and a bag of dice.",
    width: 3456,
    height: 3456,
    caption: "Preparing to run a new D&D campaign in my old apartment",
  },
  novis: {
    src: "/about/life/novis.png",
    alt: 'Nine people, most wearing matching blue "Novis" T-shirts and face masks, posing for a group selfie in an arena.',
    width: 1737,
    height: 1737,
    caption:
      "Novis, the a cappella group I was in at UTD, gathering to perform at convocation.",
  },
} satisfies Record<string, Picture>;

export const EDUTAINMENT_SCREENSHOTS: Picture[] = [
  {
    src: "/about/video-games/putt-putt-saves-the-zoo.jpg",
    alt: 'A gameplay screenshot from "Putt Putt Saves the Zoo." Putt-Putt is looking down from a dirt path on a small cliff at a watering hole from which animals are drinking.',
    width: 640,
    height: 480,
    caption: (
      <>
        <em>Putt-Putt Saves the Zoo</em> (1995)
      </>
    ),
  },
  {
    src: "/about/video-games/bookworm-adventures-deluxe.png",
    alt: 'A gameplay screenshot from "Bookworm Adventures Deluxe." Lex, the protagonist, faces a ghostly Shade in an underworld lair. The player has spelled the word "GAME" from a grid of letter tiles.',
    width: 1450,
    height: 1079,
    caption: (
      <>
        <em>Bookworm Adventures Deluxe</em> (2006)
      </>
    ),
  },
  {
    src: "/about/video-games/freddi-fish-and-the-case-of-the-missing-kelp-seeds.png",
    alt: 'A gameplay screenshot from "Freddi Fish and the Case of the Missing Kelp Seeds." Freddi fish is holding a glowing, golden seashell and swimming through a dark underwater cave beside his best friend Luther.',
    width: 640,
    height: 480,
    caption: (
      <>
        <em>Freddi Fish and the Case of the Missing Kelp Seeds</em> (1994)
      </>
    ),
  },

  {
    src: "/about/video-games/treasure-galaxy.jpg",
    alt: 'A gameplay screenshot from "Treasure Galaxy!" The player character, a cartoon astronaut, is piloting a space buggy near a satellite and a floating island labeled "Measure Mill" while capturing an anthropomorphic asteroid in a laser cage.',
    width: 640,
    height: 442,
    caption: (
      <>
        <em>Treasure Galaxy!</em> (1994)
      </>
    ),
  },
  {
    src: "/about/video-games/reader-rabbit-first-grade-capers-on-cloud-nine.jpg",
    alt: 'A gameplay screenshot from "Reader Rabbit 1st Grade: Capers on Cloud Nine!" Reader Rabbit and Sam the Lion are standing beside a pachinko-like word game, in which a ball drops through pegs toward slots labeled with answeres to a question. The current labels are "four," "six," and "five," one of which will complete the sentence "An ant has ___ legs."',
    width: 559,
    height: 419,
    caption: (
      <>
        <em>Reader Rabbit 1st Grade: Capers on Cloud Nine!</em> (2001)
      </>
    ),
  },
];

export const SECTION_HEADINGS = {
  origin: { id: "origin-story", label: "My origin story" },
  approach: { id: "approach", label: "How I approach design" },
  life: { id: "life", label: "Outside of work" },
  testimonials: { id: "testimonials", label: "Testimonials" },
  chat: { id: "lets-chat", label: "Let's chat!" },
} satisfies Record<string, SectionHeading>;

// Keyed like `SECTION_HEADINGS`, then by each paragraph's role
export const PROSE = {
  header: {
    bio: (
      <>
        I&apos;m a UX engineer (that&apos;s software engineering + user
        experience design) and tech educator currently based in Dallas-Fort
        Worth. I have a natural knack for designing with entire systems in mind
        and for helping cross-functional teams align on the &ldquo;why&rdquo;
        behind every decision.
      </>
    ),
    status: (
      <>
        Right now, I&apos;m the Director of Student Experience at CodeDay, the
        same nonprofit whose hackathons got me hooked in high school.{" "}
        <strong>
          I&apos;m currently looking for my next place in the software space
        </strong>
        , so if you&apos;re hiring,{" "}
        <a
          href={`#${SECTION_HEADINGS.chat.id}`}
          className="link decoration-current/40 underline-offset-2 transition-colors hover:decoration-current motion-reduce:transition-none"
        >
          I&apos;d love to chat
        </a>
        !
      </>
    ),
  },
  origin: {
    play: (
      <>
        If you&apos;re like most people, you&apos;re probably curious about my
        nickname. &ldquo;Ludo&rdquo; is Latin for &ldquo;I play,&rdquo; and
        I&apos;ve loved games of all kinds for my entire life. In fact, some of
        my earliest memories are of playing edutainment games like{" "}
        <em>Putt-Putt</em> and <em>Freddi Fish</em> on my parents&apos; ancient
        Windows 98 computer and being delighted by how they responded to my
        touch.{" "}
        <strong>
          Inspired by play, I not only learned how to use computers, but also
          how powerful they are
        </strong>
        .
      </>
    ),
    teaching: (
      <>
        For many others in my life, though, computers were more like a minefield
        than a playground.{" "}
        <strong>
          By the time I was 14, I&apos;d taught enough apprehensive people how
          to use their computers to understand why so many of them preferred pen
          and paper
        </strong>
        . Technology was intimidating, and nobody wanted to break the expensive,
        confusing box by making one wrong click. That&apos;s a big part of why I
        taught myself to code. I wanted to help turn more of those minefields
        into playgrounds.
      </>
    ),
  },
  approach: {
    definitions: (
      <>
        Being both an engineer and an educator has taught me that definitions
        should always come first, so here are mine:{" "}
        <strong>interaction is information in motion</strong>, and interaction
        design is deciding how that information moves. If interaction is a game
        of Uno, then interaction design is deciding which of the many
        conflicting house rules that inevitably come up beforehand will actually
        be in play.
      </>
    ),
    mission: (
      <>
        For the past twelve years,{" "}
        <strong>my personal mission has been to enable interaction</strong>,
        whether it&apos;s between people and software, between one program and
        another, or between people and ideas. Here&apos;s how:
      </>
    ),
  },
  life: {
    intro: (
      <>
        When I&apos;m not working or playing games, you&apos;ll probably find me{" "}
        <strong>making music</strong> (I love to sing, arrange video game music
        for a cappella chorus, and even compose my own pieces on occasion),{" "}
        <strong>binging educational YouTube videos</strong> (the plethora of
        random facts I know have to come from somewhere!), or{" "}
        <strong>fiddling with productivity software</strong> (yes, really -
        I&apos;ve spent what I can only describe as an unreasonable amount of
        time customizing keyboard shortcuts).
      </>
    ),
  },
  testimonials: {
    intro: (
      <>
        I&apos;ve been honored to have some very nice things said about me and
        my work recently. Here are a few of them.
      </>
    ),
  },
};

export const FEATURED_PRINCIPLE: CardItem = {
  icon: Route,
  title: "Always show your work",
  body: "Good design decisions are most effective when everyone understands the reasoning behind them. That way, engineers get the granular detail they need for implementation, decision makers get a clear picture of the business value, product owners get confirmation that the right user needs are being addressed, and users get products that are as approachable as possible.",
};

export const PRINCIPLES: CardItem[] = [
  {
    icon: Boxes,
    title: "Build systems, not screens",
    body: "Screens comprise features, features comprise products, and products change over time. Appearance is important, but so are permissions, accessibility, edge cases, downstream effects, and more.",
  },
  {
    icon: Signpost,
    title: 'Create "pits of success"',
    body: "The best interfaces make mistakes so hard to make that even first-time users can't help but get it right.",
  },
  {
    icon: Sparkles,
    title: "Use AI strategically",
    body: "AI features are worth adding when they create real value, but not when it comes at the cost of users' autonomy, judgement, or expertise.",
  },
];

const CODEDAY: Organization = {
  name: "CodeDay",
  href: "https://www.codeday.org",
  logo: "/marks/logos/codeday.png",
};

export const FEATURED_TESTIMONIAL: Quote = {
  text: "Ludo is a deeply reliable and highly competent teammate who brings strong technical expertise, clarity, and thoughtful explanations that help [others] understand complex systems. He is consistently engaged, punctual, and eager to support others, often taking on substantial work quietly and efficiently. His ability to mentor and simplify nuanced topics is invaluable to team progress.",
  attribution: {
    name: "Hirokazu Shirado",
    title: "MHCI capstone faculty advisor",
    mark: (
      <Mark
        name="Hirokazu Shirado"
        graphic="/marks/people/hirokazu-shirado.webp"
        small
      />
    ),
  },
  featured: true,
};

export const TESTIMONIALS: Quote[] = [
  {
    text: "As I look back on [the MHCI program and] capstone, I have learned so much from you[;] highest ROI on time spent. Thank you. You're a great teacher.",
    attribution: {
      name: "Priyal Shrivastava",
      title: "MHCI capstone teammate",
      mark: (
        <Mark
          name="Priyal Shrivastava"
          graphic="/marks/people/priyal-shrivastava.png"
          small
        />
      ),
    },
  },
  {
    text: "Ludo brought an authentic, conversational [communication] style that was especially engaging.",
    attribution: {
      name: "Raelin Musuraca",
      title: "Director, MHCI Program",
      mark: (
        <Mark
          name="Raelin Musuraca"
          graphic="/marks/people/raelin-musuraca.webp"
          small
        />
      ),
    },
  },
  {
    text: "Ludo is an amazing instructor and has a way of explaining concepts that make sense to any beginner.",
    attribution: {
      name: "Michael Kowata",
      title: "CodeDay Labs alum",
      mark: (
        <Mark
          name="Michael Kowata"
          graphic="/marks/people/michael-kowata.jpg"
          small
        />
      ),
    },
  },
  {
    text: "When someone takes the time to explain or teach something to me without assuming that I wouldn't understand anyway, [like Ludo did,] that means a lot to me.",
    attribution: {
      name: "Anonymous",
      title: "CodeDay Labs alum",
      mark: <Mark name={CODEDAY.name} graphic={CODEDAY.logo} small />,
    },
  },
];

/**
 * A way to get in touch, presented on a
 * card in the "Let's chat!" section.
 */
type ContactMethod = {
  /**
   * The name of this {@link ContactMethod} (e.g., "Email").
   */
  label: string;

  /**
   * The address or username at which to reach out
   * via this {@link ContactMethod}, displayed as its link.
   */
  handle: string;

  /**
   * The target URL of this {@link ContactMethod}'s link,
   * which opens in a new tab unless it's a `mailto:` URL.
   */
  href: string;

  /**
   * The icon that represents this {@link ContactMethod}.
   */
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

export const CONTACT_METHODS: ContactMethod[] = [
  ACCOUNTS.email,
  ACCOUNTS.linkedIn,
  ACCOUNTS.discord,
];
