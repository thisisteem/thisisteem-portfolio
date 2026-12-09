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
      kicker="feature.sta_friends"
    >
      {project.client ? (
        <p className="max-w-prose text-sm text-muted">
          {project.summary} Client: {project.client}.
        </p>
      ) : (
        <p className="max-w-prose text-sm text-muted">{project.summary}</p>
      )}

      <StaFriendsStory
        images={steps.map((step) => step.image)}
        stepTitles={steps.map((step) => step.title)}
      >
        {steps.map((step, index) => (
          <li
            key={step.id}
            id={`sta-step-${index + 1}`}
            data-sta-step={String(index)}
            className="sta-step"
          >
            <figure className="sta-step-figure">
              <StaPhoneFrame>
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
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(steps.length).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                {step.title}
              </h3>
              <p className="mt-4 max-w-prose text-base leading-7 text-ink">
                {step.body}
              </p>
              {step.showStoreLinks ? (
                <div className="mt-6 flex flex-wrap gap-3">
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
            </div>
          </li>
        ))}
      </StaFriendsStory>

      <div className="mt-10">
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
