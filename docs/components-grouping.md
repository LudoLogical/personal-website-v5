# Grouping `src/components/` into subfolders

`src/components/` holds 45 entries in one flat folder. This spec moves each one
into one of eight lowercase group folders, named for each component's role. Nothing
is renamed, merged, or split, and no component's contents change apart from its
imports.

## Decisions

- **Grouped by role**, not by route. The groups don't name routes, so the
  building blocks stay reusable across routes, which was the goal of the
  `/work` and `/resume` extractions.
- **Group folders are lowercase nouns** (like `hooks/`, `utils/`, and modules
  such as `dots.ts`), which keeps them visually distinct from PascalCase
  component folders.
- **No group barrels.** Imports gain one path segment and keep their default
  import: `import Figure, { type Video } from "@/components/media/Figure";`.
  Component barrels (`Figure/index.ts`, …) are unchanged.
- **Single-consumer components stay in their group** rather than nesting in
  their consumer (`AnimatedLogo` is not moved into `PrimaryNav/`, and
  `ProgressTracks` is not moved into `Figure/`). This keeps the earlier hybrid
  rule that building blocks are top-level, and nothing has to move again once
  a second consumer appears.
- **Group names avoid framework terms.** `layout/` would overload Next's
  `layout.tsx`, and `effects/` would overload React effects, so those groups
  are `sections/` and `flourishes/`.

## The groups

```
src/components/
├── site/         Logo  AnimatedLogo/  PrimaryNav/  SiteFooter/
├── sections/     Section  Subsection  TableOfContents
├── text/         Paragraph  Eyebrow  Caption  ExternalLink  DateRange  OrgName
├── ui/           Card  Expandable/  LabeledExpandable  InfoDialog  Mark
├── flourishes/   WaveText/  CharCodeText  ConnectingDotsText/  DiagramAnimation/
│                 IcebergExplainerText/  SpokenTips  HoverOrTapAffordance
├── media/        Figure/  DeviceFrame  Lightbox  ScrubbingPlayer  ControlButton
│                 FloatingButton  ProgressTrack  ProgressTracks
├── projects/     CaseStudyCard  DemoVideoCard/  CaseStudySummary  InsightHero
│                 FeatureGroupShowcase/  ActivityAccordionItem
│                 AdditionalActivities  ArtifactStrip
└── career/       Timeline/  SkillChip  SkillChipGroup  RecognitionList
```

Trailing `/` marks an existing component folder, which moves as a whole.

| Group         | Holds                                                                                        |
| ------------- | -------------------------------------------------------------------------------------------- |
| `site/`       | Site-wide chrome rendered by the root layout, and the brand's logo                           |
| `sections/`   | The section and heading scaffolding of long pages, and the navigation between those sections |
| `text/`       | Inline and block text primitives, including names, links, and dates                          |
| `ui/`         | Content-agnostic surfaces and controls                                                       |
| `flourishes/` | Decorative, often interactive treatments of display text                                     |
| `media/`      | Visuals, and the frames, players, and controls that present them                             |
| `projects/`   | Blocks that present a project: its teaser, summary, insights, features, and artifacts        |
| `career/`     | Blocks that present a career history: experience, education, skills, and recognition         |

### Borderline placements

- **`Card` → `ui/`**: a generic surface (like a daisyUI component), not page
  scaffolding.
- **`OrgName` → `text/`**: inline text, like `ExternalLink` and `DateRange`,
  and used by both `projects/` and `career/`, so it belongs to neither. It
  keeps owning `Organization`.
- **`Logo` → `site/`**: brand chrome. `Subsection` imports it from there for
  its arrow.
- **`TableOfContents` → `sections/`**: it keeps owning `Heading` and
  `SectionHeading`.

### Cross-group dependencies

The resulting dependencies mostly point from the domain groups down to the
primitives. `projects/` and `career/` depend on `text/`, `ui/`, `media/`,
and `sections/`; `media/` depends on `text/` and `ui/`; `text/` depends on
`ui/` (`OrgName` uses `InfoDialog` and `Mark`); `sections/` depends on `site/`
(`Subsection` uses `Logo`).

The only import pointing the other way is type-only and exists for a doc link:
`ui/Card.tsx` imports `ActivityAccordionItem` from `projects/`. No change is
planned, and no rule enforces the direction.

## Implementation

