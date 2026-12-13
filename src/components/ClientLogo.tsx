import Image from "next/image";
import type { Client, TeamMember } from "@/components/CaseStudySummary";
import { twMerge } from "@/lib/twMerge";

export type ClientLogoProps = {
  /**
   * The {@link Client} whose logo is
   * to be rendered in this {@link ClientLogo}.
   */
  client: Client;

  /**
   * `true` if the logo should be rendered at 48px (the size of a
   * {@link TeamMember}'s portrait) rather than 40px, `false` otherwise
   * (and by default).
   */
  large?: boolean;
};

/**
 * Renders the logo of the specified {@link Client} in a squircle.
 * Hidden from ATs because the name of the {@link Client} should
 * always be displayed alongside it.
 */
const ClientLogo = ({ client: { logo }, large = false }: ClientLogoProps) => (
  <Image
    src={logo}
    alt=""
    width={256}
    height={256}
    sizes={large ? "48px" : "40px"}
    aria-hidden
    className={twMerge(
      "mask size-10 shrink-0 mask-squircle",
      large && "size-12",
    )}
  />
);

export default ClientLogo;
