import Image from "next/image";
import type { Organization } from "@/components/OrgName";
import { twMerge } from "@/lib/twMerge";

export type OrgLogoProps = {
  /**
   * The {@link Organization} whose logo is
   * to be rendered in this {@link OrgLogo}.
   */
  organization: Organization;

  /**
   * `true` if this {@link OrgLogo} should be rendered at 40px (`size-10`)
   * rather than 48px (`size-12`), `false` otherwise (and by default).
   */
  small?: boolean;

  /**
   * Classes for the container `<span>` of this {@link OrgLogo}.
   */
  className?: string;
};

/**
 * Renders the logo (or initials, if no logo exists) of the specified
 * {@link Organization} in a squircle. Hidden from ATs because the name
 * of the {@link Organization} should always be displayed alongside it.
 */
const OrgLogo = ({
  organization: { name, logo },
  small = false,
  className,
}: OrgLogoProps) => (
  <span
    aria-hidden
    className={twMerge(
      "mask grid size-12 shrink-0 place-items-center bg-base-content/10 mask-squircle",
      small && "size-10",
      className,
    )}
  >
    {logo ? (
      <Image
        src={logo}
        alt=""
        width={256}
        height={256}
        className="size-full object-cover"
      />
    ) : (
      <span className="text-sm font-bold text-base-content/60">
        {name
          .split(/\s+/)
          .slice(0, 2)
          .map((word) => word[0])
          .join("")}
      </span>
    )}
  </span>
);

export default OrgLogo;
