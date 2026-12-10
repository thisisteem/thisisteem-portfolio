import Image from "next/image";
import type { Project, StaFriendsStoryStep } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { StaFriendsStory } from "@/features/sta-friends/StaFriendsStory";
import { StaPhoneFrame } from "@/features/sta-friends/StaPhoneFrame";

export function StaFriends({
  project,
  steps,
}: {
  project: Project;
  steps: StaFriendsStoryStep[];
}) {
  return (
    <Section
      id="sta-friends-case-study"
      title="STA Friends"
      kicker="Featured case study"
      teaser={{ label: "Selected projects", title: "Selected projects" }}
    >
      <p className="max-w-prose text-sm text-muted">
        {project.summary}
        {project.client ? ` · ${project.client}` : null}
      </p>

      <StaFriendsStory
        images={steps.map((step) => step.image)}
        stepTitles={steps.map((step) => step.title)}
        downloadsLabel={project.outcome}
      >
        {steps.map((step, index) => (
          <li
            key={step.id}
            id={`sta-step-${index + 1}`}
            data-sta-step={String(index)}
            className="sta-step"
          >
            <div className="sta-step-layout">
              <figure className="sta-step-figure">
                <StaPhoneFrame downloads={index === 0}>
                  <Image
                    src={step.image.src}
                    alt={step.image.alt}
                    width={step.image.width}
                    height={step.image.height}
                    sizes="(min-width: 1024px) 252px, min(220px, 62vw)"
                    className="sta-phone-img"
                  />
                </StaPhoneFrame>
                <figcaption className="sta-promo-label">Store promo</figcaption>
              </figure>
              <div className="sta-step-copy">
                <p className="font-mono text-xs text-accent">
                  {index + 1}. {step.title}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-prose text-base leading-7 text-ink">
                  {step.body}
                </p>
              </div>
            </div>
          </li>
        ))}
      </StaFriendsStory>

      {project.links.length > 0 ? (
        <div className="mt-8 flex flex-wrap gap-3">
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
        </div>
      ) : null}

      <div className="mt-6">
        <ButtonLink
          href={`/projects/${project.slug}`}
          variant="ghost"
          data-case-study={project.slug}
        >
          Full case study
        </ButtonLink>
      </div>
    </Section>
  );
}
