export interface Author {
  name: string;
  title: string;
  tagline: string;
  heroSubtitle: string;
  bio: string;
  avatar: string;
  resumeUrl: string;
  email: string;
  /** Optional small facts shown on the Bio card, e.g. { label: "Based in", value: "Bengaluru, India" }. */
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
  current?: boolean;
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

export type ProjectStatus =
  | "Released"
  | "In Progress"
  | "In Development"
  | "Prototype"
  | "Archived"
  | "Cancelled";

export type ProjectType =
  | "Game"
  | "Gameplay System"
  | "Gameplay Mechanic"
  | "Jam Game"
  | "Framework"
  | "Tool"
  | "Application"
  | "App";

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;

  featured: boolean;
  order: number;

  /** Which group the project belongs to in the full list. */
  category: ProjectCategory;
  /** One sentence shown in the full list. */
  summary?: string;
  /** Up to three short bullets for Professional cards. */
  highlights?: string[];
  /** Project files are lost; only a build remains. */
  sourceLost?: boolean;

  status: ProjectStatus;
  projectType: ProjectType;

  icon?: string;
  thumbnail: string;
  cover?: string;

  screenshots?: Screenshot[];
  videos?: Video[];

  overview: string;
  features?: string[];

  genres?: string[];
  platforms: Platform[];

  engine: string;
  languages: string[];
  technologies: Technology[];
  architecture?: Architecture;

  teamSize?: number;
  contributors?: Contributor[];

  roles: string[];
  contributions: Contribution[];

  challenges?: Challenge[];
  lessonsLearned?: string[];

  duration?: Duration;

  codeSamples?: CodeSample[];

  editorTools?: EditorTool[];

  links?: ProjectLinks;

  awards?: string[];

  disclaimer?: string;
}

export interface Challenge {
  challenge: string;
  action: string;
  result: string;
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
  type: "youtube" | "video" | "drive";
  url: string;
  caption?: string;
}

export interface Platform {
  name: string;
}

export type TechnologyCategory =
  | "Engine"
  | "Language"
  | "Architecture"
  | "Pattern"
  | "Package"
  | "Tool"
  | "SDK"
  | "AI"
  | "Design"
  | "Collaboration"
  | "Third Party API";

export interface Technology {
  name: string;
  category: TechnologyCategory;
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
    webgl?: string;
  };
}

export type ProjectCategory = "Professional" | "Game jam" | "Learning";

/** Small project without a detail page (no screenshots, often no source). */
export interface ArchiveProject {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  /** "YYYY-MM-DD" or "YYYY-MM" */
  date: string;
  /** Repository URL, when the source still exists. */
  github?: string;
  /** Browser (WebGL) build. */
  webgl?: string;
  /** True when the project files are gone and only a build remains. */
  sourceLost?: boolean;
}

/** One card in the Projects deck, built from Project or ArchiveProject. */
export interface ListItem {
  key: string;
  title: string;
  summary: string;
  /** Small line under the title, e.g. "Puzzle · Learning". */
  label: string;
  category: ProjectCategory;
  /** "YYYY-MM-DD" used for sorting. */
  sortDate: string;
  featured: boolean;
  sourceLost: boolean;
  /** Image for the card; a drawn placeholder is used when missing. */
  thumbnail?: string;
  links: { label: string; href: string; kind: "demo" | "src" }[];
}
