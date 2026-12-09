import { education } from "@/content/education";
import { activities, experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import type {
  Activity,
  Education,
  Experience,
  Profile,
  Project,
  ProjectGroup,
  ProjectGroupId,
  SkillGroup,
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
    projects: projects.filter((project) => project.group === group.id),
  }));
}

export function getFeaturedCaseStudy(): Project {
  const project = getProject("sta-friends");
  if (!project) {
    throw new Error("Missing sta-friends project in content.");
  }
  return project;
}

export function getExperience(): Experience[] {
  return experience;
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
