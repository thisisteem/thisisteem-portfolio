import type { CSSProperties } from "react";
import type { ProjectGroup } from "@/content/types";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Section } from "@/components/ui/Section";

function Group({
  group,
  className,
  cardClassName,
}: {
  group: ProjectGroup;
  className?: string;
  cardClassName?: string;
}) {
  return (
    <div className={className}>
      {group.id !== "work" ? (
        <h3 className="font-mono text-xs text-muted">{group.title}</h3>
      ) : null}
      <ul
        className={
          cardClassName ??
          (group.id === "work" ? "grid gap-4" : "mt-4 grid gap-4")
        }
      >
        {group.projects.map((project) => (
          <li
            key={project.slug}
            className="min-w-0"
            style={
              {
                "--stagger": String(
                  group.projects.findIndex(
                    (item) => item.slug === project.slug,
                  ),
                ),
              } as CSSProperties
            }
          >
            <ProjectCard
              project={project}
              compact={group.compact}
              morphTarget={project.slug === "lightremit"}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Projects({ groups }: { groups: ProjectGroup[] }) {
  const work = groups.find((group) => group.id === "work");
  const freelance = groups.find((group) => group.id === "freelance");
  const internship = groups.find((group) => group.id === "internship");
  const university = groups.find((group) => group.id === "university");

  return (
    <Section
      id="projects"
      title="Selected projects"
      teaser={{ label: "Experience", title: "Experience" }}
    >
      <div className="grid gap-12">
        {work ? (
          <Group
            group={work}
            cardClassName="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
          />
        ) : null}
        {freelance && internship ? (
          <div className="grid gap-8 md:grid-cols-2">
            <Group group={freelance} />
            <Group group={internship} />
          </div>
        ) : null}
        {university ? (
          <Group
            group={university}
            cardClassName="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          />
        ) : null}
      </div>
    </Section>
  );
}
