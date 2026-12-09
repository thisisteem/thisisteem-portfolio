import type { Experience as ExperienceRole } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { clsx } from "clsx";

export function Experience({ roles }: { roles: ExperienceRole[] }) {
  return (
    <Section id="experience" title="Experience" kicker="ci.pipeline">
      <ol className="grid gap-0">
        {roles.map((role, index) => (
          <li key={role.org} className="grid grid-cols-[auto_1fr] gap-4">
            <div className="flex flex-col items-center">
              <span
                className={clsx(
                  "flex size-8 items-center justify-center border-2",
                  role.status === "running"
                    ? "border-accent"
                    : "border-accent bg-accent",
                )}
                aria-hidden
              >
                <span
                  className={clsx(
                    "size-2.5",
                    role.status === "running" ? "bg-accent" : "bg-on-accent",
                  )}
                />
              </span>
              {index < roles.length - 1 ? (
                <span className="w-px flex-1 bg-line" aria-hidden />
              ) : null}
            </div>
            <article className="widget-outline mb-8 bg-navy-raised p-4 md:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {role.org}
                </h3>
                {role.period ? (
                  <p className="font-mono text-xs text-muted">{role.period}</p>
                ) : null}
              </div>
              <p className="mt-1 text-sm text-accent">{role.role}</p>
              <p className="mt-2 font-mono text-xs text-muted">
                job: {role.job}
                {" · "}
                {role.status}
                {role.nda ? " · NDA — text only" : null}
              </p>
              <p className="mt-3 max-w-prose text-base leading-7 text-ink">
                {role.summary}
              </p>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
