import type { CSSProperties } from "react";
import type { SkillGroup } from "@/content/types";
import { Section } from "@/components/ui/Section";

export function Skills({ groups }: { groups: SkillGroup[] }) {
  const starts = groups.map((group, index) =>
    groups.slice(0, index).reduce((sum, item) => sum + item.items.length, 0),
  );

  return (
    <Section
      id="skills"
      title="Skills"
      kicker="flutter pub get"
      teaser={{ label: "Release", title: "v2027.1" }}
    >
      <p className="skills-log font-mono text-xs text-muted" aria-hidden="true">
        <span data-pub="resolve">Resolving dependencies…</span>
        <span data-pub="got">Got dependencies!</span>
      </p>
      <div className="skills-groups mt-4 grid gap-4 md:grid-cols-3">
        {groups.map((group, index) => (
          <div
            key={group.category}
            className="skills-group widget-outline elev-1 bg-navy-raised p-4"
            data-widget="Wrap"
            data-widget-path={`Scaffold › Column › ${group.category}`}
          >
            <h3 className="font-display text-lg font-semibold text-ink">
              {group.category}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item, itemIndex) => (
                <li
                  key={item}
                  className="skill-chip border border-line px-2 py-1 font-mono text-xs text-ink"
                  data-skill=""
                  style={
                    {
                      "--i": String((starts[index] ?? 0) + itemIndex),
                    } as CSSProperties
                  }
                >
                  <span className="skill-plus" aria-hidden="true">
                    +{" "}
                  </span>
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
