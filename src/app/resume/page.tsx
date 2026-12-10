import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Surface } from "@/components/ui/Surface";
import {
  getActivities,
  getEducation,
  getFeaturedCaseStudy,
  getProfile,
  getProjectGroups,
  getResumeExperience,
  getSkills,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Quick view",
  description: "Resume-style summary of Chakphet Phachanawan.",
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  const profile = getProfile();
  const experience = getResumeExperience();
  const skills = getSkills();
  const education = getEducation();
  const groups = getProjectGroups();
  const featured = getFeaturedCaseStudy();
  const activities = getActivities();

  return (
    <main id="main" tabIndex={-1} className="print-page py-12 md:pt-6 md:pb-16">
      <Container className="max-w-3xl">
        <Surface className="page-top-surface">
          <p className="no-print font-mono text-xs text-accent">
            resume.quick_view
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink md:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-2 text-accent">{profile.role}</p>
          <p className="mt-4 max-w-prose text-base leading-7 text-ink">
            {profile.pitch}
          </p>
          <p className="mt-3 font-mono text-sm text-muted">
            {profile.location}
          </p>
          <p className="mt-1 font-mono text-sm text-muted">
            {profile.availability}
          </p>
          <div className="no-print mt-6 flex flex-wrap gap-3">
            <ButtonLink href={profile.cv.href} variant="primary" download>
              {profile.cv.label}
            </ButtonLink>
            <ButtonLink href="/" variant="ghost">
              Full site
            </ButtonLink>
          </div>
          <p className="mt-6 font-mono text-sm text-ink">
            <a href={`mailto:${profile.email}`} className="hover:text-accent">
              {profile.email}
            </a>
            {" · "}
            <a
              href={profile.linkedin.href}
              className="hover:text-accent"
              target="_blank"
              rel="noopener noreferrer"
            >
              {profile.linkedin.label}
            </a>
            {" · "}
            <a
              href={profile.github.href}
              className="hover:text-accent"
              target="_blank"
              rel="noopener noreferrer"
            >
              {profile.github.label}
            </a>
          </p>

          <section className="mt-12" aria-labelledby="resume-experience">
            <h2
              id="resume-experience"
              className="font-display text-xl font-semibold text-ink"
            >
              Experience
            </h2>
            <ol className="mt-4 grid gap-6">
              {experience.map((role) => (
                <li key={role.org}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-ink">{role.org}</h3>
                    {role.period ? (
                      <p className="font-mono text-xs text-muted">
                        {role.period}
                      </p>
                    ) : null}
                  </div>
                  <p className="text-sm text-accent">{role.role}</p>
                  {role.nda ? (
                    <p className="mt-1 font-mono text-xs text-muted">
                      NDA — text only
                    </p>
                  ) : null}
                  <p className="mt-2 text-sm leading-6 text-ink">
                    {role.summary}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-12" aria-labelledby="resume-education">
            <h2
              id="resume-education"
              className="font-display text-xl font-semibold text-ink"
            >
              Education
            </h2>
            <p className="mt-4 font-semibold text-ink">{education.school}</p>
            <p className="text-sm text-ink">{education.degree}</p>
            <p className="mt-1 font-mono text-xs text-muted">
              {education.honors} · GPA {education.gpa}
            </p>
          </section>

          <section className="mt-12" aria-labelledby="resume-skills">
            <h2
              id="resume-skills"
              className="font-display text-xl font-semibold text-ink"
            >
              Skills
            </h2>
            <dl className="mt-4 grid gap-3">
              {skills.map((group) => (
                <div key={group.category}>
                  <dt className="font-mono text-xs text-muted">
                    {group.category}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-ink">
                    {group.items.join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-12" aria-labelledby="resume-projects">
            <h2
              id="resume-projects"
              className="font-display text-xl font-semibold text-ink"
            >
              Projects
            </h2>
            <p className="mt-4 text-sm leading-6">
              <Link
                href={`/projects/${featured.slug}`}
                className="font-semibold text-ink hover:text-accent"
              >
                Featured: {featured.title}
              </Link>
              <span className="text-muted">
                {" — "}
                {featured.summary}
              </span>
            </p>
            {groups.map((group) => (
              <div key={group.id} className="mt-4">
                <h3 className="font-mono text-xs text-muted">{group.title}</h3>
                <ul className="mt-2 grid gap-2">
                  {group.projects.map((project) => (
                    <li key={project.slug} className="text-sm leading-6">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="font-semibold text-ink hover:text-accent"
                      >
                        {project.title}
                      </Link>
                      <span className="text-muted">
                        {" — "}
                        {project.summary}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="mt-12" aria-labelledby="resume-activities">
            <h2
              id="resume-activities"
              className="font-display text-xl font-semibold text-ink"
            >
              Activities
            </h2>
            <ul className="mt-4 grid gap-3">
              {activities.map((activity) => (
                <li key={activity.title} className="text-sm leading-6">
                  <p className="font-semibold text-ink">{activity.title}</p>
                  <ul className="mt-1 list-disc pl-5 text-muted">
                    {activity.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
        </Surface>
      </Container>
    </main>
  );
}
