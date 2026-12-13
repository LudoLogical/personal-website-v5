import type { Skill } from "@/components/SkillChipGroup";
import { twMerge } from "@/lib/twMerge";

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
