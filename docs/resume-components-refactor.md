# Refactoring overhaul: extracting `src/app/resume/`'s shared code

`src/app/resume/atoms.tsx`, `timelines.tsx`, and `types.ts`, plus lines 36–97 of `page.tsx`, hold types and components that belong in `src/components/`, where the "one exported component per file" principle applies. This plan moves every one of them and resolves each overlap or name clash they have with the components that the `/work` overhaul ([`work-components-refactor.md`](work-components-refactor.md)) already extracted: two `Section`s, `OrgLogo` vs. `ClientLogo`, `OrgName` vs. `CaseStudySummary`'s client name, `DateRange` vs. `CaseStudySummary`'s timeline, and the resume's hand-rolled eyebrows. It also says where every type, component, and constant ends up. Afterwards, `src/app/resume/` holds only `page.tsx` and `content.tsx`.

No hooks are involved, so nothing goes to `src/hooks/`. Nothing goes to `src/utils/` either: the only helper logic (initials, skill counting) is either part of a component or derived in `page.tsx`.

## Scope

**In scope:** `src/app/resume/atoms.tsx`, `timelines.tsx`, `types.ts`, and lines 36–97 of `page.tsx` (`RecognitionList` and `Section`); the shared components they overlap with (`Section`, `ClientLogo`, `CaseStudySummary`, and a doc link in `Figure/TestimonialsBody`); the import statements of every file that uses them; `AGENTS.md`, `agents/logos.md`, and `agents/route-content.md`; and a sentence added to the v4 visuals docs' pointer note.

**Out of scope:**

- Moving anything out of a `content.tsx` or `illustrations.tsx`. Both kinds of files and all their contents stay where they are. They change in only three ways:
  1. Their import statements change, because the modules they import from move.
  2. At your direction, `resume/content.tsx`'s skills are restructured (see [Skills restructure](#skills-restructure)).
  3. `vibrant-grants/content.tsx` swaps one `ClientLogo` element for an `OrgLogo` and reorders its `CLIENT`'s keys (see [Callers](#callers)).
- `ExperienceEntry`'s internal case-study link button, which parallels `ExternalLink`'s `"button"` kind. It stays inline, and a `TODO.md` item now tracks it.
- The "linked if there's an `href`, else plain text" ternaries in `OrgName`, `RecognitionList`, and `EducationEntry`. They stay as they are.
- Any visual or behavior change. The result must render pixel-identically on `/resume` and both case studies.

## Decisions

Rows marked _(my call)_ are details you didn't decide explicitly. Flag any you disagree with.

