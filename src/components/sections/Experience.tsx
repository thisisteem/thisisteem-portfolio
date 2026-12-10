import type { CSSProperties } from "react";
import { RotateCw } from "lucide-react";
import type { Activity, Experience as ExperienceRole } from "@/content/types";
import { Section } from "@/components/ui/Section";
import { getPipelineLogs } from "@/lib/content";
import {
  PIPELINE_HEADER_COMPLETE,
  PIPELINE_HEADER_IDLE,
  PIPELINE_HEADER_RUNNING,
} from "@/lib/pipeline-copy";

export function Experience({
  roles,
  activities,
}: {
  roles: ExperienceRole[];
  activities: Activity[];
}) {
  return (
    <Section
      id="experience"
      title="Experience"
      kicker="ci.pipeline"
      teaser={{ label: "Skills", title: "Skills" }}
    >
      <div
        className="pipeline-run"
        data-pipeline=""
        data-pipeline-complete-text={PIPELINE_HEADER_COMPLETE}
        data-pipeline-running-text={PIPELINE_HEADER_RUNNING}
        data-pipeline-idle-text={PIPELINE_HEADER_IDLE}
      >
        <header className="pipeline-run-header font-mono text-xs text-ink">
          <span>career.yml</span>
          <span aria-hidden="true"> · </span>
          <span className="pipeline-header-status" data-pipeline-header="">
            <span data-pipeline-header-idle="">{PIPELINE_HEADER_IDLE}</span>
            <span data-pipeline-header-running="">
              {PIPELINE_HEADER_RUNNING}
            </span>
            <span data-pipeline-header-complete="">
              {PIPELINE_HEADER_COMPLETE}
            </span>
          </span>
          <button
            type="button"
            className="pipeline-rerun hud-btn tap no-print"
            data-pipeline-rerun=""
            aria-label="Re-run pipeline"
            aria-disabled="true"
          >
            <RotateCw className="size-4" aria-hidden="true" />
            <span className="pipeline-rerun-label">Re-run pipeline</span>
          </button>
        </header>
        <ol className="pipeline">
          {roles.map((role, index) => {
            const logs = getPipelineLogs(role);
            return (
              <li
                key={role.org}
                data-stage={String(index)}
                className="pipeline-stage"
                data-widget="Job"
                data-widget-path={`Scaffold › Column › Pipeline › ${role.org}`}
              >
                <div className="pipeline-rail" aria-hidden>
                  <span className="pipeline-line pipeline-line--before" />
                  <span className="pipeline-node is-queued" />
                  <span className="pipeline-line pipeline-line--after" />
                </div>
                <article className="pipeline-role-card widget-outline elev-1 p-4 md:p-5">
                  <h3 className="font-display text-lg font-semibold text-balance text-ink md:text-xl">
                    {role.org}
                  </h3>
                  <p className="mt-1 text-sm text-ink">
                    {role.stage ?? role.role}
                  </p>
                  {role.period && role.stage !== role.period ? (
                    <p className="mt-1 font-mono text-xs text-ink">
                      {role.period}
                    </p>
                  ) : null}
                  <p className="pipeline-state mt-2 font-mono text-xs text-ink" />
                  <p className="pipeline-summary mt-3 max-w-prose text-sm leading-6 text-ink">
                    {role.summary}
                  </p>
                  {logs.length > 0 ? (
                    <ul className="pipeline-log" aria-hidden="true">
                      {logs.map((line, lineIndex) => (
                        <li
                          key={line}
                          className="pipeline-log-line"
                          style={{ "--i": String(lineIndex) } as CSSProperties}
                        >
                          {line}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </li>
            );
          })}
        </ol>
        <div className="pipeline-passed" role="status">
          ✓ All checks passed
        </div>
      </div>

      {activities.length > 0 ? (
        <div className="mt-12">
          <h3 className="font-mono text-xs text-muted">Activities</h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {activities.map((activity) => (
              <li
                key={activity.title}
                className="elev-1 border border-line bg-card p-4"
              >
                <h4 className="font-display text-base font-semibold text-ink">
                  {activity.title}
                </h4>
                <ul className="mt-2 list-disc pl-5 text-sm leading-6 text-muted">
                  {activity.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
