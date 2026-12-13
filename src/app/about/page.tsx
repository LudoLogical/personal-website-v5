import type { Metadata } from "next";
import Image from "next/image";
import Card from "@/components/Card";
import ExternalLink from "@/components/ExternalLink";
import Eyebrow from "@/components/Eyebrow";
import Figure from "@/components/Figure";
import Paragraph from "@/components/Paragraph";
import Section from "@/components/Section";
import WaveText from "@/components/WaveText";
import {
  CONTACT_METHODS,
  EDUTAINMENT_SCREENSHOTS,
  FEATURED_PRINCIPLE,
  FEATURED_TESTIMONIAL,
  PICTURES,
  PRINCIPLES,
  SECTION_HEADINGS,
  TESTIMONIALS,
} from "./content";

export const metadata: Metadata = {
  title: 'About | Daniel "Ludo" DeAnda',
  // description: '', TODO
};

const About = () => (
  // Clears the navigation bar, which floats above the top of the page
  <main className="mx-auto w-full max-w-3xl flex-1 px-6 pt-36 pb-12">
    {/* Reversed so that the portrait sits above the text until `sm` */}
    <header className="flex flex-col-reverse items-start gap-8 pt-4 pb-12 sm:flex-row sm:items-center sm:gap-10">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <p className="text-sm xs:text-base sm:text-lg">
            <WaveText
              text="Hello, my name is"
              className="sm:[--wave-height:0.15em]"
            />
          </p>
          <h1 className="text-3xl leading-tight font-bold xs:text-4xl">
            Daniel <span className="text-primary">&ldquo;Ludo&rdquo;</span>{" "}
            DeAnda
          </h1>
        </div>
        <div className="flex flex-col gap-4">
          <Paragraph>
            I&apos;m a UX engineer (that&apos;s software engineering + user
            experience design) and tech educator currently based in Dallas-Fort
            Worth. I have a natural knack for designing with entire systems in
            mind and for helping cross-functional teams align on the
            &ldquo;why&rdquo; behind every decision.
          </Paragraph>
          <Paragraph>
            Right now, I&apos;m the Director of Student Experience at CodeDay,
            the same nonprofit whose hackathons got me hooked in high school.{" "}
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
          </Paragraph>
        </div>
      </div>
      {/* Clips the zoomed-in portrait below to a circle until `sm` */}
      <div className="w-16 shrink-0 overflow-hidden rounded-full xs:w-24 sm:w-56 sm:rounded-box">
        <Image
          src={PICTURES.portrait.src}
          alt={PICTURES.portrait.alt}
          width={PICTURES.portrait.width}
          height={PICTURES.portrait.height}
          // Doubled until `sm` to account for `scale-200`
          sizes="(min-width: 640px) 224px, (min-width: 512px) 192px, 128px"
          preload
          // `scale-200` then zooms into so only its middle 50% is visible
          className="aspect-square w-full scale-130 object-cover object-[50%_-10%] sm:aspect-auto sm:scale-100"
        />
      </div>
    </header>

    <Section heading={SECTION_HEADINGS.origin}>
      <div className="flex flex-col gap-8">
        <Paragraph>
          If you&apos;re like most people, you&apos;re probably curious about my
          nickname. &ldquo;Ludo&rdquo; is Latin for &ldquo;I play,&rdquo; and
          I&apos;ve loved games of all kinds for my entire life. In fact, some
          of my earliest memories are of playing edutainment games like{" "}
          <em>Putt-Putt</em> and <em>Freddi Fish</em> on my parents&apos;
          ancient Windows 98 computer and being delighted by how they responded
          to my touch. Inspired by play, I not only learned how to use
          computers, but also how powerful they are.
        </Paragraph>
        <Figure
          kind="carousel"
          pictures={EDUTAINMENT_SCREENSHOTS}
          aspectRatio={4 / 3}
          itemName="screenshot"
        />
        <Paragraph>
          For many others in my life, though, computers were more like a
          minefield than a playground. By the time I was 14, I&apos;d taught
          enough apprehensive people how to use their computers to understand
          why so many of them preferred pen and paper. Technology was
          intimidating, and nobody wanted to break the expensive, confusing box
          by making one wrong click. That&apos;s a big part of why I taught
          myself to code. I wanted to help turn more of those minefields into
          playgrounds.
        </Paragraph>
      </div>
    </Section>

    <Section heading={SECTION_HEADINGS.approach}>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <Paragraph>
            Being both an engineer and an educator has taught me that
            definitions should always come first, so here are mine:{" "}
            <strong>interaction</strong> is <em>information in motion</em>, and{" "}
            <strong>interaction design</strong> is{" "}
            <em>deciding how that information moves</em>. If interaction is a
            game of Uno, then interaction design is deciding which of the many
            conflicting house rules that inevitably come up beforehand will
            actually be in play.
          </Paragraph>
          <Paragraph>
            For about twelve years now, my personal mission has been to{" "}
            <strong>enable interaction</strong>, whether it&apos;s between
            people and software, between one program and another, or between
            people and ideas. Here&apos;s how:
          </Paragraph>
        </div>
        <div className="flex flex-col gap-4">
          <Figure kind="cards" cards={[FEATURED_PRINCIPLE]} columns={1} />
          <Figure kind="cards" cards={PRINCIPLES} columns={3} />
        </div>
      </div>
    </Section>

    <Section heading={SECTION_HEADINGS.life}>
      <div className="flex flex-col gap-8">
        <Paragraph>
          When I&apos;m not working or playing games, you&apos;ll probably find
          me making music (I love to sing, arrange video game music for a
          cappella chorus, and even compose my own pieces on occasion), binging
          educational YouTube videos (the plethora of random facts I know have
          to come from somewhere!), or fiddling with productivity software (yes,
          really - I&apos;ve spent what I can only describe as an unreasonable
          amount of time customizing keyboard shortcuts).
        </Paragraph>
        <Figure
          kind="group"
          captionStyle="caption"
          visuals={[
            { kind: "picture", picture: PICTURES.dungeonsAndDragons },
            { kind: "picture", picture: PICTURES.novis },
          ]}
        />
      </div>
    </Section>

    <Section heading={SECTION_HEADINGS.testimonials}>
      <div className="flex flex-col gap-6">
        <Paragraph>
          I&apos;ve been honored to have some very nice things said about me and
          my work recently. Here are a few of them.
        </Paragraph>
        <Figure kind="testimonials" quotes={[FEATURED_TESTIMONIAL]} />
        <Figure kind="testimonials" quotes={TESTIMONIALS} />
      </div>
    </Section>

    <Section heading={SECTION_HEADINGS.chat}>
      <ul className="grid gap-4 md:grid-cols-3">
        {CONTACT_METHODS.map(({ label, handle, href, icon: Icon }) => (
          <li key={href}>
            {/* Laid out horizontally until `md`, when the cards share a row */}
            <Card className="relative h-full flex-row items-center gap-4 transition-colors has-[a:hover]:border-primary/40 motion-reduce:transition-none md:flex-col md:items-start md:gap-3">
              <Icon aria-hidden className="size-6 shrink-0 text-primary" />
              <div className="flex min-w-0 flex-col gap-2">
                <Eyebrow as="h3">{label}</Eyebrow>
                {/* `text-sm` from `md` up so that the longest
                    handles fit in a third of the column */}
                <div className="font-semibold md:text-sm">
                  {/* `after:` classes stretch each link over its whole card */}
                  {href.startsWith("mailto:") ? (
                    <a
                      href={href}
                      className="link link-hover after:absolute after:inset-0"
                    >
                      {handle}
                    </a>
                  ) : (
                    <ExternalLink
                      kind="underline"
                      href={href}
                      className="after:absolute after:inset-0"
                    >
                      {handle}
                    </ExternalLink>
                  )}
                </div>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  </main>
);

export default About;
