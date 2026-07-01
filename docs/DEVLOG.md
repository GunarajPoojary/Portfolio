# Development Log

This document records the development journey of the project.

Unlike the changelog, this file focuses on **why** decisions were made, what was learned, and what was tried and abandoned.

---

# Day 1 — Foundation

## Goal

Create a strong technical foundation before writing UI.

## Completed

- Created the Next.js 16 project with TypeScript and Tailwind CSS v4.
- Installed shadcn/ui, Motion, Shiki, MDX, Lucide React, clsx, tailwind-merge.
- Defined the initial architecture and folder structure.
- Created all project documentation files.
- Built homepage wireframe with placeholder sections.

## Key Decisions

**Next.js App Router** — chosen for native Server/Client Component separation, which allows file I/O (Shiki, image dimensions) to run at build time without client-side JavaScript.

**shadcn/ui** — chosen for full code ownership. Components live in the repo, not in a node_modules black box.

**Wireframe first** — instead of designing a polished homepage immediately, the first version validated layout and information hierarchy before any visual investment.

## Lessons Learned

- Architecture decisions made before writing UI are much easier to enforce than retrofitting them later.
- Clear documentation reduces uncertainty when returning to the project after time away.

---

# Day 2 — Data Model & Content

## Goal

Define the data model and populate all project content before building any UI that consumes it.

## Completed

- Defined consolidated `types/types.ts` with all interfaces: `Project`, `Author`, `SkillCategory`, `Challenge`, `EditorTool`, `Technology`, and supporting types.
- Created `types/index.ts` barrel so all types are importable via `@/types`.
- Populated `data/author.ts`, `data/skills.ts`, `data/projects.ts` with real content.
- Created `lib/projects.ts` access layer (`getProjects`, `getFeaturedProjects`, `getProjectBySlug`).

## Key Decisions

**Typed data over MDX** — structured project fields (tech stack, contributors, challenges, links) are better represented as TypeScript objects than MDX prose. MDX gives autocomplete for writing; TypeScript gives it for data. MDX is deferred until there is real freeform narrative content to write.

**Single types file** — initially had separate `author.ts` and `skills.ts` type files. Consolidated into one `types/types.ts` to avoid fragmentation. The barrel export means imports stay clean regardless.

**`Challenge` as object, not string** — initially `challenges` was `string[]`. Changed to `{ challenge, action, result }[]` to enforce structured thinking about problems and outcomes, which is more useful for a recruiter reading the project page.

## Lessons Learned

- Designing the data model first forced clarity about what each project page actually needs to communicate, before any UI was built.
- Real project content often doesn't fit schema designed in the abstract — expect iteration between schema and content.

---

# Day 3 — Homepage & Project Pages

## Goal

Build the homepage sections and project detail pages using real data.

## Completed

- Implemented all homepage sections: `Hero`, `Projects`, `About`, `Skills`, `Contact`.
- Implemented `Navbar` with working anchor links and `Footer` with social links.
- Built project detail page as thin composition of 13 section components.
- Implemented `CodeSampleBlock` (Server Component) reading real `.cs` files and highlighting via Shiki singleton.
- Added `CodeSampleBlockClient` with per-file Expand/Collapse toggle.
- Implemented `MediaGrid` (`ScreenshotGrid` + `VideoGrid`) shared across sections.
- Added `Section` shared wrapper to eliminate repeated `border p-8 space-y-4` across all sections.

## Key Decisions

**Project page as thin composition layer** — the first version of the project detail page grew to ~600 lines in a single file. Extracted each section into its own component in `components/project/sections/`. The page is now ~50 lines and reads like a table of contents. This was the right call: the section extraction also revealed a missing `Team` section that hadn't been rendered at all.

**`image-size` for real dimensions** — added server-side image dimension reading for use in layout experiments. The library reads file buffers directly without spawning a process.

**Server/Client split for code samples** — `CodeSampleBlock` is `async` and runs `fs.readFile` + Shiki on the server. It cannot be a Client Component. `CodeSampleBlockClient` handles the interactive toggle. The split was necessary because functions can't cross the Server/Client boundary — the initial design tried to pass a render function as a prop, which Next.js correctly rejected.

## Bugs Fixed

- `CodeSampleBlock` had a case-sensitive import (`./Codesampleblockclient`) that worked on Windows/Mac but would have broken Vercel's Linux build.
- `ProjectCard` had `h-full`/`flex-1` on the content area, causing empty vertical space when used in grid rows with taller neighbouring cards. Fixed by removing `h-full` and adding `items-start` to the grid container.

## Lessons Learned

- Next.js 15+ requires `params` to be `await`ed in async Server Components. A blank page with no error was the symptom — the fix was changing `params: { slug: string }` to `params: Promise<{ slug: string }>` and making the component `async`.
- The Server/Client component boundary is stricter than it initially appears. Functions, class instances, and non-serializable values cannot cross it. Design data flow around this constraint from the start rather than discovering it at runtime.

---

# Day 4 — Project Grid Exploration

## Goal

Find the best layout for the project grid on the homepage.

## What Was Tried

**CSS columns masonry** — simple and zero-dependency, but column-by-column ordering felt unnatural for card content that should read left-to-right, top-to-bottom.

**CSS Grid bin-packing** — computed each card's `col-span`/`row-span` from real image aspect ratios using a fixed 12-column grid with `grid-auto-flow: dense`. Looked good in theory but produced visually irregular results depending on actual image dimensions.

**Radial/spiral layout** — absolute-positioned cards placed using a golden-angle spiral collision search, with pre-computed safe hover-scale per card. Visually interesting as a prototype. Abandoned because: not responsive without `ResizeObserver` and re-running the full placement algorithm on resize, confusing reading order for recruiters, and hostile to mobile screens.

**Bento-style fixed tiles** — pre-assigned tile shapes (wide, square, tall) with `object-cover`. Abandoned because the design requires cropping thumbnails to fit fixed shapes, which was explicitly unacceptable given the mixed portrait/landscape image set.

## Final Decision

Standard CSS Grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`) with 3 featured projects shown by default and a "View All Projects" expand toggle. Each card uses a fixed `aspect-[4/3]` frame with `object-contain` and a subtle background fill — zero cropping, uniform card shape, fully responsive, no JavaScript for layout.

## Lessons Learned

- An interesting layout experiment is only worth shipping if it genuinely serves the visitor better than the simple alternative. A recruiter scanning a portfolio at 2× speed on mobile benefits more from predictability than novelty.
- Prototyping in an interactive artifact (visualizer) before touching real code saved significant time. The radial layout could be validated and discarded in ~30 minutes of prototype iteration rather than ~4 hours of implementation.
- The core tension in project grid design: "zero cropping" and "perfectly tessellated tiles" are mutually exclusive. Fixed tile shapes require cropping; ratio-matched cards don't tessellate cleanly. Accepting a fixed frame with letterboxing was the correct trade-off.

---

# Next Focus

- Visual polish — design system, typography, color, spacing.
- Dark/light theme toggle.
- Motion animations on section entrance and card hover.
- SEO metadata and Open Graph images.
- Responsive testing across breakpoints.