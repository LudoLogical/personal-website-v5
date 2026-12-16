import { ArrowUpRight, type LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { twMerge } from "@/lib/twMerge";

const KIND_CLASS_NAMES: Record<ExternalLinkProps["kind"], string> = {
  underline: "inline link whitespace-nowrap link-hover",
  inline:
    "inline link whitespace-nowrap decoration-current/40 underline-offset-2 transition-colors hover:decoration-current motion-reduce:transition-none",
  highlight:
    "inline-flex items-center gap-1.5 transition-colors text-base-content/55 hover:text-base-content/85",
  button: "btn inline-flex items-center gap-1 btn-soft text-sm btn-sm",
  "icon-button": "btn gap-2 btn-soft btn-sm",
  tile: "flex flex-col gap-1 rounded-box border border-base-content/10 bg-base-100 p-4 transition-colors hover:border-primary/40 motion-reduce:transition-none",
};

export type ExternalLinkProps = Omit<
  ComponentProps<"a">,
  "target" | "rel" | "children"
> &
  (
    | {
        /**
         * The manner in which this {@link ExternalLink} should be rendered.
         * - `"underline"`: underlined only on hover
         * - `"inline"`: like `"underline"`, but faintly underlined even
         *               when not hovered so that it stands out from the
         *               text around it
         * - `"highlight"`: brightened on hover; the content is placed
         *                  within a single `inline-flex` box
         * - `"button"`: the content is placed within a
         *               `btn-soft btn-sm` daisyUI button
         * - `"icon-button"`: like `"button"`, but with smaller text,
         *                    preceded by the specified `icon`
         * - `"tile"`: a bordered tile whose first row holds the specified
         *             `icon`, the content, and the `ArrowUpRight` icon,
         *             above a line of text holding the `description`
         */
        kind: "underline" | "inline";

        /**
         * The icon to be displayed before the content in the primary color.
         * Must be supplied iff using the `"icon-button"` or `"tile"` `kind`.
         */
        icon?: never;

        /**
         * A short line of text to be displayed below the content in a muted
         * color (e.g., where the link leads). Must be supplied iff using
         * the `"tile"` `kind`.
         */
        description?: never;

        /**
         * `true` if `content` is a string and should be prevented from
         * wrapping entirely, `false` if `content` is a `ReactNode` or
         * should be permitted to wrap (with the sole constraint that the
         * `ArrowUpRight` icon will never wrap separately from the last word)
         */
        nowrap?: boolean;

        /**
         * The content of the link. Must be plain text
         * iff using the `"underline"` or `"inline"` `kind`.
         */
        children: string;
      }
    | {
        // All props inherit doc comments from other `kind`s
        kind: "highlight" | "button";
        icon?: never;
        description?: never;
        nowrap?: false;
        children: ReactNode;
      }
    | {
        // All props inherit doc comments from other `kind`s
        kind: "icon-button";
        icon: LucideIcon;
        description?: never;
        nowrap?: false;
        children: ReactNode;
      }
    | {
        // All props inherit doc comments from other `kind`s
        kind: "tile";
        icon: LucideIcon;
        description: ReactNode;
        nowrap?: false;
        children: ReactNode;
      }
  );

/**
 * Renders a link to a page outside of this website that opens in a new tab.
 * The link is annotated with an `ArrowUpRight` icon and an explanatory note
 * for screen readers.
 */
const ExternalLink = ({
  kind,
  icon: Icon,
  description,
  nowrap = false,
  className,
  children,
  ...props
}: ExternalLinkProps) => {
  const isText = kind === "underline" || kind === "inline";
  const lastWordStart = isText ? children.lastIndexOf(" ") + 1 : 0;
  const icon = Icon && (
    <Icon aria-hidden className="size-4 shrink-0 text-primary" />
  );
  const arrow = (
    <ArrowUpRight
      aria-hidden
      className={twMerge(
        "shrink-0",
        isText && "ms-[0.2em] inline align-baseline",
        Icon ? "size-3.5" : "size-[0.85em]",
      )}
    />
  );
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      {...props}
      className={twMerge(KIND_CLASS_NAMES[kind], className)}
    >
      {kind === "tile" ? (
        <>
          <span className="flex items-center gap-2 font-bold">
            {icon}
            <span className="flex-1">{children}</span>
            {arrow}
          </span>
          <span className="text-sm text-base-content/60">{description}</span>
        </>
      ) : (
        <>
          {icon}
          {isText ? (
            nowrap ? (
              <span className="whitespace-nowrap">{children}</span>
            ) : (
              <>
                <span className="whitespace-normal">
                  {children.slice(0, lastWordStart)}
                </span>
                {children.slice(lastWordStart)}
              </>
            )
          ) : (
            children
          )}
          {arrow}
        </>
      )}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
};

export default ExternalLink;
