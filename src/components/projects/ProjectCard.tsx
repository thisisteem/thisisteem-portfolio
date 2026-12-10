import Link from "next/link";
import { clsx } from "clsx";
import type { Project } from "@/content/types";
import { Screenshot } from "@/components/ui/Screenshot";
import { getProjectCardLine } from "@/lib/content";

export function ProjectCard({
  project,
  compact = false,
  morphTarget = false,
}: {
  project: Project;
  compact?: boolean;
  morphTarget?: boolean;
}) {
  const href = `/projects/${project.slug}`;
  const cover = project.images[0];
  const line = getProjectCardLine(project);
  const textOnly = !cover;

  if (compact) {
    return (
      <article
        id={project.slug}
        data-inspect="Card"
        data-widget="ProjectCard"
        data-widget-path={`Scaffold › Column › ProjectCard › ${project.title}`}
        className="project-card widget-outline elev-2 scroll-mt-8 p-3"
      >
        <Link
          href={href}
          data-case-study={project.slug}
          className="tap grid cursor-pointer grid-cols-[auto_1fr] items-center gap-3 text-left hover:text-accent"
        >
          {cover ? (
            <Screenshot
              image={cover}
              title={project.title}
              compact
              className="w-[88px] shrink-0"
            />
          ) : null}
          <div className="min-w-0">
            <h4 className="font-display text-base font-semibold text-ink">
              {project.title}
            </h4>
            <p className="mt-1 font-mono text-xs leading-5 text-muted">
              {line}
            </p>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article
      id={project.slug}
      data-inspect="Card"
      data-widget="ProjectCard"
      data-widget-path={`Scaffold › Column › ProjectCard › ${project.title}`}
      className={clsx(
        "project-card widget-outline elev-2 h-full scroll-mt-8 p-4 md:p-5",
        textOnly && "project-card--text",
      )}
    >
      <Link
        href={href}
        data-case-study={project.slug}
        className="flex h-full cursor-pointer flex-col text-left"
      >
        {cover ? (
          <div
            className="project-shot mb-4"
            data-morph-thumb={morphTarget ? "" : undefined}
          >
            <Screenshot image={cover} title={project.title} />
          </div>
        ) : null}
        <h3 className="font-display text-xl font-semibold text-ink">
          {project.title}
        </h3>
        <p className="mt-2 font-mono text-xs leading-5 text-muted">{line}</p>
        {project.period ? (
          <p className="mt-2 font-mono text-xs text-muted">{project.period}</p>
        ) : null}
        <p className="mt-3 max-w-prose text-sm leading-6 text-ink">
          {project.summary}
        </p>
        {textOnly && project.scope && project.scope.length > 0 ? (
          <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5 text-sm leading-6 text-ink">
            {project.scope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        <span className="mt-auto inline-flex min-h-11 items-center pt-4 text-sm text-accent">
          Open case study
        </span>
      </Link>
    </article>
  );
}
