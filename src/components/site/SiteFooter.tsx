import type { ComponentType } from "react";
import Logo from "@/components/site/Logo";
import ExternalLink from "@/components/text/ExternalLink";

/**
 * A link in the {@link SiteFooter}.
 */
type FooterLink = {
  /**
   * The text displayed as this {@link FooterLink}.
   */
  label: string;

  /**
   * The target URL of this {@link FooterLink}.
   */
  href: string;

  /**
   * The icon that should appear on the left side of this {@link FooterLink}.
   */
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

export type SiteFooterProps = {
  /**
   * The {@link FooterLink}s to be listed under the "Contact"
   * heading, in the order in which they are to appear.
   */
  contactLinks: FooterLink[];

  /**
   * The {@link FooterLink}s to be listed under the "Code"
   * heading, in the order in which they are to appear.
   */
  codeLinks: FooterLink[];

  /**
   * The {@link FooterLink}s to be listed under the "Community"
   * heading, in the order in which they are to appear.
   */
  communityLinks: FooterLink[];
};

/**
 * Renders the site-wide footer, which lists the specified {@link FooterLink}s
 * under their headings. Sticks to the bottom of the viewport so that it is
 * revealed as the page above it scrolls away to suggest that the footer lies
 * underneath the page.
 */
const SiteFooter = ({
  contactLinks,
  codeLinks,
  communityLinks,
}: SiteFooterProps) => {
  const linkGroups = [
    { title: "Contact", links: contactLinks },
    { title: "Code", links: codeLinks },
    { title: "Community", links: communityLinks },
  ];

  return (
    // Switches from four rows to two rows (aside + nav)
    // to one row as the width of the viewport increases
    <footer className="sticky bottom-0 z-0 mx-auto footer max-w-5xl grid-cols-1 justify-around justify-items-center gap-y-10 px-10 pt-14 pb-12 text-base-content/55 xxs:grid-cols-[repeat(3,auto)] sm:grid-cols-[repeat(4,auto)]">
      <aside className="col-span-full place-items-center gap-3 text-center sm:col-span-1 sm:place-items-start sm:text-left">
        <Logo className="size-12 opacity-60" />
        <p>
          &copy; {new Date().getFullYear()}
          <br />
          Daniel&nbsp;&quot;Ludo&quot;&nbsp;DeAnda
        </p>
      </aside>
      {linkGroups.map(({ title, links }) => (
        <nav
          key={title}
          aria-label={title}
          // Center everything when fully stacked
          className="place-items-center xxs:place-items-start"
        >
          <h2 className="footer-title">{title}</h2>
          {links.map(({ label, href, icon: Icon }) => (
            <ExternalLink key={label} kind="highlight" href={href}>
              <div className="inline-flex items-center gap-2">
                <Icon aria-hidden className="size-4" />
                {label}
              </div>
            </ExternalLink>
          ))}
        </nav>
      ))}
    </footer>
  );
};

export default SiteFooter;