1. **Move the files** with `git mv` so history follows them:

   ```sh
   cd src/components
   mkdir site sections text ui flourishes media projects career
   git mv Logo.tsx AnimatedLogo PrimaryNav SiteFooter site/
   git mv Section.tsx Subsection.tsx TableOfContents.tsx sections/
   git mv Paragraph.tsx Eyebrow.tsx Caption.tsx ExternalLink.tsx DateRange.tsx OrgName.tsx text/
   git mv Card.tsx Expandable LabeledExpandable.tsx InfoDialog.tsx Mark.tsx ui/
   git mv WaveText CharCodeText.tsx ConnectingDotsText DiagramAnimation IcebergExplainerText SpokenTips.tsx HoverOrTapAffordance.tsx flourishes/
   git mv Figure DeviceFrame.tsx Lightbox.tsx ScrubbingPlayer.tsx ControlButton.tsx FloatingButton.tsx ProgressTrack.tsx ProgressTracks.tsx media/
   git mv CaseStudyCard.tsx DemoVideoCard CaseStudySummary.tsx InsightHero.tsx FeatureGroupShowcase ActivityAccordionItem.tsx AdditionalActivities.tsx ArtifactStrip.tsx projects/
   git mv Timeline SkillChip.tsx SkillChipGroup.tsx RecognitionList.tsx career/
   ```

2. **Rewrite the imports.** Every reference is a plain `"@/components/Name"`
   specifier in an import (206 of them across 58 files under `src/`, including
   `src/hooks/useCurrentSectionID.ts` and `src/utils/playback.ts`). Nothing
   imports a subpath, and no other source or config refers to component paths.
   Match on the closing quote so that `ProgressTrack` doesn't also match
   `ProgressTracks` and `Expandable` doesn't also match `LabeledExpandable`. For
   each `group Name` pair:

   ```sh
   grep -rlF "\"@/components/$name\"" src | xargs sed -i "s#\"@/components/$name\"#\"@/components/$group/$name\"#g"
   ```

   Same-folder `./` imports inside component folders are unaffected.

3. **Re-sort the imports.** The new paths change the sort order within each
   file's `@/` group. Run `pnpm exec eslint --fix src` and then
   `pnpm exec prettier --write` on the touched files.

4. **Update `AGENTS.md`:**
   - _Project layout_, replace the `src/components/` bullet with:

     > `src/components/` holds shared components, grouped by role into
     > lowercase folders: `site/` (site-wide chrome and the logo), `sections/`
     > (section and heading scaffolding and its navigation), `text/` (text
     > primitives), `ui/` (content-agnostic surfaces and controls),
     > `flourishes/` (treatments of display text), `media/` (visuals and their
     > players), `projects/` (blocks that present a project), and `career/`
     > (blocks that present a career history). A single-file component is
     > `src/components/group/Name.tsx`. A component with a CSS module, its own
     > content, helper modules, or subcomponents is a folder `Name/` in its
     > group, containing `Name.tsx` and an `index.ts` barrel. Groups have no
     > barrels, and their names avoid framework terms (no `layout/`,
     > `effects/`).

   - _Imports_: `@/components/Expandable` → `@/components/ui/Expandable`, and
     `import Logo, { type LogoProps } from "@/components/Logo";` →
     `"@/components/site/Logo"`.

5. **Update `agents/logos.md`**: it names `OrgLogo` in
   `src/components/OrgLogo.tsx`, which commit 8fb4a4a already renamed to `Mark`.
   Change it to `Mark` in `src/components/ui/Mark.tsx`, and check that the rest of
   the sentence (squircle mask, 40–48px) still describes `Mark`.

6. **Leave historical docs alone.** `docs/visuals-architecture/v4/` already
   warns that its file paths are stale.

## Verification

- `pnpm lint` and `pnpm exec tsc --noEmit` pass.
- `pnpm build` succeeds.
- `grep -rnE '"@/components/[A-Z]' src` returns nothing, since every
  component import now goes through a group.
- `ls src/components` lists only the eight group folders.
- The rendered output is unchanged: every route's DOM and screenshots match
  the pre-move baseline, as in the earlier refactors.

## Out of scope

- `AGENTS.md`'s doc-comment example still says `{@link OrgLogo}`. It
  illustrates wrapping, not a real file, so it stays.
- Enforcing the dependency direction between groups with a lint rule.
