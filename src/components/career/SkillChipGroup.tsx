import SkillChip, { type Skill } from "@/components/career/SkillChip";
import Eyebrow from "@/components/text/Eyebrow";
import type { default as Expandable } from "@/components/ui/Expandable";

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
