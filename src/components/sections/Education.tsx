import type { Education as EducationRecord } from "@/content/types";
import { Section } from "@/components/ui/Section";

export function Education({ education }: { education: EducationRecord }) {
  return (
    <Section id="education" title="Education" kicker="edu.kku">
      <article className="widget-outline max-w-xl bg-navy-raised p-5">
        <h3 className="font-display text-xl font-semibold text-ink">
          {education.school}
        </h3>
        <p className="mt-2 text-base text-ink">{education.degree}</p>
        <p className="mt-2 font-mono text-sm text-muted">
          {education.honors} · GPA {education.gpa}
        </p>
      </article>
    </Section>
  );
}
