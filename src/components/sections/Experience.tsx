import type { Activity, Experience as ExperienceRole } from "@/content/types";
import { Section } from "@/components/ui/Section";

export function Experience({
  roles,
  activities,
}: {
  roles: ExperienceRole[];
  activities: Activity[];
}) {
  return (
    <Section id="experience" title="Experience">
      <ol className="grid gap-6">
        {roles.map((role) => (
          <li key={role.org} className="border-l-2 border-accent pl-4">
            <h3 className="font-display text-xl font-semibold text-ink">
              {role.role}
            </h3>
            <p className="mt-1 text-sm text-accent">{role.org}</p>
            {role.period ? (
              <p className="mt-1 text-sm text-muted">{role.period}</p>
            ) : null}
            {role.nda ? (
              <p className="mt-1 text-xs text-muted">NDA — text only</p>
            ) : null}
            <p className="mt-3 max-w-3xl text-base leading-7 text-ink">
              {role.summary}
            </p>
          </li>
        ))}
      </ol>
      <h3 className="mt-12 font-display text-2xl font-semibold text-ink">
        Activities
      </h3>
      <ul className="mt-6 grid gap-6">
        {activities.map((activity) => (
          <li key={activity.title}>
            <p className="font-semibold text-ink">{activity.title}</p>
            <ul className="mt-2 list-disc pl-6 text-sm leading-6 text-muted">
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
