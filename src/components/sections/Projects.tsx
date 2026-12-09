import Image from "next/image";
import type { Project } from "@/content/types";
import { Section } from "@/components/ui/Section";

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <Section id="projects" title="Projects">
      <ul className="grid gap-8">
        {projects.map((project) => (
          <li
            key={project.slug}
            id={project.slug}
            className="border border-line bg-navy-raised p-4 md:p-6"
          >
            <h3 className="font-display text-2xl font-semibold text-ink">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              {[project.role, project.stack.join(", "), project.outcome]
                .filter(Boolean)
                .join(" · ")}
            </p>
            {project.period ? (
              <p className="mt-2 text-sm text-muted">{project.period}</p>
            ) : null}
            <p className="mt-4 max-w-3xl text-base leading-7 text-ink">
              {project.problem}
            </p>
            {project.images.length > 0 ? (
              <ul className="mt-6 flex gap-4 overflow-x-auto">
                {project.images.map((image) => (
                  <li key={image.src} className="shrink-0">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      className="h-48 w-auto bg-navy-mid object-contain"
                    />
                    {image.promo ? (
                      <p className="mt-2 text-xs text-muted">Store promo</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
