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
