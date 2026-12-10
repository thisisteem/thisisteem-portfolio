import type { CSSProperties } from "react";
import type { Project, StaFriendsStoryStep } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Surface } from "@/components/ui/Surface";
import { Teaser } from "@/components/ui/Teaser";
import { StaFriendsStory } from "@/features/sta-friends/StaFriendsStory";

export function StaFriends({
  project,
  steps,
}: {
  project: Project;
  steps: StaFriendsStoryStep[];
}) {
  const headingId = "sta-friends-case-study-heading";

  return (
    <section
      id="sta-friends-case-study"
      data-journey="sta-friends-case-study"
      data-widget="Column"
      data-widget-path={`Scaffold › Column › ${project.title}`}
      aria-labelledby={headingId}
      className="scroll-mt-8 py-8 md:py-12"
    >
      <Container>
        <Surface>
          <div
            className="sta-featured-track"
            style={
              {
                "--sta-screen-count": String(steps.length),
              } as CSSProperties
            }
          >
            <div className="sta-featured-cluster">
              <div className="sta-featured-copy">
                <p className="font-mono text-xs text-accent">
                  Featured case study
                </p>
                <h2
                  id={headingId}
                  className="reload-heading mt-2 font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl"
                  data-widget="Text"
                  data-widget-path="Scaffold › Column › Text"
                >
                  {project.title}
                </h2>
                <p className="mt-3 max-w-prose text-sm leading-6 text-muted">
                  {project.summary}
                  {project.client ? ` · ${project.client}` : null}
                </p>
                <dl className="sta-facts">
                  <div>
                    <dt>Role</dt>
                    <dd>{project.role}</dd>
                  </div>
                  <div>
                    <dt>Stack</dt>
                    <dd>{project.keyStack.join(", ")}</dd>
                  </div>
                  {project.outcome ? (
                    <div>
                      <dt>Downloads</dt>
                      <dd>{project.outcome}</dd>
                    </div>
                  ) : null}
                </dl>
                <div className="sta-featured-actions">
                  {project.links.map((link, index) => (
                    <ButtonLink
                      key={link.href}
                      href={link.href}
                      variant={index === 0 ? "primary" : "secondary"}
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
              <StaFriendsStory steps={steps} storeLinks={project.links} />
            </div>
          </div>
          <Teaser label="Selected projects" title="Selected projects" />
        </Surface>
      </Container>
    </section>
  );
}
