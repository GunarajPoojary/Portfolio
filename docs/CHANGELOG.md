# Changelog

All notable changes to this project will be documented here.

The format loosely follows **Keep a Changelog**.

---

# Unreleased

---

# v0.3.0 — Project System & Content

## Added

- Project detail pages at `/projects/[slug]` using dynamic routing and `generateStaticParams`.
- `ProjectCard` component with fixed `aspect-[4/3]` thumbnail frame, `object-contain` (zero cropping), and letterbox fill.
- Project grid on homepage: 3 featured projects shown by default, "View All Projects" button expands the full list.
- All project detail sections as individual components: `ProjectHeader`, `ProjectCover`, `ProjectOverview`, `ProjectTeam`, `ProjectFeatures`, `ProjectMedia`, `ProjectContributions`, `ProjectTechnologies`, `ProjectEditorTools`, `ProjectCodeSamples`, `ProjectChallenges`, `ProjectLessonsLearned`, `ProjectLinks`.
- `MediaGrid` component (`ScreenshotGrid` + `VideoGrid`) shared across project sections.
- `CodeSampleBlock` (Server Component) reading real `.cs` files from `public/codes/` and highlighting via Shiki.
- `CodeSampleBlockClient` with per-file Expand/Collapse toggle, collapsed by default.
- `Section` shared wrapper component in `components/ui/`.
- `lib/imageDimensions.ts` for reading real image pixel dimensions using `image-size`.
- `lib/shiki.ts` singleton Shiki highlighter (github-dark, C#/TypeScript/JavaScript).
- `lib/projects.ts` data access layer: `getProjects()`, `getFeaturedProjects()`, `getProjectBySlug()`.

## Changed

- `TechStack` section renamed to `Skills`. Component moved from `components/sections/TechStack.tsx` to `components/sections/Skills.tsx`. Page imports updated.
- `FeaturedProjects` renamed to `Projects` — section now shows both featured (default) and all projects (on expand).
- Navbar links wired to real anchor targets (`/#about`, `/#projects`, `/#skills`, `/#contact`).
- Homepage sections given matching `id` attributes for anchor scroll.
- Hero "View Projects" button linked to `/#projects`. Resume button opens in new tab.
- Social links in Contact and Footer given `target="_blank" rel="noopener noreferrer"`.
- `About` section updated to show `next/image` avatar from `author.avatar`.
- `layout.tsx` metadata title and description driven from `data/author.ts`.
- All data files updated to import types from `@/types` (barrel export).

## Fixed

- `CodeSampleBlock.tsx` import casing corrected (`./CodeSampleBlockClient`) — would have broken production builds on Linux/Vercel.
- Removed debug `console.log`/`console.error` from `CodeSampleBlock`.
- Empty `challenges[]` entries (blank strings) now filtered before rendering.
- Empty `lessonsLearned[]` entries now filtered before rendering.
- Contributor name/role whitespace trimmed at render time.
- `ProjectCard` removed `h-full`/`flex-1` that caused empty card body stretch when used in a grid with mixed-height neighbours.
- Grid container given `items-start` to prevent row-height stretching.

## Removed

- `TechStack.tsx` — replaced by `Skills.tsx`.
- Hardcoded placeholder content from all section components.
- Radial/spiral grid experiment files: `lib/radialPack.ts`, `lib/packGrid.ts`, `components/project/RadialProjectGrid.tsx`, `components/project/RadialProjectCard.tsx`, `components/project/PackedProjectCard.tsx`.

---

# v0.2.0 — Data Layer & Types

## Added

- `data/author.ts` — typed author data (name, title, bio, email, avatar, resumeUrl, socials).
- `data/projects.ts` — all project entries conforming to the `Project` type.
- `data/skills.ts` — skill categories and individual skills.
- `types/types.ts` — consolidated type definitions: `Author`, `Social`, `Project`, `SkillCategory`, `Skill`, `Challenge`, `EditorTool`, `Screenshot`, `Video`, `Platform`, `Technology`, `TechnologyCategory`, `Architecture`, `Contributor`, `Contribution`, `Duration`, `CodeSample`, `ProjectLinks`, `ProjectStatus`, `ProjectType`.
- `types/index.ts` — barrel re-export so `@/types` resolves cleanly.
- `EditorTool` interface and `editorTools?: EditorTool[]` field on `Project`.
- `Challenge` interface replacing `challenges?: string[]` with structured `{ challenge, action, result }`.
- `disclaimer?: string` field on `Project`.
- `TechnologyCategory` union type replacing the previous open string field.

## Changed

- Separated `author.ts` and `skills.ts` type files into the single consolidated `types/types.ts`.

---

# v0.1.0 — Foundation

## Added

- Initialized Next.js 16 project.
- Configured TypeScript.
- Configured Tailwind CSS v4.
- Installed shadcn/ui (Nova preset).
- Installed Motion.
- Installed Shiki.
- Installed MDX support.
- Installed Lucide React.
- Installed clsx and tailwind-merge.
- Created project documentation (ARCHITECTURE, DECISIONS, ROADMAP, CHANGELOG, DEVLOG, CONTRIBUTING, SETUP).
- Defined project architecture.
- Created homepage wireframe with placeholder sections.
- Established coding conventions.

## Changed

- Adopted `src/` directory structure.
- Moved shadcn-generated files into `src/`.
- Standardized component naming to PascalCase.

## Fixed

- Corrected component import paths.
- Resolved Windows filename casing issue (`Navbar.tsx`).