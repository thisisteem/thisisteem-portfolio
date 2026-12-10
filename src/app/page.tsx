import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { StaFriends } from "@/components/sections/StaFriends";
import { CaseStudyDialog } from "@/features/case-study/CaseStudyDialog";
import { MotionRoot } from "@/features/motion/MotionRoot";
import {
  getActivities,
  getExperience,
  getProfile,
  getProjectGroups,
  getProjects,
  getSkills,
  getStaFriendsStory,
} from "@/lib/content";

export default function Home() {
  const profile = getProfile();
  const groups = getProjectGroups();
  const projects = getProjects();
  const featuredStory = getStaFriendsStory();
  const experience = getExperience();
  const activities = getActivities();
  const skills = getSkills();

  return (
    <main id="main" tabIndex={-1}>
      <Hero profile={profile} />
      <StaFriends project={featuredStory.project} steps={featuredStory.steps} />
      <Projects groups={groups} />
      <Experience roles={experience} activities={activities} />
      <Skills groups={skills} />
      <Contact profile={profile} />
      <CaseStudyDialog projects={projects} />
      <MotionRoot />
    </main>
  );
}
