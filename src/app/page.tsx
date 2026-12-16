import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CharCodeText from "@/components/flourishes/CharCodeText";
import ConnectingDotsText from "@/components/flourishes/ConnectingDotsText";
import DiagramAnimation from "@/components/flourishes/DiagramAnimation";
import HoverOrTapAffordance, {
  AffordanceVisitsProvider,
} from "@/components/flourishes/HoverOrTapAffordance";
import IcebergExplainerText from "@/components/flourishes/IcebergExplainerText";
import SecretsCounter from "@/components/flourishes/SecretsCounter";
import SpokenTips from "@/components/flourishes/SpokenTips";
import WaveText from "@/components/flourishes/WaveText";
import CaseStudyCard from "@/components/projects/CaseStudyCard";
import { twMerge } from "@/lib/twMerge";
import {
  ARROWS,
  CASE_STUDIES,
  DOT_POSITIONS,
  LABELS,
  LEVELS,
  SITE_LABELS,
  TIPS,
} from "./content";

const Home = () => {
  // Applied to everything in the hero section except `DiagramAnimation`
  const fadeWhileDiagramActive =
    "transition-opacity duration-300 group-has-data-active/hero:opacity-15";

  return (
    <main className="flex flex-1 flex-col overflow-hidden">
      {/* Fills the viewport so that the case studies start below the fold */}
      <section className="group/hero relative flex min-h-svh items-center justify-center px-6 py-24">
        <AffordanceVisitsProvider>
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-14 lg:gap-16 xl:gap-20">
            <div className="shrink-0">
              <SpokenTips tips={TIPS}>
                {/* Placed inside `SpokenTips` so that the affordance swells
                  with the avatar and the speech bubble isn't trapped inside
                  of the `HoverOrTapAffordance` stacking context; `block`
                  so it doesn't get a line box (which would pad its bottom) */}
                {/* Dimmed here because reducing opacity on `SpokenTips` would
                  create a stacking context on it and thus trap the speech
                  bubble below the `z-10` text on the right side */}
                <HoverOrTapAffordance
                  shape="circle"
                  fadeInOnTapOutside
                  className={twMerge("block", fadeWhileDiagramActive)}
                  affordanceClassName="-inset-1.5 md:-inset-2"
                >
                  <Image
                    src="/avatar.png"
                    alt={LABELS.avatarAlt}
                    width={288}
                    height={288}
                    sizes="(min-width: 1152px) 320px, (min-width: 896px) 272px, (min-width: 768px) 240px, (min-width: 640px) 96px, (min-width: 512px) 80px, 64px"
                    preload
                    className="block size-16 rounded-full glow-secondary [--glow-strength:3] xs:size-20 sm:size-24 md:size-60 lg:size-68 xl:size-80"
                  />
                </HoverOrTapAffordance>
              </SpokenTips>
            </div>
            <div className="flex flex-col items-start gap-8 md:gap-6 xl:gap-8">
              <div className="flex flex-col gap-2 text-xl leading-none font-bold whitespace-nowrap xxs:text-2xl xs:text-3xl sm:text-4xl md:text-3xl lg:text-4xl xl:text-5xl">
                <p
                  className={twMerge(
                    "text-sm font-normal xs:text-base lg:text-lg",
                    fadeWhileDiagramActive,
                  )}
                >
                  <WaveText
                    text="Hello, my name is"
                    className="sm:[--wave-height:0.15em] lg:[--wave-height:0.2em]"
                  />
                </p>
                <div className="my-1 flex flex-col gap-2">
                  {/* `w-fit` so the underline doesn't fill the row */}
                  <HoverOrTapAffordance fadeInOnTapOutside className="w-fit">
                    <DiagramAnimation
                      text='Daniel "Ludo" DeAnda.'
                      arrows={ARROWS}
                      className="w-fit text-primary"
                    />
                  </HoverOrTapAffordance>
                  <div
                    className={twMerge(
                      "relative z-10 flex flex-col gap-2",
                      fadeWhileDiagramActive,
                    )}
                  >
                    <div className="flex flex-nowrap">
                      <span className="opacity-50">I&apos;m a&nbsp;</span>
                      <HoverOrTapAffordance
                        fadeInOnTapInside={false}
                        fadeInOnTapOutside
                        inline
                      >
                        <CharCodeText text="Software Engineer" />
                      </HoverOrTapAffordance>
                      <span className="opacity-50">,</span>
                    </div>
                    <div className="flex flex-nowrap">
                      {/* Raised so that the explainer card appears above
                        the content that follows the `IcebergExplainerText` */}
                      <HoverOrTapAffordance
                        fadeInOnTapInside={false}
                        fadeInOnTapOutside
                        inline
                        className="z-20"
                      >
                        <IcebergExplainerText
                          text="Systems Thinker"
                          levels={LEVELS}
                          childClassNames={{
                            card: "xs:w-91",
                            text: {
                              depth: "xs:text-xs",
                              question: "xs:text-sm",
                              concepts: "xs:text-sm",
                            },
                            scrub: "xs:-bottom-1",
                          }}
                        />
                      </HoverOrTapAffordance>
                      <span className="opacity-50">, and</span>
                    </div>
                    <div className="flex flex-nowrap">
                      <HoverOrTapAffordance
                        // (first dot starts shrinking)
                        // + (last dot starts shrinking)
                        // + (shrinking duration)
                        // + (buffer before text starts fading in)
                        fadeInDelay={0.15 + 0.25 + 0.18 + 0.07}
                        fadeInOnTapOutside
                        inline
                      >
                        <ConnectingDotsText
                          text="Sense-Maker"
                          dotPositions={DOT_POSITIONS}
                        />
                      </HoverOrTapAffordance>
                      <span className="opacity-50">.</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Kept separate from the button to preserve both transitions */}
              <div className={fadeWhileDiagramActive}>
                <a
                  href="#wonderful"
                  className="btn gap-2 rounded-lg glow-primary btn-primary btn-sm [--glow-strength:1] xs:btn-md xl:gap-3 xl:btn-lg"
                >
                  {LABELS.wonderfulCTA}
                  <ArrowDown
                    aria-hidden
                    className="size-3 motion-safe:animate-bob xs:ml-0.5 xs:size-4 xl:size-5"
                  />
                </a>
              </div>
            </div>
          </div>
          {/* Absolutely positioned so that it holds no space while it's
              invisible; kept separate from the counter to preserve both
              transitions */}
          <div
            className={twMerge(
              "absolute inset-x-0 bottom-8 flex justify-center",
              fadeWhileDiagramActive,
            )}
          >
            <SecretsCounter />
          </div>
        </AffordanceVisitsProvider>
      </section>
      <section
        id="wonderful"
        className="mx-auto flex w-full max-w-5xl flex-col gap-8 border-t border-base-content/10 px-6 pt-8 pb-24"
      >
        <ul
          aria-label={SITE_LABELS.caseStudies}
          className="flex flex-col gap-8"
        >
          {CASE_STUDIES.map((teaser, i) => (
            <li key={teaser.href}>
              <CaseStudyCard teaser={teaser} reversed={i % 2 === 1} />
            </li>
          ))}
        </ul>
        <Link href="/work" className="btn gap-2 self-end rounded-lg btn-soft">
          {LABELS.moreWorkCTA}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </section>
    </main>
  );
};

export default Home;
