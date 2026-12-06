import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Paragraph } from "@/app/work/atoms";

export type CalloutProps = {
  /**
   * The label that introduces this {@link Callout} (e.g., "Disclaimer").
   */
  heading: string;

  /**
   * The icon to be displayed before the `heading`.
   * Omitted if no icon should be displayed.
   */
  icon?: LucideIcon;

  /**
   * `true` if this {@link Callout} should be visually emphasized,
   * `false` otherwise (and by default).
   */
  featured?: boolean;

  /**
   * The body of this {@link Callout}, which must be phrasing content.
   */
  children: ReactNode;
};

/**
 * Renders the specified `children` beneath the specified `heading` (preceded
 * by the specified `icon`, if any). Unless the callout is `featured`, it
 * appears as a card; if it is `featured`, it appears in larger text beside
 * an accent border instead.
 */
export const Callout = ({
  heading,
  icon: Icon,
  featured = false,
  children,
}: CalloutProps) => {
  const eyebrow = (
    <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-base-content/50 uppercase">
      {Icon && <Icon aria-hidden className="size-4 shrink-0 text-primary" />}
      {heading}
    </p>
  );

  return featured ? (
    <div className="flex flex-col gap-3 border-s-2 border-secondary ps-5">
      {eyebrow}
      <p className="text-xl leading-snug font-semibold text-balance">
        {children}
      </p>
    </div>
  ) : (
    <div className="card border border-base-content/10 bg-base-200">
      <div className="card-body gap-3 p-5 sm:p-6">
        {eyebrow}
        <Paragraph>{children}</Paragraph>
      </div>
    </div>
  );
};
