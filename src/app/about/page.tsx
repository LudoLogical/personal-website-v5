import type { Metadata } from "next";
import Image from "next/image";
import WaveText from "@/components/flourishes/WaveText";
import Figure from "@/components/media/Figure";
import Section from "@/components/sections/Section";
import ExternalLink from "@/components/text/ExternalLink";
import Eyebrow from "@/components/text/Eyebrow";
import Paragraph from "@/components/text/Paragraph";
import Card from "@/components/ui/Card";
import {
  CONTACT_METHODS,
  EDUTAINMENT_SCREENSHOTS,
  FEATURED_PRINCIPLE,
  FEATURED_TESTIMONIAL,
  PICTURES,
  PRINCIPLES,
  PROSE,
  SECTION_HEADINGS,
  TESTIMONIALS,
} from "./content";

export const metadata: Metadata = {
  title: "About",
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
          <Paragraph>{PROSE.header.bio}</Paragraph>
          <Paragraph>{PROSE.header.status}</Paragraph>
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
        <Paragraph>{PROSE.origin.play}</Paragraph>
        <Figure
          kind="carousel"
          pictures={EDUTAINMENT_SCREENSHOTS}
          aspectRatio={4 / 3}
          itemName="screenshot"
        />
        <Paragraph>{PROSE.origin.teaching}</Paragraph>
      </div>
    </Section>

    <Section heading={SECTION_HEADINGS.approach}>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <Paragraph>{PROSE.approach.definitions}</Paragraph>
          <Paragraph>{PROSE.approach.mission}</Paragraph>
        </div>
        <div className="flex flex-col gap-4">
          <Figure kind="cards" cards={[FEATURED_PRINCIPLE]} columns={1} />
          <Figure kind="cards" cards={PRINCIPLES} columns={3} />
        </div>
      </div>
    </Section>

    <Section heading={SECTION_HEADINGS.life}>
      <div className="flex flex-col gap-8">
        <Paragraph>{PROSE.life.intro}</Paragraph>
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
        <Paragraph>{PROSE.testimonials.intro}</Paragraph>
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
                  <ExternalLink
                    kind="underline"
                    href={href}
                    className="after:absolute after:inset-0"
                  >
                    {handle}
                  </ExternalLink>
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
