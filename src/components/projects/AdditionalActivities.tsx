import ExternalLink from "@/components/text/ExternalLink";
import Eyebrow from "@/components/text/Eyebrow";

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

export type AdditionalActivitiesProps = {
  /**
   * The {@link AdditionalActivity}s to be listed in this
   * {@link AdditionalActivities}, in the order in which they are to appear.
   */
  activities: AdditionalActivity[];

  /**
   * The text of the heading above the list
   * (e.g., "Additional Research Activities").
   */
  heading: string;
};

/**
 * Renders the specified `heading` above a list of the specified
 * {@link AdditionalActivity}s. Each one appears as a button that links to
 * its explainer if it has an `href`, or as a plain badge otherwise.
 */
const AdditionalActivities = ({
  activities,
  heading,
}: AdditionalActivitiesProps) => (
  <div className="flex flex-col gap-3">
    <Eyebrow as="h3">{heading}</Eyebrow>
    <ul className="flex flex-wrap gap-2">
      {activities.map(({ name, href }) => (
        <li key={name}>
          {href ? (
            <ExternalLink kind="button" href={href}>
              {name}
            </ExternalLink>
          ) : (
            <span className="badge badge-soft badge-md">{name}</span>
          )}
        </li>
      ))}
    </ul>
  </div>
);

export default AdditionalActivities;