| Question                                   | Decision                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Route dependencies of `Experience`/`Skill` | Removed. `SkillGroup`, the old `SKILL_GROUPS` array, `SkillID`, `SKILLS`, and `SKILLS_BY_ID` disappear. `content.tsx` declares one `satisfies Record<string, Skill>` constant per group and exports `SKILL_GROUPS: Record<string, Skill[]>`. `Experience.skillIDs` becomes `skills?: Skill[]`, referencing those constants (`ENGINEERING.react`). See [Skills restructure](#skills-restructure). |
| `Skill`                                    | Owned by a new `SkillChipGroup`, which `page.tsx` renders once per entry of `SKILL_GROUPS` with `name` and `skills`. `Skill` loses `group`.                                                                                                                                                                                                                                                      |
| The two `Section`s                         | **Merged** into `src/components/Section.tsx`, which gains `icon?: LucideIcon` and a bare `sidebar` boolean. Per-variant classes keep both pages' pixels identical. With an `icon`, the label is neutral and the icon carries the color. See [`Section` merge](#section-merge).                                                                                                                   |
| `OrgLogo` vs. `ClientLogo`                 | **Merged** into `OrgLogo`, and `ClientLogo` is deleted. Size stays a `className`, as `OrgLogo`'s is today, but the default becomes `size-10` (the most common size). See [`OrgLogo` absorbs `ClientLogo`](#orglogo-absorbs-clientlogo).                                                                                                                                                          |
| `OrgLogo`'s root element _(my call)_       | Becomes a `<span>` (still `display: grid`). `CaseStudySummary` places its logo inside a `<span>` in a `<dd>`, where a `<div>` would be invalid HTML.                                                                                                                                                                                                                                             |
| `OrgName` vs. `CaseStudySummary`           | `OrgName` **absorbs the note**: `note` moves from `Client` to `Organization`, and `OrgName` renders an `InfoDialog`, a link, or plain text. `CaseStudySummary` renders `<OrgName organization={client} />`. See [`OrgName` absorbs the note](#orgname-absorbs-the-note).                                                                                                                         |
| `Organization`                             | Lives in `OrgName.tsx`, which reads the most of its members (`name`, `href`, `note`). `OrgLogo` imports it as a type.                                                                                                                                                                                                                                                                            |
| `Client`                                   | Stays in `CaseStudySummary.tsx`, redefined as `Organization & { logo: string } & ({ href: string } \| { note: … })`.                                                                                                                                                                                                                                                                             |
| `Organization`'s member order _(my call)_  | `name`, `href`, `logo`, `note`. The 13 organization literals in `resume/content.tsx` already follow it. Only `vibrant-grants/content.tsx`'s `CLIENT` moves `href` above `logo`.                                                                                                                                                                                                                  |
| Timeline pieces                            | **A `Timeline/` folder.** The barrel exports `Timeline` as the default and `TimelineItem`, `ExperienceEntry`, and `EducationEntry` as named exports for the page. `EntryHeader` becomes a folder-internal sibling file and stays out of the barrel.                                                                                                                                              |
| `DateRange`                                | Shared with `CaseStudySummary`'s timeline. It keeps only `whitespace-nowrap tabular-nums` and gains a bare `muted` boolean (`text-sm text-base-content/60`, used by both resume callers) and a `className`. See [`DateRange` in `CaseStudySummary`](#daterange-in-casestudysummary).                                                                                                             |
| Eyebrows                                   | The page's "Resume" kicker becomes `<Eyebrow highlighted large className="mb-3">`, and each skill group's label is `<Eyebrow as="h3" className="mb-3">` inside `SkillChipGroup`. Both render identical classes.                                                                                                                                                                                  |
| `RecognitionList`                          | Moves to `src/components/RecognitionList.tsx` with `Recognition`. Its `items` prop is renamed to `recognitions`.                                                                                                                                                                                                                                                                                 |
| Doc comments                               | Docs that tie a now-shared type to `/resume` (the "Skills"/"Experience" sections) are generalized to speak of the `Expandable` that contains them. See [Doc generalization](#doc-generalization).                                                                                                                                                                                                |
| Process                                    | One pass, verified once (see [Procedure and verification](#procedure-and-verification)). Claude never commits.                                                                                                                                                                                                                                                                                   |

## Target layout

```
src/
  app/resume/
    content.tsx                 (imports; skills restructured)
    page.tsx                    (imports; RecognitionList and Section removed; skills rendering simplified)
  components/
    CaseStudySummary.tsx        Client redefined; uses OrgLogo, OrgName, DateRange
    ClientLogo.tsx              DELETED (merged into OrgLogo)
    DateRange.tsx               + muted, className
    OrgLogo.tsx                 (absorbs ClientLogo)
    OrgName.tsx                 + Organization (gains note)
    RecognitionList.tsx         + Recognition
    Section.tsx                 + icon, sidebar (merges the resume's Section)
    SkillChip.tsx
    SkillChipGroup.tsx          NEW; + Skill
    Timeline/
      Timeline.tsx
      TimelineItem.tsx
      ExperienceEntry.tsx       + Experience
      EducationEntry.tsx        + Education
      EntryHeader.tsx           (folder-internal)
      index.ts
```

That's 6 new top-level single-file components (one of them, `SkillChipGroup`, entirely new), 1 new component folder, 1 deleted component (`ClientLogo`), and 3 deleted route modules (`atoms.tsx`, `timelines.tsx`, `types.ts`).

## Where everything goes

These tables list every declaration in the four sources, plus the shared declarations that the merges change. "Public" means exported from its new file (and from the barrel, for `Timeline/`). "Internal" means exported from its file for siblings in the folder but left out of the barrel. Each exported component's props type is exported beside it under the same name as today, unless a note says otherwise.

### `types.ts` (deleted)

| Item           | Kind     | Destination                                   | Visibility      | Change                                                                                   |
| -------------- | -------- | --------------------------------------------- | --------------- | ---------------------------------------------------------------------------------------- |
| `Organization` | type     | `src/components/OrgName.tsx`                  | public          | Gains `note` (from `Client`) and becomes a union so that `href` and `note` are exclusive |
| `SKILL_GROUPS` | constant | Removed                                       | —               | Replaced by `SKILL_GROUPS: Record<string, Skill[]>` in `resume/content.tsx`              |
| `SkillGroup`   | type     | Removed                                       | —               | A group is now just a key of `SKILL_GROUPS`                                              |
| `Skill`        | type     | `src/components/SkillChipGroup.tsx`           | public          | Loses `group`                                                                            |
| `Experience`   | type     | `src/components/Timeline/ExperienceEntry.tsx` | public (barrel) | `skillIDs?: SkillID[]` becomes `skills?: Skill[]`                                        |
| `Education`    | type     | `src/components/Timeline/EducationEntry.tsx`  | public (barrel) | —                                                                                        |
| `Recognition`  | type     | `src/components/RecognitionList.tsx`          | public          | —                                                                                        |

### `atoms.tsx` (deleted)

| Item                          | Kind      | Destination                    | Visibility | Change                                                      |
| ----------------------------- | --------- | ------------------------------ | ---------- | ----------------------------------------------------------- |
| `OrgLogoProps`, `OrgLogo`     | component | `src/components/OrgLogo.tsx`   | default    | Absorbs `ClientLogo`; default size `size-10`; root `<span>` |
| `OrgNameProps`, `OrgName`     | component | `src/components/OrgName.tsx`   | default    | Renders an `Organization`'s `note` in an `InfoDialog`       |
| `DateRangeProps`, `DateRange` | component | `src/components/DateRange.tsx` | default    | Gains `muted` and `className`                               |
| `SkillChipProps`, `SkillChip` | component | `src/components/SkillChip.tsx` | default    | —                                                           |

### `timelines.tsx` (deleted)

| Item                                      | Kind      | Destination                                   | Visibility              | Change                                                        |
| ----------------------------------------- | --------- | --------------------------------------------- | ----------------------- | ------------------------------------------------------------- |
| `EntryHeader`                             | component | `src/components/Timeline/EntryHeader.tsx`     | internal (default)      | Gains a documented `EntryHeaderProps`; uses `DateRange muted` |
| `ExperienceEntryProps`, `ExperienceEntry` | component | `src/components/Timeline/ExperienceEntry.tsx` | public (barrel, named)  | Reads `entry.skills` instead of looking up `SKILLS[id]`       |
| `EducationEntryProps`, `EducationEntry`   | component | `src/components/Timeline/EducationEntry.tsx`  | public (barrel, named)  | —                                                             |
| `TimelineItemProps`, `TimelineItem`       | component | `src/components/Timeline/TimelineItem.tsx`    | public (barrel, named)  | —                                                             |
| `TimelineProps`, `Timeline`               | component | `src/components/Timeline/Timeline.tsx`        | public (barrel default) | —                                                             |

### `page.tsx`, lines 36–97

| Item              | Kind      | Destination                              | Visibility | Change                                                                                         |
| ----------------- | --------- | ---------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------- |
| `RecognitionList` | component | `src/components/RecognitionList.tsx`     | default    | Gains an exported, documented `RecognitionListProps`; `items` is renamed `recognitions`        |
| `Section`         | component | Merged into `src/components/Section.tsx` | —          | Its `id` and `title` become a `heading: SectionHeading`; see [`Section` merge](#section-merge) |

The derived values below line 97 (`numExtraExperiences`, `lastFeaturedExperienceIndex`, `numExtraSkills`) stay in `page.tsx`, since they're "values that a page derives from its content for rendering". `skillEntries` and `skillsByGroup` are deleted (see [Skills restructure](#skills-restructure)).

### Shared declarations changed by the merges

| Item                            | File                                         | Change                                                                                               |
| ------------------------------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `ClientLogoProps`, `ClientLogo` | `src/components/ClientLogo.tsx`              | Deleted; callers use `OrgLogo`                                                                       |
| `Client`                        | `src/components/CaseStudySummary.tsx`        | Redefined in terms of `Organization`                                                                 |
| `CaseStudySummary`              | `src/components/CaseStudySummary.tsx`        | Renders `OrgLogo`, `OrgName`, and `DateRange` instead of its own markup                              |
| `SectionProps`, `Section`       | `src/components/Section.tsx`                 | Gains `icon` and `sidebar`                                                                           |
| `Quote.attribution.mark` doc    | `src/components/Figure/TestimonialsBody.tsx` | "(e.g., a {@link ClientLogo})" becomes "(e.g., an {@link OrgLogo})", and its doc-link import follows |

### Removed from `resume/content.tsx`

| Item           | Kind     | Fate                                                                                            |
| -------------- | -------- | ----------------------------------------------------------------------------------------------- |
| `SKILLS_BY_ID` | constant | Split into `ENGINEERING`, `TOOLS`, `PRACTICES`, and `DESIGN`, following its `//` group headings |
| `SkillID`      | type     | Removed; experiences reference skills directly                                                  |
| `SKILLS`       | constant | Removed; nothing looks skills up by ID anymore                                                  |

## New and changed files

Every file follows `AGENTS.md`'s "Order within a file". It declares its component with `const` and ends with `export default Name;`, and its other exports are inline. Imports use `@/` paths, or `./` within `Timeline/`. The "Contents" column gives each file's declarations in order.

### Doc-link imports

Today's doc links stay, and each one's import is rewritten in `AGENTS.md`'s form for a default that is needed only as a type (`import type { default as Expandable } from "@/components/Expandable";`). A named component from the `Timeline` barrel is imported for a link the same way as a type: `import type { ExperienceEntry } from "@/components/Timeline";`. New type-only cycles (`SkillChip` ↔ `SkillChipGroup`, `OrgName` ↔ `OrgLogo` via doc links, and `Timeline` ↔ `TimelineItem`) are erased at compile time, like the ones accepted in the `/work` overhaul.

### `"use client"` directives

None. No moved component uses hooks or handlers. `OrgName` renders `InfoDialog`, which keeps its own directive, so `OrgName` stays a server component.

### Top-level components

| File                   | Contents (in order)                                                                                          | Notable imports                                                                                                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DateRange.tsx`        | `DateRangeProps`, `DateRange`                                                                                | `twMerge`                                                                                                                                                                          |
| `OrgName.tsx`          | `Organization`, `OrgNameProps`, `OrgName`                                                                    | `Eyebrow`, `ExternalLink`, `InfoDialog`, `Paragraph`, `type LucideIcon`; doc link `OrgLogo` (from `Organization.logo`)                                                             |
| `OrgLogo.tsx`          | `OrgLogoProps`, `OrgLogo`                                                                                    | `next/image`, `type Organization` from `OrgName`, `twMerge`                                                                                                                        |
| `RecognitionList.tsx`  | `Recognition`, `RecognitionListProps`, `RecognitionList`                                                     | `ExternalLink`, `OrgLogo`, `OrgName` (+ `type Organization`)                                                                                                                       |
| `Section.tsx`          | `SectionProps`, `Section`                                                                                    | `type LucideIcon`, `type SectionHeading` from `TableOfContents`, `twMerge`; doc links `PrimaryNav`, `Subsection`                                                                   |
| `SkillChip.tsx`        | `SkillChipProps`, `SkillChip`                                                                                | `type Skill` from `SkillChipGroup`, `twMerge`                                                                                                                                      |
| `SkillChipGroup.tsx`   | `Skill`, `SkillChipGroupProps`, `SkillChipGroup`                                                             | `Eyebrow`, `SkillChip`, `type ComponentType`; doc links `Expandable`, `ExperienceEntry` and `Experience` (from `Timeline`)                                                         |
| `CaseStudySummary.tsx` | Unchanged order: `TeamMember`, `Client`, `CaseStudySummaryItem`, `CaseStudySummaryProps`, `CaseStudySummary` | `DateRange`, `Eyebrow`, `ExternalLink`, `OrgLogo`, `OrgName` (+ `type Organization`); doc link `InfoDialog`. Drops `ClientLogo`, `Paragraph`, and the value import of `InfoDialog` |

`Skill.icon` keeps its `ComponentType<{ className?: string; "aria-hidden"?: boolean }>` type, because skill icons come from both `lucide-react` and `react-icons`. `Section.icon` is a `LucideIcon`, like `Eyebrow`'s and `ExternalLink`'s, because every section icon is a Lucide icon.

### `src/components/Timeline/`

| File                  | Contents (in order)                                     | Notable imports                                                                                                                                                                                       |
| --------------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Timeline.tsx`        | `TimelineProps`, `Timeline`                             | Doc links `Expandable`, `Organization` (from `OrgName`), `TimelineItem` (`./TimelineItem`)                                                                                                            |
| `TimelineItem.tsx`    | `TimelineItemProps`, `TimelineItem`                     | `OrgLogo`, `type Organization`; doc links `Expandable`, `Timeline`, `ExperienceEntry`, `EducationEntry` (all `./…` except `Expandable`)                                                               |
| `EntryHeader.tsx`     | `EntryHeaderProps`, `EntryHeader`                       | `DateRange`                                                                                                                                                                                           |
| `ExperienceEntry.tsx` | `Experience`, `ExperienceEntryProps`, `ExperienceEntry` | `next/link`, `BookOpen`, `MapPin`, `DateRange`, `ExternalLink`, `OrgName` (+ `type Organization`), `SkillChip`, `type Skill`, `./EntryHeader`; doc links `Expandable`, `./Timeline`, `./TimelineItem` |
| `EducationEntry.tsx`  | `Education`, `EducationEntryProps`, `EducationEntry`    | `ExternalLink`, `OrgName` (+ `type Organization`), `./EntryHeader`; doc link `./TimelineItem`                                                                                                         |

`EntryHeader` was file-private, but it's now shared by two files, so it becomes a file-centered component with a default export and a documented props type (`title: ReactNode`, `start: string`, `end?: string`, in that order). Its doc keeps today's wording: "Renders the specified `title` to the left of (or, on narrow viewports, above) the specified time span." It renders `<DateRange start={start} end={end} muted />`, and so do `ExperienceEntry`'s former roles.

`Timeline/index.ts`, in the `Figure` barrel's order (the default's module first, then the rest alphabetically):

```ts
import Timeline from "./Timeline";
export default Timeline;
export type { TimelineProps } from "./Timeline";
export {
  default as EducationEntry,
  type Education,
  type EducationEntryProps,
} from "./EducationEntry";
export {
  default as ExperienceEntry,
  type Experience,
  type ExperienceEntryProps,
} from "./ExperienceEntry";
export {
  default as TimelineItem,
  type TimelineItemProps,
} from "./TimelineItem";
```

## Changes beyond the move

### Skills restructure

This is your design. Every skill is declared exactly once, in its group's constant, so none can be left out of a group, and experiences reference skills by key, so a typo fails to compile.

**`src/components/SkillChipGroup.tsx`:**

```tsx
import type { ComponentType } from "react";
import type { default as Expandable } from "@/components/Expandable";
import Eyebrow from "@/components/Eyebrow";
import SkillChip from "@/components/SkillChip";
import type { Experience, ExperienceEntry } from "@/components/Timeline";

/**
 * A competency that may or may not be
 * associated with one or more {@link Experience}s.
 */
export type Skill = {
  /**
   * The name of this {@link Skill}.
   */
  name: string;

  /**
   * An icon that represents this {@link Skill}
   * (e.g., the logo for a technology).
   */
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

  /**
   * `true` if this {@link Skill} should be visible even while the
   * {@link Expandable} containing its {@link SkillChipGroup} is
   * collapsed, `false` otherwise (and by default).
   */
  featured?: boolean;

  /**
   * `true` if this {@link Skill} should be visually emphasized everywhere
   * it appears (i.e., in both {@link SkillChipGroup}s and
   * {@link ExperienceEntry}s), `false` otherwise (and by default).
   * A {@link Skill} that is `highlighted` should always also be `featured`.
   */
  highlighted?: boolean;
};

export type SkillChipGroupProps = {
  /**
   * The name of this {@link SkillChipGroup}, displayed as its heading.
   */
  name: string;

  /**
   * The {@link Skill}s in this {@link SkillChipGroup},
   * in the order in which they are to be displayed.
   */
  skills: Skill[];
};

/**
 * Renders the specified `skills` as large {@link SkillChip}s beneath the
 * specified `name`. Designed to be {@link Expandable}: the chip of each
 * {@link Skill} that isn't `featured` bears the `data-extra` attribute,
 * and so does the whole group if none of its `skills` are `featured`.
 */
const SkillChipGroup = ({ name, skills }: SkillChipGroupProps) => (
  <div data-extra={!skills.some(({ featured }) => featured) || undefined}>
    <Eyebrow as="h3" className="mb-3">
      {name}
    </Eyebrow>
    <ul className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <li key={skill.name} data-extra={!skill.featured || undefined}>
          <SkillChip skill={skill} large />
        </li>
      ))}
    </ul>
  </div>
);

export default SkillChipGroup;
```

The page's `entries.length > 0 &&` guard is dropped _(my call)_: each group is authored in `SKILL_GROUPS`, so an empty one would be a content mistake, not a state to handle. Chips are keyed by `skill.name`, which is unique, instead of by the old ID.

**`src/app/resume/content.tsx`** (only the skills parts and imports change):

```tsx
import type { Recognition } from "@/components/RecognitionList";
import type { Skill } from "@/components/SkillChipGroup";
import type { Education, Experience } from "@/components/Timeline";

// Not annotated as `Record<string, Skill>`, which would let a mistyped key
// in `EXPERIENCES` (e.g., `ENGINEERING.recat`) compile
const ENGINEERING = {
  react: { name: "React", icon: SiReact, featured: true, highlighted: true },
  nextjs: { name: "Next.js", icon: SiNextdotjs, featured: true },
  // ...
} satisfies Record<string, Skill>;

const TOOLS = {
  // ...
} satisfies Record<string, Skill>;

const PRACTICES = {
  // ...
} satisfies Record<string, Skill>;

const DESIGN = {
  // ...
} satisfies Record<string, Skill>;

// Listed in order of appearance
export const SKILL_GROUPS: Record<string, Skill[]> = {
  Engineering: Object.values(ENGINEERING),
  Tools: Object.values(TOOLS),
  Practices: Object.values(PRACTICES),
  Design: Object.values(DESIGN),
};

export const EXPERIENCES: Experience[] = [
  {
    role: "Director of Student Experience",
    // ...
    skills: [
      PRACTICES.teamLeadership,
      PRACTICES.mentorship,
      // ...
      TOOLS.github,
    ],
    featured: true,
  },
  // ...
];
```

Each skill moves into the constant named by its old `group` value, keeps its key, its position within the group, and every other field, and drops `group`. Each `skillIDs: ["x", …]` becomes `skills: [GROUP.x, …]` in the same order. The old `// Engineering`-style headings are dropped, because the constant names replace them. The comment on `SKILLS_BY_ID` is replaced by the one above, and the "Export the full `Record`…" comment goes with `SKILLS`. `SKILL_GROUPS` is declared after the four group constants and before `EXPERIENCES`. No skill's content changes.

**`src/app/resume/page.tsx`:**

```tsx
const numExtraSkills = Object.values(SKILL_GROUPS)
  .flat()
  .filter(({ featured }) => !featured).length;

// ...

<div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
  {Object.entries(SKILL_GROUPS).map(([name, skills]) => (
    <SkillChipGroup key={name} name={name} skills={skills} />
  ))}
</div>;
```

`ExperienceEntry` renders `entry.skills` directly, with `<li key={skill.name}>`, instead of `SKILLS[id]`.

### `Section` merge

`src/components/Section.tsx` gains two props. Each class difference between the two `Section`s is assigned to the prop that explains it:

- `sidebar` covers the grid, the sticky heading, the content's `min-w-0` wrapper, `scroll-mt-32` (vs. `scroll-mt-28`), and the smaller heading (no `leading-tight sm:text-3xl`).
- `icon` covers `flex items-center gap-3` on the heading and drops `text-primary`.

The resume's `border-t` and the shared `not-first:border-t` render the same on `/resume`, because each resume section follows the `<header>`, so the shared form is kept. The children are wrapped only in a `sidebar` section, so the case studies' DOM doesn't change.

```tsx
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { default as PrimaryNav } from "@/components/PrimaryNav";
import type { default as Subsection } from "@/components/Subsection";
import type { SectionHeading } from "@/components/TableOfContents";
import { twMerge } from "@/lib/twMerge";

export type SectionProps = {
  /**
   * The {@link SectionHeading} that labels this {@link Section}.
   */
  heading: SectionHeading;

  /**
   * The icon to be displayed before the label of the `heading` in the
   * secondary color, in which case the label is displayed in the base
   * color instead of the primary color. Omitted if no icon should be displayed.
   */
  icon?: LucideIcon;

  /**
   * `true` if, on wide viewports, the (smaller) `heading` of this
   * {@link Section} should sit in a column to the left of its content
   * and stick to the top of the viewport (but respect the
   * {@link PrimaryNav}), `false` otherwise (and by default).
   */
  sidebar?: boolean;

  /**
   * The content of this {@link Section},
   * which may include one or more {@link Subsection}s.
   */
  children: ReactNode;
};

/**
 * Renders a top-level section of a page, labeled by the specified
 * {@link SectionHeading} in the primary color or, if an `icon` is
 * specified, by the `icon` (in the secondary color) and the label.
 */
const Section = ({
  heading: { id, label },
  icon: Icon,
  sidebar = false,
  children,
}: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className={twMerge(
      "border-base-content/10 py-12 not-first:border-t",
      sidebar
        ? "scroll-mt-32 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-10"
        : "scroll-mt-28",
    )}
  >
    <h2
      id={`${id}-heading`}
      className={twMerge(
        "mb-8 text-2xl font-bold",
        !sidebar && "leading-tight sm:text-3xl",
        Icon ? "flex items-center gap-3" : "text-primary",
        sidebar &&
          "motion-reduce:transition-none lg:sticky lg:top-[calc(var(--primary-nav-inset,0px)+(--spacing(12)))] lg:mb-0 lg:self-start lg:transition-[top] lg:duration-300 lg:ease-out",
      )}
    >
      {Icon && <Icon aria-hidden className="size-6 shrink-0 text-secondary" />}
      {label}
    </h2>
    {sidebar ? <div className="min-w-0">{children}</div> : children}
  </section>
);

export default Section;
```

On `/resume`, each section becomes, for example:

```tsx
<Section
  heading={{ id: "experience", label: "Experience" }}
  icon={Briefcase}
  sidebar
>
```

The resume's `heading` literals stay inline in `page.tsx`, like today's `id` and `title`. Moving them into `content.tsx` (as `/work` does with `SECTION_HEADINGS`) is a follow-up.

### `OrgLogo` absorbs `ClientLogo`

A `Client` is now an `Organization`, so `OrgLogo` renders both. The resulting component is today's `OrgLogo` with three changes: the root is a `<span>`, the default size is `size-10`, and the `className` doc names the new default.

```tsx
export type OrgLogoProps = {
  /**
   * The {@link Organization} whose logo is
   * to be rendered in this {@link OrgLogo}.
   */
  organization: Organization;

  /**
   * Classes for the container `<span>` of this {@link OrgLogo}.
   * Used to set its size, which defaults to 40px (`size-10`).
   */
  className?: string;
};
```

| Caller                                            | Today                                  | After                                                   |
| ------------------------------------------------- | -------------------------------------- | ------------------------------------------------------- |
| `TimelineItem`                                    | `className="size-10 sm:size-12"`       | Unchanged                                               |
| `RecognitionList`                                 | `className="size-10"`                  | No `className`                                          |
| `CaseStudySummary`                                | `<ClientLogo client={client} large />` | `<OrgLogo organization={client} className="size-12" />` |
| `vibrant-grants/content.tsx` (testimonial `mark`) | `<ClientLogo client={CLIENT} />`       | `<OrgLogo organization={CLIENT} />`                     |

`ClientLogo` rendered a bare 256px `Image` with a `sizes` hint. `OrgLogo` renders a 48×48 `Image` filling a masked container with a `bg-base-content/10` fallback fill, which a client's opaque logo covers. The two look identical at 40px and 48px, and step 8 of the verification compares element boxes to confirm it.

### `OrgName` absorbs the note

`Organization` becomes a union, following `Client`'s current "inherits doc comment from other branch" pattern, so that an organization has an `href`, a `note`, or neither, but never both:

```tsx
/**
 * A company, non-profit, institution, or other group
 * (e.g., an employer, a school, or a client).
 */
export type Organization =
  | {
      /**
       * The name of this {@link Organization}.
       */
      name: string;

      /**
       * The website for this {@link Organization}, to which its name links.
       * Omitted if it has no website or if the `note` is specified instead.
       */
      href?: string;

      /**
       * The path (in `public/logos/`) to the logo for this {@link Organization}.
       * Expected to be a square image with a filled (i.e., not transparent)
       * background. If omitted, the initials of this {@link Organization}'s
       * name are used as a placeholder instead (see {@link OrgLogo}).
       */
      logo?: string;

      note?: never; // inherits doc comment from other branch
    }
  | {
      name: string; // inherits doc comment from other branch
      href?: never; // inherits doc comment from other branch
      logo?: string; // inherits doc comment from other branch

      /**
       * A note about this {@link Organization} (e.g., a disclaimer) to be
       * shown in an {@link InfoDialog} that opens when its name is clicked
       * (or tapped). Omitted unless the `href` is omitted.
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
    };

/**
 * Renders the name of the specified {@link Organization}: as the label of an
 * {@link InfoDialog} containing its `note`, if it has one, or else linked to
 * its website, if it has one.
 */
const OrgName = ({ organization: { name, href, note } }: OrgNameProps) =>
  note ? (
    <InfoDialog label={name}>
      <Eyebrow icon={note.icon}>{note.heading}</Eyebrow>
      <Paragraph>{note.body}</Paragraph>
    </InfoDialog>
  ) : href ? (
    <ExternalLink kind="underline" href={href}>
      {name}
    </ExternalLink>
  ) : (
    name
  );
```

In `CaseStudySummary.tsx`:

```tsx
/**
 * An {@link Organization} for which a product presented in a case study
 * was created. Unlike other {@link Organization}s, it must have a `logo`
 * and either an `href` or a `note`.
 */
export type Client = Organization & {
  /**
   * The path (in `public/logos/`) to the logo for this {@link Client}.
   * Expected to be a square image with a filled (i.e., not transparent)
   * background.
   */
  logo: string;
} & ({ href: string } | { note: NonNullable<Organization["note"]> });
```

The client item's value becomes `<OrgName organization={client} />`, which renders exactly today's `InfoDialog` or `ExternalLink`.

### `DateRange` in `CaseStudySummary`

```tsx
export type DateRangeProps = {
  /**
   * The date/month on/during which this {@link DateRange} should start.
   */
  start: string;

  /**
   * The date/month on/during which this {@link DateRange} should end.
   * Defaults to "Present" if omitted.
   */
  end?: string;

  /**
   * `true` if this {@link DateRange} should be rendered in smaller,
   * fainter text (`text-sm text-base-content/60`), `false` otherwise
   * (and by default).
   */
  muted?: boolean;

  /**
   * Classes for the container `<span>` of this {@link DateRange}.
   */
  className?: string;
};

/**
 * Renders the duration defined by the specified `start` and `end` dates/months.
 */
const DateRange = ({
  start,
  end,
  muted = false,
  className,
}: DateRangeProps) => (
  <span
    className={twMerge(
      "whitespace-nowrap tabular-nums",
      muted && "text-sm text-base-content/60",
      className,
    )}
  >
    <time dateTime={start}>{start}</time> to{" "}
    {end ? <time dateTime={end}>{end}</time> : "Present"}
  </span>
);
```

`EntryHeader` and `ExperienceEntry`'s former roles pass `muted`. `CaseStudySummary`'s timeline replaces its hand-rolled span with `<DateRange start={start} end={end} className="block" />`, which renders today's `block whitespace-nowrap tabular-nums`.

### Eyebrows

Both are exact class matches:

| Where                    | Today                                                                                     | After                                                          |
| ------------------------ | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `page.tsx` header kicker | `<p className="mb-3 text-sm font-bold tracking-widest text-primary uppercase">Resume</p>` | `<Eyebrow highlighted large className="mb-3">Resume</Eyebrow>` |
| `SkillChipGroup` label   | `<h3 className="mb-3 text-xs font-bold tracking-widest text-base-content/50 uppercase">`  | `<Eyebrow as="h3" className="mb-3">`                           |

### `RecognitionList`

It moves verbatim apart from its prop, which becomes `recognitions: Recognition[]` ("The {@link Recognition}s to be rendered in this {@link RecognitionList}, in the order in which they are to be displayed."), and its `OrgLogo`, which drops `className="size-10"`. Its doc stays "Renders the specified {@link Recognition}s in a grid."

### Doc generalization

These docs tie shared types to `/resume`. Everything else moves verbatim.

| Declaration                                   | Today                                                                                                                                             | Proposed                                                                                                                                                                |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Organization` (`OrgName.tsx`)                | A company, non-profit, institution, or other group with which an {@link Experience}, {@link Education}, or {@link Recognition} may be affiliated. | A company, non-profit, institution, or other group (e.g., an employer, a school, or a client).                                                                          |
| `Skill.featured` (`SkillChipGroup.tsx`)       | … always be visible in the "Skills" section of `/resume`, `false` if it should only appear when that section is expanded …                        | … visible even while the {@link Expandable} containing its {@link SkillChipGroup} is collapsed, `false` otherwise (and by default).                                     |
| `Skill.highlighted` (`SkillChipGroup.tsx`)    | … everywhere it appears (i.e., in both the "Skills" and "Experience" sections) …                                                                  | … everywhere it appears (i.e., in both {@link SkillChipGroup}s and {@link ExperienceEntry}s) …                                                                          |
| `Experience.featured` (`ExperienceEntry.tsx`) | … always be visible in the "Experience" section of `/resume`, `false` if it should only appear when that section is expanded …                    | `true` if this {@link Experience} should be visible even while the {@link Expandable} containing its {@link Timeline} is collapsed, `false` otherwise (and by default). |
| `Experience.skills` (was `skillIDs`)          | The IDs of the {@link Skill}s that are most relevant to the role, …                                                                               | The {@link Skill}s that are most relevant to the role, in the order in which they are to be displayed.                                                                  |
| `Client` (`CaseStudySummary.tsx`)             | An organization for which a product presented in a case study was created.                                                                        | See [`OrgName` absorbs the note](#orgname-absorbs-the-note).                                                                                                            |
| `Section` (`Section.tsx`)                     | Renders a top-level section of a page, labeled by the specified {@link SectionHeading} in the primary color.                                      | See [`Section` merge](#section-merge).                                                                                                                                  |

Rewrap each edited comment per `AGENTS.md` (80 columns, balanced breaks). `Experience.links` keeps its mention of `/work`, which describes the links themselves.

## Callers

**`src/app/resume/page.tsx`:**

```tsx
import {
  BadgeCheck,
  Briefcase,
  Download,
  GraduationCap,
  Trophy,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Eyebrow from "@/components/Eyebrow";
import LabeledExpandable from "@/components/LabeledExpandable";
import RecognitionList from "@/components/RecognitionList";
import Section from "@/components/Section";
import SkillChipGroup from "@/components/SkillChipGroup";
import Timeline, {
  EducationEntry,
  ExperienceEntry,
  TimelineItem,
} from "@/components/Timeline";
import {
  CERTIFICATIONS,
  EDUCATIONS,
  EXPERIENCES,
  HONORS,
  SKILL_GROUPS,
} from "./content";
```

It drops `ComponentType`, `ReactNode`, `ExternalLink`, the `PrimaryNav` doc-link import, `./atoms`, `./timelines`, and `./types`. Apart from the changes above (sections, kicker, skills, and `recognitions`), its markup is unchanged.

**`src/app/resume/content.tsx`:** see [Skills restructure](#skills-restructure). The `./types` import becomes the three imports shown there.

**`src/app/work/vibrant-grants/content.tsx`:** `import ClientLogo from "@/components/ClientLogo";` becomes `import OrgLogo from "@/components/OrgLogo";`, the testimonial's `mark: <ClientLogo client={CLIENT} />` becomes `mark: <OrgLogo organization={CLIENT} />`, and `CLIENT`'s `href` moves above its `logo` to follow `Organization`'s order.

**`src/app/work/rendezvous-and-meet-cute/content.tsx`:** no change. Its `CLIENT` (`name`, `logo`, `note`) already follows the order.

**Both `page.tsx` files under `/work`:** no change.

Let `pnpm exec eslint --fix` settle the final import order.

## Docs

### `AGENTS.md`

These examples name things that this plan removes. Everything else in `AGENTS.md` stays true (`OrgLogo`, `Organization`, `Skill`, `EXPERIENCES`, `Experience`, `entry`, `organization`, `large`, `featured`, and `isRemote` all still exist).

| Where                                       | Today                                                                                                                   | Proposed                                                                                                                                                                              |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Naming, SCREAMING_SNAKE_CASE bullet         | (`skillsByGroup`, `numExtraExperiences`)                                                                                | (`numExtraExperiences`, `lastFeaturedExperienceIndex`)                                                                                                                                |
| Naming, acronyms bullet                     | (`SkillID`, `skillIDs`, `pendingFrameRequestID`, `restAPIs`)                                                            | (`useCurrentSectionID`, `getIDs`, `pendingFrameRequestID`, `restAPIs`)                                                                                                                |
| Components and props, exported props bullet | File-private helper components (`EntryHeader`, `Section`) …                                                             | File-private helper components (`CaseStudySummaryItem`, `FigureFrame`) …                                                                                                              |
| Content and assets, logos bullet            | … organization logo in `public/logos/` (shown on `/resume`) …                                                           | … organization logo in `public/logos/` (shown on `/resume` and in case studies) …                                                                                                     |

### `agents/logos.md`

- Title: "Organization logos (resume page)" becomes "Organization logos".
- First paragraph: "Every entry on `/resume` (Experience, Education, Certifications, Honors) shows its organization's logo, …" gains "and so does every case study's client (its `CaseStudySummary` and any testimonial `mark`)". "`OrgLogo` in `src/app/resume/atoms.tsx`" becomes "`OrgLogo` in `src/components/OrgLogo.tsx`". The rest of the paragraph stays.

### `agents/route-content.md`

The grouping example `(`// Engineering`, `// Absurd (real world)`)` loses `// Engineering`, which no longer exists, and becomes `(`// Genuine (video games)`, `// Absurd (real world)`)`.

### v4 visuals docs

Append one sentence to the existing note at the top of `docs/visuals-architecture/v4/specification.md` and `diagram-brief.md`: "On 2026-12-13, the resume refactoring overhaul merged `ClientLogo` into `OrgLogo`." Change the date to the implementation date if that's later. `docs/work-components-refactor.md` is a historical record and stays untouched.

## Procedure and verification

The work happens in one pass, in dependency order, so that the project builds again at the end.

1. **Baseline.** Before editing anything, run `pnpm build` and `next start` on a spare port. Take full-page headless-Chrome screenshots of `/resume`, `/work/vibrant-grants`, and `/work/rendezvous-and-meet-cute` at 375, 768, and 1280px with `prefers-reduced-motion: reduce`, plus `/resume` at 1280px with both `Expandable`s expanded. Save them in the session scratchpad. Stop the server by its PID (from `ss -ltnp`), never with `pkill -f`.
2. **Move and merge**, in this order: `DateRange`, `OrgName` (with `Organization`), `OrgLogo`, `SkillChipGroup` (with `Skill`), and `SkillChip`; then `Section`; then `RecognitionList`; then `Timeline/`; then `CaseStudySummary` (with `Client`) and the `TestimonialsBody` doc link. Apply the doc generalization as each file is written.
3. **Callers.** Rewrite `resume/page.tsx`, restructure `resume/content.tsx`'s skills, and update `vibrant-grants/content.tsx`.
4. **Delete** `src/app/resume/atoms.tsx`, `timelines.tsx`, and `types.ts`, and `src/components/ClientLogo.tsx`, so that `src/app/resume/` holds only `content.tsx` and `page.tsx`.
5. **Docs.** Edit `AGENTS.md`, `agents/logos.md`, and `agents/route-content.md`, and extend the v4 notes.
6. **Static checks.** Run `pnpm exec prettier --write` and `pnpm exec eslint --fix` on every touched file, then `pnpm lint` (no warnings), `pnpm exec tsc --noEmit`, and `pnpm build`. Also confirm that misspelling a skill key in `EXPERIENCES` (e.g., `ENGINEERING.recat`) fails `tsc`, then undo it.
7. **Leftover checks.** These must all come back empty: `grep -rn "ClientLogo\|SkillID\|skillIDs\|SKILLS_BY_ID\|SkillGroup\|@/app/resume" src` and `grep -rn "from \"./atoms\"\|from \"./timelines\"\|from \"./types\"" src/app/resume`.
8. **Visual check.** Repeat step 1's screenshots on the new build and compare them with the baseline. Expect pixel-identical results. Pay particular attention to the client logo in both `CaseStudySummary`s and in the Vibrant Grants testimonial, whose element changed. Sub-pixel page offsets can make crops differ when the geometry matches, so compare element boxes before calling something a regression.
9. **Behavior check** on the new build:
   - On `/resume`, both `Expandable`s show and hide the right roles and skills, a skill group with no featured skills hides entirely, and the timeline's line ends at the last featured role while collapsed.
   - At 1280px, the resume's section headings stick below the `PrimaryNav` and follow it as it hides and shows.
   - The Rendezvous client note's `InfoDialog` opens, and the Vibrant Grants client name links out.
   - Experience case-study links and external links work.
10. **Report.** Pause for review without committing. Link the before and after screenshots only if anything differs.
