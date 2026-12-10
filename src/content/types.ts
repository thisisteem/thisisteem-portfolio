export type ProjectLink = {
  label: string;
  href: string;
};

export type DeviceChrome = "phone" | "browser" | "plain";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  promo: boolean;
  chrome: DeviceChrome;
};

export type ProjectGroupId = "work" | "freelance" | "internship" | "university";

export type Project = {
  slug: string;
  title: string;
  group: ProjectGroupId;
  role: string;
  roleDetail?: string;
  period?: string;
  client?: string;
  summary: string;
  problem: string;
  outcome?: string;
  keyStack: string[];
  stack: string[];
  scope?: string[];
  features?: string[];
  links: ProjectLink[];
  images: ProjectImage[];
  nda: boolean;
  featured?: boolean;
};

export type ProfileCta = {
  href: string;
  label: string;
  kind: "primary" | "secondary" | "ghost";
};

export type ProfileLink = {
  href: string;
  label: string;
};

export type Profile = {
  name: string;
  givenName: string;
  familyName: string;
  role: string;
  pitch: string;
  location: string;
  email: string;
  availability: string;
  releaseLine: string;
  linkedin: ProfileLink;
  github: ProfileLink;
  photo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  cv: {
    href: string;
    label: string;
  };
  ctas: ProfileCta[];
};

export type ExperienceStatus = "running" | "passed";

export type Experience = {
  org: string;
  role: string;
  period?: string;
  stage?: string;
  summary: string;
  nda: boolean;
  job: string;
  status: ExperienceStatus;
};

export type Activity = {
  title: string;
  items: string[];
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Education = {
  school: string;
  degree: string;
  honors: string;
  gpa: string;
};

export type ProjectGroup = {
  id: ProjectGroupId;
  title: string;
  compact: boolean;
  projects: Project[];
};

export type StaFriendsStoryStep = {
  id: string;
  title: string;
  body: string;
  image: ProjectImage;
  showStoreLinks: boolean;
};

export type EggProject = {
  title: string;
  role: string;
  summary: string;
  outcome?: string;
  keyStack: string[];
};

export type EggExperience = {
  org: string;
  role: string;
  period?: string;
  summary: string;
  nda: boolean;
  status: ExperienceStatus;
};

export type EggFacts = {
  name: string;
  givenName: string;
  role: string;
  pitch: string;
  location: string;
  email: string;
  availability: string;
  releaseLine: string;
  linkedin: string;
  github: string;
  cvHref: string;
  cvLabel: string;
  education: Education;
  projects: EggProject[];
  experience: EggExperience[];
  skills: SkillGroup[];
};
