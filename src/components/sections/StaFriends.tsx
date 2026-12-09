import type { Project } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Screenshot } from "@/components/ui/Screenshot";
import { Section } from "@/components/ui/Section";

export function StaFriends({ project }: { project: Project }) {
  const cover = project.images[0];
  const rest = project.images.slice(1);

  return (
    <Section
      id="sta-friends-case-study"
      title="STA Friends"
      kicker="feature.sta_friends"
    >
      <div className="grid items-start gap-10 md:grid-cols-[1fr_auto]">
        <div>
          {project.client ? (
            <p className="text-sm text-muted">
              {project.summary} Client: {project.client}.
            </p>
          ) : (
            <p className="text-sm text-muted">{project.summary}</p>
          )}
          <p className="mt-4 max-w-prose text-base leading-7 text-ink">
            {project.roleDetail ?? project.role}
          </p>
          {project.outcome ? (
            <p className="mt-6 font-display text-2xl font-semibold text-accent">
              {project.outcome}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <ButtonLink
                key={link.href}
                href={link.href}
                variant="secondary"
                external
              >
                {link.label}
              </ButtonLink>
            ))}
            <ButtonLink
              href={`/projects/${project.slug}`}
              variant="ghost"
              data-case-study={project.slug}
            >
              Full case study
            </ButtonLink>
          </div>
        </div>
        {cover ? (
          <div className="justify-self-center">
            <Screenshot image={cover} title={project.title} />
          </div>
        ) : null}
      </div>
      {rest.length > 0 ? (
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {rest.map((image) => (
            <li key={image.src}>
              <Screenshot image={image} title={project.title} compact />
            </li>
          ))}
        </ul>
      ) : null}
    </Section>
  );
}
