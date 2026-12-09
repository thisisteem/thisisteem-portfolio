import type { Activity } from "@/content/types";
import { Section } from "@/components/ui/Section";

export function Activities({ activities }: { activities: Activity[] }) {
  return (
    <Section id="activities" title="Activities" kicker="log.activities">
      <ul className="grid gap-4 md:grid-cols-2">
        {activities.map((activity) => (
          <li key={activity.title} className="border border-line p-4">
            <h3 className="font-display text-base font-semibold text-ink">
              {activity.title}
            </h3>
            <ul className="mt-2 list-disc pl-5 text-sm leading-6 text-muted">
              {activity.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
