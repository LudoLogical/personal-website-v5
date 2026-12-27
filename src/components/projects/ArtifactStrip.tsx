import {
  CirclePlay,
  CodeXml,
  FileText,
  Library,
  MousePointerClick,
  PenTool,
  Presentation,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { default as Section } from "@/components/sections/Section";
import type { Heading } from "@/components/sections/TableOfContents";
import ExternalLink from "@/components/text/ExternalLink";
import Eyebrow from "@/components/text/Eyebrow";

/**
 * A kind of {@link Artifact}, which determines the icon beside its link.
 */
export enum ArtifactKind {
  Document = "document",
  Diagram = "diagram",
  Slides = "slides",
  Video = "video",
  DesignFile = "design-file",
  Prototype = "prototype",
  SourceCode = "source-code",
}

/**
 * A file or resource produced during a project presented in a case study (e.g.,
 * a report, a design file, or a prototype), to which the case study links.
 */
export type Artifact = {
  /**
   * The name of this {@link Artifact}.
   */
  label: string;

  /**
   * The URL (or path in `public/`) at which this {@link Artifact} is hosted.
   */
  href: string;

  /**
   * The {@link ArtifactKind} of this {@link Artifact}.
   */
  kind: ArtifactKind;
};

/**
 * The icon that marks each link to an
 * {@link Artifact}, by its {@link ArtifactKind}.
 */
const ARTIFACT_KIND_ICONS: Record<ArtifactKind, LucideIcon> = {
  [ArtifactKind.Document]: FileText,
  [ArtifactKind.Diagram]: Workflow,
  [ArtifactKind.Slides]: Presentation,
  [ArtifactKind.Video]: CirclePlay,
  [ArtifactKind.DesignFile]: PenTool,
  [ArtifactKind.Prototype]: MousePointerClick,
  [ArtifactKind.SourceCode]: CodeXml,
};

export type ArtifactStripProps = {
  /**
   * The {@link Artifact}s to be linked in this
   * {@link ArtifactStrip}, in the order in which they are to appear.
   */
  artifacts: Artifact[];

  /**
   * The {@link Heading} that labels this {@link ArtifactStrip}, whose `id`
   * lets the table of contents link to it (e.g., "Behind the Scenes").
   */
  heading: Heading;
};

/**
 * Renders the specified `heading` as an eyebrow above a row of links to the
 * specified {@link Artifact}s, in a strip tinted with the primary color. Each
 * link is a small button marked with the icon of its {@link Artifact}'s
 * {@link ArtifactKind} and opens in a new tab.
 *
 * Note: This component is meant to close out the copy of the last
 * {@link Section} of a case study rather than to stand on its own.
 */
const ArtifactStrip = ({
  artifacts,
  heading: { id, label },
}: ArtifactStripProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className="flex scroll-mt-28 flex-col gap-3 rounded-box border border-primary/20 bg-linear-to-r from-primary/10 to-base-200 p-4"
  >
    <Eyebrow id={`${id}-heading`} icon={Library} as="h3" highlighted>
      {label}
    </Eyebrow>
    <ul className="flex flex-wrap gap-2">
      {artifacts.map(({ label: artifactLabel, href, kind }) => (
        <li key={href}>
          <ExternalLink
            kind="icon-button"
            icon={ARTIFACT_KIND_ICONS[kind]}
            href={href}
          >
            {artifactLabel}
          </ExternalLink>
        </li>
      ))}
    </ul>
  </section>
);

export default ArtifactStrip;
