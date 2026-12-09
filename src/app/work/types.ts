import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type InfoDialog from "@/components/InfoDialog";
import type { ClientLogo } from "./atoms";
import type { DeviceVideoCarouselProps } from "./carousels";
import type { DeviceFrame } from "./devices";
import type { Section, Subsection } from "./sections";

/**
 * A heading that labels a {@link Section}
 * or {@link Subsection} of a case study.
 */
export type Heading = {
  /**
   * The `id` of the `<section>`{@link Section} or
   * {@link Subsection} that this {@link Heading} labels.
   */
  id: string;

  /**
   * The text of this {@link Heading}.
   */
  label: string;
};

/**
 * A {@link Heading} that labels a top-level {@link Section} of a case study.
 */
export type SectionHeading = Heading & {
  /**
   * The {@link Heading}s of the {@link Subsection}s that fall under this
   * {@link SectionHeading}, if any.
   */
  subheadings?: Heading[];
};

/**
 * A kind of device from whose screen an asset (a screen recording, or a
 * picture of part of a screen) was captured, and thus the kind of
 * {@link DeviceFrame} in which (or at whose scale) it is presented.
 */
export type Device = "window" | "phone" | "watch";

/**
 * An image and its associated sizing and caption information.
 */
export type Picture = {
  /**
   * The path (in `public/`) to this {@link Picture}.
   */
  src: string;

  /**
   * The alt text for this {@link Picture}.
   */
  alt: string;

  /**
   * The intrinsic width, in pixels, of this {@link Picture}.
   */
  width: number;

  /**
   * The intrinsic height, in pixels, of this {@link Picture}.
   */
  height: number;

  /**
   * The {@link Device} from whose screen this {@link Picture} was cropped, if
   * any, in which case it's drawn at the scale at which it would appear on
   * the screen of said {@link Device}'s {@link DeviceFrame}. Omitted if this
   * {@link Picture} isn't part of a screen.
   */
  device?: Extract<Device, "phone">;

  /**
   * The caption to be displayed beneath this {@link Picture} wherever
   * it appears as a figure. Omitted if no explanation is necessary.
   */
  caption?: ReactNode;

  /**
   * The {@link Picture} to be shown in place of this one wherever it is
   * expanded (e.g., a more detailed version of a diagram). Omitted if
   * this {@link Picture} itself should be shown. Only its image is shown,
   * so its own `caption`, `expanded`, and `compact` are ignored.
   */
  expanded?: Picture;

  /**
   * The {@link Picture} to be shown in place of this one wherever its
   * container is narrower than this one's intrinsic `width` (e.g., a
   * vertical version of a horizontal diagram). Omitted if this
   * {@link Picture} suits containers of every width. Only its image
   * is shown, so its own `caption`, `expanded`, and `compact` are ignored.
   */
  compact?: Picture;
};

/**
 * A {@link Picture} whose *entire* caption links to an external site.
 */
export type LinkCaptionedPicture = Omit<Picture, "caption"> & {
  /**
   * The caption to be displayed beneath this {@link LinkCaptionedPicture}.
   */
  caption: string;

  /**
   * The external link to be applied to the caption
   * beneath this {@link LinkCaptionedPicture}.
   */
  href: string;
};

/**
 * A screen recording of a product presented in a case study. Generic in its
 * `device` so that a collection of {@link Video}s can require them all to
 * have been recorded on the same {@link Device}.
 */
export type Video<D extends Device = Device> = {
  /**
   * The path (in `public/`) to the video file for this {@link Video}.
   */
  src: string;

  /**
   * A short description of this {@link Video}, which serves
   * as its accessible name wherever it appears.
   */
  alt: string;

  /**
   * The width, in pixels, at which this {@link Video} displays, i.e., after
   * any non-square pixels are applied (e.g., 1920 for a recording encoded at
   * 1920×1080 with 9:10 pixels, which displays at 1920×1200).
   */
  width: number;

  /**
   * The height, in pixels, at which this {@link Video} displays,
   * i.e., after any non-square pixels are applied (see `width`).
   */
  height: number;

  /**
   * The {@link Device} on which this {@link Video} was recorded,
   * and thus the {@link DeviceFrame} in which it is presented.
   */
  device: D;

  /**
   * A summary of what this {@link Video} shows, to be displayed as its
   * caption wherever it appears (unless suppressed there). Omitted if
   * no explanation is necessary.
   */
  caption?: ReactNode;
};

