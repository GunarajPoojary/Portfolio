export interface Author {
  name: string;
  title: string;
  tagline: string;
  heroSubtitle: string;
  bio: string;
  avatar: string;
  resumeUrl: string;
  email: string;
  facts?: Fact[];
  socials: Social[];
}

export interface Fact {
  label: string;
  value: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  highlights: string[];
  tags: string[];
}

export interface Social {
  label: string;
  href: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
}

export type ProjectCategory = "internship" | "gamejam" | "personal";

export type ProjectStatus = "shipped" | "ongoing" | "canceled" | "onhold";

export interface Project {
  featured?: boolean;
  clip?: string;
  built?: string;
  slug: string;
  title: string;
  summary: string;
  thumbnail: string;
  clip?: string;
  categories: ProjectCategory[];
  status?: ProjectStatus;
  github?: string;
  itch?: string;
  unityplay?: string;
  googleplay?: string;
}

export interface ListItem {
  featured?: boolean;
  clip?: string;
  built?: string;
  key: string;
  title: string;
  summary: string;
  thumbnail?: string;
  clip?: string;
  categories: ProjectCategory[];
  status?: ProjectStatus;
  links: { label: string; href: string; icon: "github" | "itch" | "unity" | "googleplay"; kind: "demo" | "src" }[];
}