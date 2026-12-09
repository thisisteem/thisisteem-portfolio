import { activities, experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import type {
  Activity,
  Experience,
  Profile,
  Project,
  SkillGroup,
} from "@/content/types";

export function getProfile(): Profile {
  return profile;
}

export function getProjects(): Project[] {
  return projects;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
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