/**
 * A screen recording showing a workflow
 * from a product presented in a case study.
 */
export type Demo = {
  /**
   * The path (in `public/`) to the video file for this {@link Demo}.
   */
  src: string;

  /**
   * A summary of the workflow shown in this {@link Demo}.
   */
  caption: string;
};

/**
 * A short note that is set apart from the body copy of a case study.
 */
export type Callout =
  | {
      /**
       * The layout of this {@link Callout}:
       * - `"eyebrow"`: the `heading` (preceded by the `icon`, if any)
       *                as an eyebrow above the `body`, which is bold
       * - `"mark"`: the `icon`, enlarged, beside the `body`,
       *             which is set as body copy
       */
      kind: "eyebrow";

      /**
       * The label that introduces this {@link Callout}
       * (e.g., "Guiding Question").
       */
      heading: string;

      /**
       * The icon to be displayed before the `heading`.
       * Omitted if no icon should be displayed.
       */
      icon?: LucideIcon;

      /**
       * The body of this {@link Callout}, which must be phrasing content.
       */
      body: ReactNode;
    }
  | {
      kind: "mark"; // inherits doc comment from other branch

      /**
       * The icon to be displayed beside the `body`.
       */
      icon: LucideIcon;

      body: ReactNode; // inherits doc comment from other branch
    };

/**
 * A short item (e.g., a service or a principle) to be presented on a card.
 */
export type CardItem = {
  /**
   * The icon to be displayed above the `title`.
   * Omitted if no icon should be displayed.
   */
  icon?: LucideIcon;

  /**
   * The name of this {@link CardItem}, which heads its card.
   */
  title: string;

  /**
   * A description of this {@link CardItem}, which must be phrasing content.
   */
  body: ReactNode;
};

/**
 * Something said about a project presented in a case study (e.g., praise).
 */
export type Quote = {
  /**
   * The content of this {@link Quote} (without surrounding quotation marks).
   */
  text: string;

  /**
   * The person to whom this {@link Quote} is attributed.
   * Omitted if it isn't attributed to anyone in particular.
   */
  attribution?: {
    /**
     * The full name of said person.
     */
    name: string;

    /**
     * A webpage about said person (e.g., their
     * LinkedIn profile), to which their `name` links.
     */
    href: string;

    /**
     * The title of said person (e.g., their role and organization).
     */
    title: string;

    /**
     * An image (e.g., a {@link ClientLogo}) to be displayed to the left of
     * the `name` and `title`. Omitted if no such image should be displayed.
     */
    mark?: ReactNode;
  };

  /**
   * `true` if this {@link Quote} should be visually
   * emphasized, `false` otherwise (and by default).
   */
  featured?: boolean;
};

/**
 * A person who worked on a product presented in a case study.
 */
export type TeamMember = {
  /**
   * The full name of this {@link TeamMember}.
   */
  name: string;

  /**
   * A link to the LinkedIn profile of this {@link TeamMember}.
   */
  href: string;

  /**
   * The role that this {@link TeamMember} held on their team.
   */
  role: string;

  /**
   * The path (in `public/`) to a (square) portrait of this {@link TeamMember}.
   */
  portrait: string;
};

/**
 * An organization for which a product presented in a case study was created.
 */
export type Client = {
  /**
   * The name of this {@link Client}.
   */
  name: string;

  /**
   * The path (in `public/`) to the logo for this {@link Client}. Expected
   * to be a square image with a filled (i.e., not transparent) background.
   */
  logo: string;
} & (
  | {
      /**
       * The website for this {@link Client}, to which its name links.
       * Omitted iff the `note` is specified instead.
       */
      href: string;

      note?: never; // inherits doc comment from other branch
    }
  | {
      href?: never; // inherits doc comment from other branch

      /**
       * A note about this {@link Client} (e.g., a disclaimer) to be shown in
       * an {@link InfoDialog} that opens when its name is clicked (or tapped).
       * Omitted iff the `href` is specified instead.
       */
      note: {
        /**
         * The label that introduces this note (e.g., "Disclaimer").
         */
        heading: string;

        /**
         * The icon to be displayed before the `heading`.
         * Omitted if no icon should be displayed.
         */
        icon?: LucideIcon;

        /**
         * The body of this note, which must be phrasing content.
         */
        body: ReactNode;
      };
    }
);

