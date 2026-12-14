import type { ComponentType } from "react";
import type { default as SkillChipGroup } from "@/components/career/SkillChipGroup";
import type { Experience, ExperienceEntry } from "@/components/career/Timeline";
import type { default as Expandable } from "@/components/ui/Expandable";
import { twMerge } from "@/lib/twMerge";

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

export type SkillChipProps = {
  /**
   * The {@link Skill} to be rendered by this {@link SkillChip}.
   */
  skill: Skill;

  /**
   * `true` if this {@link SkillChip} should be rendered
   * as `badge-lg`, `false` otherwise (and by default).
   */
  large?: boolean;
};

/**
 * Renders the specified {@link Skill} as a chip.
 */
const SkillChip = ({ skill, large = false }: SkillChipProps) => {
  const Icon = skill.icon;
  return (
    <span
      className={twMerge(
        "badge gap-1.5 badge-soft",
        skill.highlighted && "badge-primary",
        large && "badge-lg",
      )}
    >
      <Icon aria-hidden className="size-[1.1em] shrink-0" />
      {skill.highlighted ? (
        <strong className="font-semibold">{skill.name}</strong>
      ) : (
        skill.name
      )}
    </span>
  );
};

export default SkillChip;
