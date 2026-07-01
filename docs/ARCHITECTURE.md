# Project Architecture

## Overview

The Game Dev Portfolio is built as a **content-driven Next.js application**.

Unlike a traditional portfolio, this project is treated as a long-term software project. The architecture prioritizes maintainability, scalability, and documentation.

---

# Design Principles

## 1. Content First

Projects are the core of the website. Everything else exists to help visitors discover and understand those projects.

Project content lives in typed TypeScript data files (`data/projects.ts`), not hardcoded in components or in MDX. MDX is reserved for future freeform narrative writing such as devlogs or case studies.

---

## 2. Prototype Before Polish

Every feature follows the same workflow:

```
Idea → Prototype → Implementation → Refinement → Polish
```

The homepage was intentionally built as a wireframe first. Visual polish is a separate phase applied after structure and content are validated.

---

## 3. Small Components, Single Responsibility

Each component should do one thing.

Good:
```
Navbar
ProjectCard
ProjectHeader
ProjectTeam
Section
```

The project detail page is a thin composition layer — each section is its own component in `components/project/sections/`, receiving `project` as a prop. This makes each section easy to restyle, test, or reorder independently.

---

## 4. Feature-Oriented Organization

Components are grouped by responsibility, not by page. A component used on a project page lives in `components/project/`, not in `app/projects/`.

---

## 5. Server/Client Boundary Discipline

Server Components handle all I/O: reading files, fetching data, highlighting code via Shiki. Client Components handle interaction: hover states, toggle buttons, expand/collapse. Functions are never passed across this boundary — serializable data only.

---

# Folder Structure

```text
src/
├── app/
│   ├── page.tsx
│   └── projects/
│       └── [slug]/
│           └── page.tsx
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── sections/
│   └── project/
│       └── sections/
│
├── data/
├── lib/
└── types/
```

---

# Folder Responsibilities

## app/

Contains all application routes using the Next.js App Router. No reusable business logic lives here. Each page is a thin composition of section components.

---

## components/ui/

Reusable UI primitives shared across the whole application.

- `Section` — shared wrapper for every page section (border, padding, spacing, optional title heading)

---

## components/layout/

Application-wide layout components rendered on every page.

- `Navbar` — site navigation with anchor links (`/#about`, `/#projects`, `/#skills`, `/#contact`)
- `Footer` — copyright and social links, driven from `data/author.ts`

---

## components/sections/

Homepage page sections. Each has a matching `id` attribute for navbar anchor scrolling.

- `Hero` — name, title, bio, View Projects and Resume CTAs
- `Projects` — responsive 3-column project grid with expand/collapse toggle (`id="projects"`)
- `About` — avatar, bio, quick-facts (`id="about"`)
- `Skills` — skill categories rendered from `data/skills.ts` (`id="skills"`)
- `Contact` — email and social links (`id="contact"`)

---

## components/project/

Project card and shared project UI.

- `ProjectCard` — card used in the homepage grid; fixed `aspect-[4/3]` thumbnail frame with `object-contain` (zero cropping, portrait images letterboxed), title, status badge, subtitle, genre and platform tags
- `MediaGrid` — shared `ScreenshotGrid` and `VideoGrid` components reused across project page sections and editor tool sections
- `CodeSampleBlock` — async Server Component that reads `.cs` files from `public/codes/` and highlights them via Shiki
- `CodeSampleBlockClient` — client component rendering each file collapsed by default with a per-file Expand/Collapse button

### components/project/sections/

One component per project detail page section. Each takes a single `project: Project` prop and renders conditionally (skips rendering if its data is empty).

```
ProjectHeader         — title, subtitle, status, projectType, genres, platforms, disclaimer
ProjectCover          — cover image
ProjectOverview       — overview text, engine/language/teamSize/duration quick-facts
ProjectTeam           — contributors grid with name, role, optional website
ProjectFeatures       — feature bullet list
ProjectMedia          — screenshots and videos via MediaGrid
ProjectContributions  — contribution categories and items
ProjectTechnologies   — technology tags with category labels, architecture principles and patterns
ProjectEditorTools    — per-tool: description, how-to-use, screenshots, videos
ProjectCodeSamples    — collapsible Shiki-highlighted code files
ProjectChallenges     — challenge/action/result triples (filters empty entries)
ProjectLessonsLearned — lessons list (filters empty strings)
ProjectLinks          — GitHub, itch.io, Steam, Google Play, Website buttons
```

---

## data/

Typed static data files. The single source of truth for all site content.

- `author.ts` — name, title, bio, email, avatar, resumeUrl, socials
- `projects.ts` — all project entries, each conforming to the `Project` type
- `skills.ts` — skill categories and individual skill names

All data files import types from `@/types`.

---

## lib/

Shared utilities and data access layer. Components never import raw data directly.

- `projects.ts` — `getProjects()` (all, sorted by `order`), `getFeaturedProjects()`, `getProjectBySlug(slug)`
- `shiki.ts` — singleton Shiki highlighter instance (github-dark theme, C#/TypeScript/JavaScript)
- `imageDimensions.ts` — reads real image pixel dimensions from `public/` using `image-size`

---

## types/

All shared TypeScript interfaces and types, exported through a single barrel file.

- `types/index.ts` — re-exports everything from `types/types.ts`
- `types/types.ts` — `Author`, `Social`, `Project`, `SkillCategory`, `Skill`, `Challenge`, `EditorTool`, `Screenshot`, `Video`, `Platform`, `Technology`, `TechnologyCategory`, `Architecture`, `Contributor`, `Contribution`, `Duration`, `CodeSample`, `ProjectLinks`, `ProjectStatus`, `ProjectType`

---

# Styling

- Tailwind CSS v4
- shadcn/ui (Nova preset) with OKLCH color tokens
- CSS variables for all theme values (light and dark modes)
- Minimal custom CSS — utility classes preferred

---

# Code Samples

Real source files (`.cs`) live in `public/codes/projects/[slug]/`. At build time, `CodeSampleBlock` reads them with `fs`, highlights via Shiki's `github-dark` theme, and passes pre-rendered HTML to `CodeSampleBlockClient`. Each file is collapsed by default with an Expand/Collapse toggle per file.

---

# Documentation

Architecture decisions are recorded in `DECISIONS.md`. Every major structural choice includes context, reasoning, and accepted trade-offs.