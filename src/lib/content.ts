import { education } from "@/content/education";
import { activities, experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { staFriendsSteps } from "@/content/sta-friends";
import type {
  Activity,
  Education,
  EggFacts,
  Experience,
  Profile,
  Project,
  ProjectGroup,
  ProjectGroupId,
  SkillGroup,
  StaFriendsStoryStep,
} from "@/content/types";

const GROUP_ORDER: { id: ProjectGroupId; title: string; compact: boolean }[] = [
  { id: "work", title: "Work", compact: false },
  { id: "freelance", title: "Freelance", compact: false },
  { id: "internship", title: "Internship", compact: false },
  { id: "university", title: "University", compact: true },
];

export function getProfile(): Profile {
  return profile;
}

export function getProjects(): Project[] {
  return projects;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectGroups(): ProjectGroup[] {
  return GROUP_ORDER.map((group) => ({
    ...group,
    projects: projects.filter(
      (project) => project.group === group.id && !project.featured,
    ),
  }));
}

export function getFeaturedCaseStudy(): Project {
  const project = getProject("sta-friends");
  if (!project) {
    throw new Error("Missing sta-friends project in content.");
  }
  return project;
}

export function getStaFriendsStory(): {
  project: Project;
  steps: StaFriendsStoryStep[];
} {
  const project = getFeaturedCaseStudy();
  const steps = staFriendsSteps.map((step) => {
    const image = project.images[step.imageIndex];
    if (!image) {
      throw new Error(
        `STA Friends story step "${step.id}" is missing image ${step.imageIndex}.`,
      );
    }
    return {
      id: step.id,
      title: step.title,
      body: step.body,
      image,
      showStoreLinks: step.showStoreLinks,
    };
  });
  return { project, steps };
}

export function getExperience(): Experience[] {
  return experience;
}

export function getResumeExperience(): Experience[] {
  return [...experience].reverse();
}

export function getActivities(): Activity[] {
  return activities;
}

export function getSkills(): SkillGroup[] {
  return skills;
}

export function getEducation(): Education {
  return education;
}

export function getProjectCardLine(project: Project): string {
  const parts = [project.role, project.keyStack.join(", ")];
  if (project.outcome) {
    parts.push(project.outcome);
  }
  return parts.join(" · ");
}

export function getProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}

export function getEggFacts(): EggFacts {
  return {
    name: profile.name,
    givenName: profile.givenName,
    role: profile.role,
    pitch: profile.pitch,
    location: profile.location,
    email: profile.email,
    availability: profile.availability,
    releaseLine: profile.releaseLine,
    linkedin: profile.linkedin.href,
    github: profile.github.href,
    cvHref: profile.cv.href,
    cvLabel: profile.cv.label,
    education,
    projects: projects.map((project) => ({
      title: project.title,
      role: project.role,
      summary: project.summary,
      outcome: project.outcome,
      keyStack: project.keyStack,
    })),
    experience: experience.map((role) => ({
      org: role.org,
      role: role.role,
      period: role.period,
      summary: role.summary,
      nda: role.nda,
      status: role.status,
    })),
    skills,
  };
}
