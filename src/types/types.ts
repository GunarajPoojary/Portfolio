export interface Author {
  name: string;
  title: string;
  bio: string;
  avatar: string;
  resumeUrl: string;
  email: string;
  socials: Social[];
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

export type ProjectStatus =
  | "Released"
  | "In Development"
  | "Prototype"
  | "Archived";

export type ProjectType =
  | "Game"
  | "Gameplay System"
  | "Framework"
  | "Tool"
  | "Application";

export interface Project {
  // Identity
  slug: string;
  title: string;
  subtitle?: string;

  featured: boolean;
  order: number;

  // Status
  status: ProjectStatus;
  projectType: ProjectType;

  // Visuals
  icon?: string;
  thumbnail: string;
  cover?: string;

  screenshots: Screenshot[];
  videos?: Video[];

  // Overview
  overview: string;
  features: string[];

  // Classification
  genres: string[];
  platforms: Platform[];

  // Technology
  engine: string;
  languages: string[];
  technologies: Technology[];
  architecture?: Architecture;

  // Team
  teamSize?: number;
  contributors: Contributor[];

  // My Role
  roles: string[];
  contributions: Contribution[];

  // Engineering
  challenges?: string[];
  lessonsLearned?: string[];

  // Timeline
  duration?: Duration;

  // Portfolio
  codeSamples?: CodeSample[];

  // Editor Tools
  editorTools?: EditorTool[];

  // Links
  links?: ProjectLinks;

  awards?: string[];
}

export interface EditorTool {
  title: string;
  description?: string;
  howToUse?: string;
  screenshots?: Screenshot[];
  videos?: Video[];
}

export interface Screenshot {
  image: string;
  caption?: string;
}

export interface Video {
  title?: string;
  type: "youtube" | "video";
  url: string;
}

export interface Platform {
  name: string;
}

export interface Technology {
  name: string;

  category:
    | "Engine"
    | "Language"
    | "Architecture"
    | "Pattern"
    | "Package"
    | "Tool";
}

export interface Architecture {
  principles?: string[];
  patterns?: string[];
}

export interface Contributor {
  name: string;
  role: string;
  website?: string;
}

export interface Contribution {
  category: string;
  items: string[];
}

export interface Duration {
  start: string;
  end?: string;
}

export interface CodeSample {
  title: string;
  description?: string;

  files: {
    name: string;
    path: string;
  }[];

  highlighted?: boolean;
}

export interface ProjectLinks {
  repository?: {
    github?: string;
    sourceCode?: string;
  };

  playable?: {
    steam?: string;
    itch?: string;
    googlePlay?: string;
    appStore?: string;
    website?: string;
  };
}
