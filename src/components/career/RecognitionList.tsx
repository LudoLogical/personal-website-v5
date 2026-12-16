import ExternalLink from "@/components/text/ExternalLink";
import HyphenSafe from "@/components/text/HyphenSafe";
import OrgName, { type Organization } from "@/components/text/OrgName";
import Mark from "@/components/ui/Mark";

/**
 * A certification or honor bestowed by an {@link Organization}.
 */
export type Recognition = {
  /**
   * The name of this {@link Recognition}.
   */
  title: string;

  /**
   * A webpage about this {@link Recognition}
   * or containing proof of its receipt.
   */
  href?: string;

  /**
   * The {@link Organization} that bestowed this {@link Recognition}.
   */
  organization: Organization;

  /**
   * The city and state in which this
   * {@link Recognition} was bestowed, if relevant.
   */
  location?: string;

  /**
   * The date, in YYYY-MM-DD format, on which
   * this {@link Recognition} was bestowed.
   */
  date: string;
};

export type RecognitionListProps = {
  /**
   * The {@link Recognition}s to be rendered in this {@link RecognitionList},
   * in the order in which they are to be displayed.
   */
  recognitions: Recognition[];
};

/**
 * Renders the specified {@link Recognition}s in a grid.
 */
const RecognitionList = ({ recognitions }: RecognitionListProps) => (
  <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
    {recognitions.map(({ title, href, organization, location, date }) => (
      <li key={title} className="flex gap-4">
        <Mark name={organization.name} graphic={organization.logo} small />
        <div className="flex min-w-0 flex-col gap-0.5 text-sm text-base-content/70">
          <h3 className="text-base leading-snug font-bold text-base-content">
            {href ? (
              <ExternalLink kind="underline" href={href}>
                {title}
              </ExternalLink>
            ) : (
              <HyphenSafe>{title}</HyphenSafe>
            )}
          </h3>
          <span>
            <OrgName organization={organization} />
          </span>
          {location && <span>{location}</span>}
          <time dateTime={date} className="tabular-nums">
            {date}
          </time>
        </div>
      </li>
    ))}
  </ul>
);

export default RecognitionList;
