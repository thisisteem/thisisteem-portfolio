import type { ProjectGroup } from "@/content/types";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Section } from "@/components/ui/Section";
import { clsx } from "clsx";

export function Projects({ groups }: { groups: ProjectGroup[] }) {
  return (
    <Section id="projects" title="Selected projects" kicker="lib.projects">
      <div className="grid gap-12">
        {groups.map((group) => (
          <div key={group.id}>
            <h3 className="font-mono text-xs text-muted">{group.title}</h3>
            <ul
              className={clsx(
                "mt-4 grid gap-4",
                group.compact
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  : "grid-cols-1 md:grid-cols-2",
              )}
            >
              {group.projects.map((project) => (
                <li key={project.slug} className="min-w-0">
                  <ProjectCard project={project} compact={group.compact} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
