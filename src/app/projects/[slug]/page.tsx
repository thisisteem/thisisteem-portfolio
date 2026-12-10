import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyBody } from "@/components/projects/CaseStudyBody";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Surface } from "@/components/ui/Surface";
import { getProfile, getProject, getProjectSlugs } from "@/lib/content";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return { title: "Case study" };
  }
  const profile = getProfile();
  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — ${profile.name}`,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    notFound();
  }

  return (
    <main id="main" tabIndex={-1} className="py-12 md:pt-6 md:pb-16">
      <Container className="max-w-3xl">
        <Surface className="page-top-surface">
          <ButtonLink href="/#projects" variant="ghost">
            All work
          </ButtonLink>
          <div className="mt-8">
            <CaseStudyBody
              project={project}
              headingId="case-study-page-title"
              headingLevel="h1"
            />
          </div>
        </Surface>
      </Container>
    </main>
  );
}
