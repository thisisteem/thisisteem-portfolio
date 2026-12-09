import { Activities } from "@/components/sections/Activities";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { StaFriends } from "@/components/sections/StaFriends";
import { CaseStudyDialog } from "@/features/case-study/CaseStudyDialog";
import { EggLayer } from "@/features/easter-eggs/EggLayer";
import { MotionRoot } from "@/features/motion/MotionRoot";
import {
  getActivities,
  getEducation,
  getEggFacts,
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
  const education = getEducation();

  return (
    <main id="main" tabIndex={-1}>
      <Hero profile={profile} />
      <Projects groups={groups} />
      <StaFriends project={featuredStory.project} steps={featuredStory.steps} />
      <Experience roles={experience} />
      <Skills groups={skills} />
      <Education education={education} />
      <Activities activities={activities} />
      <Contact profile={profile} />
      <CaseStudyDialog projects={projects} />
      <MotionRoot />
      <EggLayer facts={getEggFacts()} />
    </main>
  );
}
