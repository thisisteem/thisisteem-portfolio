import type { Project } from "@/content/types";
import { Screenshot } from "@/components/ui/Screenshot";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function CaseStudyBody({
  project,
  headingId,
  headingLevel = "h2",
}: {
  project: Project;
  headingId: string;
  headingLevel?: "h1" | "h2";
}) {
  const Heading = headingLevel;
  const Subheading = headingLevel === "h1" ? "h2" : "h3";

  return (
    <div className="grid gap-6">
      <div>
        <p className="font-mono text-xs text-accent">case.{project.slug}</p>
        <Heading
          id={headingId}
          className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl"
        >
          {project.title}
        </Heading>
        <p className="mt-2 text-sm leading-6 text-muted">
          {project.role}
          {project.client ? ` · ${project.client}` : null}
        </p>
        {project.period ? (
          <p className="mt-1 font-mono text-xs text-muted">{project.period}</p>
        ) : null}
      </div>

      <div>
        <Subheading className="font-mono text-xs text-accent">
          Problem
        </Subheading>
        <p className="mt-2 max-w-prose text-base leading-7 text-ink">
          {project.problem}
        </p>
      </div>

      <div>
        <Subheading className="font-mono text-xs text-accent">Role</Subheading>
        <p className="mt-2 max-w-prose text-base leading-7 text-ink">
          {project.roleDetail ?? project.role}
        </p>
      </div>

      {project.nda ? (
        <p className="font-mono text-xs text-muted">
          NDA — text only, no screens
        </p>
      ) : null}

      {project.scope && project.scope.length > 0 ? (
        <div>
          <Subheading className="font-mono text-xs text-accent">
            Scope
          </Subheading>
          <ul className="mt-2 max-w-prose list-disc space-y-1 pl-5 text-base leading-7 text-ink">
            {project.scope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {project.features && project.features.length > 0 ? (
        <div>
          <Subheading className="font-mono text-xs text-accent">
            Features
          </Subheading>
          <ul className="mt-2 flex max-w-prose flex-wrap gap-2">
            {project.features.map((item) => (
              <li
                key={item}
                className="border border-line px-2 py-1 font-mono text-xs text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div>
        <Subheading className="font-mono text-xs text-accent">Stack</Subheading>
        <p className="mt-2 max-w-prose text-sm leading-6 text-ink">
          {project.stack.join(", ")}
        </p>
      </div>

      {project.outcome ? (
        <div>
          <Subheading className="font-mono text-xs text-accent">
            Outcome
          </Subheading>
          <p className="mt-2 text-base text-ink">{project.outcome}</p>
        </div>
      ) : null}

      {project.links.length > 0 ? (
        <div className="flex flex-wrap gap-3">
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
        </div>
      ) : null}

      {project.images.length > 0 ? (
        <div>
          <Subheading className="font-mono text-xs text-accent">
            Screens
          </Subheading>
          <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {project.images.map((image) => (
              <li key={image.src}>
                <Screenshot image={image} title={project.title} detail />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
