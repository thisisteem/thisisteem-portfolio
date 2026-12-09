import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { StaFriends } from "@/components/sections/StaFriends";
import {
  getActivities,
  getExperience,
  getFeaturedCaseStudy,
  getProfile,
  getProjects,
  getSkills,
} from "@/lib/content";

export default function Home() {
  const profile = getProfile();
  const projects = getProjects();
  const featured = getFeaturedCaseStudy();
  const experience = getExperience();
  const activities = getActivities();
  const skills = getSkills();

  return (
    <main id="main">
      <Hero profile={profile} />
      <Projects projects={projects} />
      <StaFriends project={featured} />
      <Experience roles={experience} activities={activities} />
      <Skills groups={skills} />
      <Contact profile={profile} />
    </main>
  );
}
