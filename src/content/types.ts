export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  promo: boolean;
};

export type Project = {
  slug: string;
  title: string;
  role: string;
  period: string;
  stack: string[];
  problem: string;
  outcome: string;
  links: ProjectLink[];
  images: ProjectImage[];
  nda: boolean;
};

export type ProfileCta = {
  href: string;
  label: string;
};

export type Profile = {
  name: string;
  role: string;
  pitch: string;
  email: string;
  availability: string;
  releaseLine: string;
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

export type Experience = {
  org: string;
  role: string;
  period: string;
  summary: string;
  nda: boolean;
};

export type Activity = {
  title: string;
  items: string[];
};

export type SkillGroup = {
  category: string;
  items: string[];
};
