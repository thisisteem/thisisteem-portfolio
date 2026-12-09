import Image from "next/image";
import type { Project } from "@/content/types";
import { Section } from "@/components/ui/Section";

export function StaFriends({ project }: { project: Project }) {
  return (
    <Section id="sta-friends-case-study" title="STA Friends case study">
      <p className="text-sm leading-6 text-muted">
        {[project.role, project.stack.join(", "), project.outcome]
          .filter(Boolean)
          .join(" · ")}
      </p>
      <p className="mt-4 max-w-3xl text-base leading-7 text-ink">
        {project.problem}
      </p>
      {project.outcome ? (
        <p className="mt-4 text-base text-accent">{project.outcome}</p>
      ) : null}
      <ul className="mt-8 flex gap-4 overflow-x-auto">
        {project.images.map((image) => (
          <li key={image.src} className="shrink-0">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="h-80 w-auto bg-navy-mid object-contain"
            />
            {image.promo ? (
              <p className="mt-2 text-xs text-muted">Store promo</p>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
