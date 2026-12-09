import type { SkillGroup } from "@/content/types";
import { Section } from "@/components/ui/Section";

export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <Section id="skills" title="Skills" kicker="pubspec.dependencies">
      <div className="grid gap-4 md:grid-cols-2">
        {groups.map((group) => (
          <div
            key={group.category}
            className="widget-outline bg-navy-raised p-4"
          >
            <h3 className="font-display text-lg font-semibold text-ink">
              {group.category}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="border border-line px-2 py-1 font-mono text-xs text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