/**
 * A design or research activity undertaken during
 * a project presented in a case study.
 */
export type FeaturedActivity = {
  /**
   * The name of this {@link FeaturedActivity}.
   */
  name: string;

  /**
   * A summary of what this {@link FeaturedActivity} was meant to accomplish.
   */
  purpose: ReactNode;
};

/**
 * A design or research activity that is mentioned
 * (but not elaborated on) in a case study.
 */
export type AdditionalActivity = {
  /**
   * The name of this {@link AdditionalActivity}.
   */
  name: string;

  /**
   * A webpage that explains this {@link AdditionalActivity}.
   * Omitted if no such webpage is to be linked.
   */
  href?: string;
};

/**
 * A key finding gleaned from the research conducted
 * for a project presented in a case study.
 */
export type Insight = {
  /**
   * A one-sentence summary of this {@link Insight}.
   */
  headline: string;

  /**
   * An elaboration on the nature and significance of this {@link Insight}.
   */
  details: ReactNode;
};

/**
 * A visual related to a {@link Feature}.
 */
export type FeatureMedia =
  | {
      /**
       * The type of this {@link FeatureMedia}.
       */
      kind: "video";

      /**
       * A path (in `public/`) to a screen recording
       * that demonstrates the {@link Feature}.
       */
      src: string;

      /**
       * The {@link Device} on which the screen
       * recording was made. Defaults to `"window"`.
       */
      device?: Device;
    }
  | {
      kind: "video-carousel"; // inherits doc comment from other `kind`s

      /**
       * The {@link Demo}s that demonstrate the {@link Feature},
       * in the order in which they are to be played.
       */
      demos: Demo[];

      /**
       * The {@link Device} on which the {@link Demo}s were recorded.
       */
      device: DeviceVideoCarouselProps["device"];
    }
  | {
      kind: "picture"; // inherits doc comment from other `kind`s

      /**
       * An image that shows or explains the {@link Feature}.
       */
      picture: Picture;

      /**
       * The {@link Device} from whose screen the `picture` was cropped, if
       * any, in which case it's sized as it would appear on the screen of
       * said {@link Device}'s {@link DeviceFrame}. Omit if the `picture`
       * isn't part of a screen.
       */
      device?: Extract<Device, "phone">;
    }
  | {
      kind: "labeled-pictures"; // inherits doc comment from other `kind`s

      /**
       * Images that show or explain the {@link Feature}, in order from left to
       * right on wide viewports (and from top to bottom otherwise). Each
       * `caption` is rendered as a label centered beneath its image.
       */
      pictures: (Picture & { caption: string })[];

      /**
       * The {@link Device} from whose screen the `pictures` were cropped, if
       * any, in which case they're sized as they would appear on the screen
       * of said {@link Device}'s {@link DeviceFrame}. Omit if the `pictures`
       * aren't part of a screen.
       */
      device?: Extract<Device, "phone">;
    }
  | {
      kind: "illustration"; // inherits doc comment from other `kind`s

      /**
       * A custom illustration that shows or explains the {@link Feature}.
       */
      illustration: ReactNode;
    };

/**
 * A single capability of a product presented in a case study.
 */
export type Feature = {
  /**
   * A short label (e.g., the name of the product to which this
   * {@link Feature} belongs) to be displayed above the `headline`.
   * Omitted if no such label is necessary.
   */
  eyebrow?: string;

  /**
   * A sentence fragment summarizing this {@link Feature}.
   */
  headline: string;

  /**
   * An explanation of what this {@link Feature} does and why it matters.
   */
  description: ReactNode;

  /**
   * The visuals related to this {@link Feature},
   * in the order in which they are to be displayed.
   */
  media: FeatureMedia[];
};

/**
 * A collection of related {@link Feature}s.
 */
export type FeatureGroup = {
  /**
   * The {@link Heading} that labels this {@link FeatureGroup}.
   */
  heading: Heading;

  /**
   * The {@link Feature}s in this {@link FeatureGroup},
   * in the order in which they are to be displayed.
   */
  features: Feature[];

  /**
   * `true` if the {@link Feature}s in this {@link FeatureGroup} parallel
   * one another and should thus be laid out side by side in pairs,
   * `false` otherwise (and by default).
   */
  paired?: boolean;
};
