import type { SkillGroup } from "@/content/types";
import { Section } from "@/components/ui/Section";

export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-6 md:grid-cols-2">
        {groups.map((group) => (
          <div key={group.category}>
            <dt className="text-sm text-accent">{group.category}</dt>
            <dd className="mt-2 text-base leading-7 text-ink">
              {group.items.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
