# Architectural Decisions

This document records important technical decisions made throughout the project.

Each decision includes the reasoning behind the choice and the accepted trade-offs.

---

# Decision 001

## Use Next.js

### Reason

- Excellent React ecosystem.
- App Router with native Server/Client Component separation.
- Strong TypeScript integration.
- Static generation (`generateStaticParams`) for project pages with no server required.
- Long-term maintainability.

### Alternatives Considered

- Astro
- Gatsby

### Status

Accepted.

---

# Decision 002

## Use Tailwind CSS

### Reason

- Utility-first workflow.
- Excellent integration with shadcn/ui.
- Consistent design system via CSS variables.
- v4 colocates theme tokens in CSS, reducing config file complexity.

### Alternatives Considered

- CSS Modules
- Sass
- Styled Components

### Status

Accepted.

---

# Decision 003

## Use shadcn/ui

### Reason

- Accessible components.
- Components live in the repository — full ownership, no runtime dependency.
- Easy to customize per design system.
- Works naturally with Tailwind CSS.

### Alternatives Considered

- Material UI
- Chakra UI
- Mantine

### Status

Accepted.

---

# Decision 004

## Scope MDX to Freeform Narrative Content Only

### Reason

MDX is installed but intentionally not used for structured project data. Structured fields (tech stack, contributions, links, challenges) are better served by typed TypeScript objects — they give autocomplete, type checking, and refactoring support.

MDX is reserved for content that is genuinely freeform and prose-first: devlogs, postmortems, or long-form case studies where the author wants to mix narrative writing with embedded components and media inline.

### Trade-off

Projects without freeform narrative content do not benefit from MDX. The structured data model covers all current project content needs without it.

### Status

Accepted. MDX integration deferred until a concrete freeform content need arises.

---

# Decision 005

## Prototype Before Polish

### Reason

Following game development practices: Prototype → Iterate → Polish.

This validates layouts and information hierarchy before investing time in visual refinement. The homepage was built as a wireframe first, with real content populated before any visual styling was applied.

### Status

Accepted.

---

# Decision 006

## Use a Content-Driven Architecture

### Reason

Project content lives in typed data files (`data/projects.ts`), separate from presentation components. The access layer (`lib/projects.ts`) mediates between data and components — nothing imports raw data directly.

Benefits:

- Easier maintenance — content changes don't touch components.
- Type safety — all project fields are validated at compile time.
- Scalability — new projects are data entries, not new pages.
- Clean routing — `generateStaticParams` builds all project pages from the data array at build time.

### Status

Accepted.

---

# Decision 007

## Component Naming Convention

### Decision

Application components use PascalCase (`Navbar.tsx`, `Hero.tsx`, `ProjectCard.tsx`).

shadcn/ui generated files keep their original lowercase filenames to simplify future updates from the shadcn CLI.

### Status

Accepted.

---

# Decision 008

## Single Consolidated Types File

### Reason

All TypeScript interfaces live in `types/types.ts`, re-exported through `types/index.ts`. This allows `import type { Project } from "@/types"` without specifying a filename, and avoids the fragmentation of separate `author.ts`, `skills.ts`, `project.ts` type files.

### Trade-off

The single file grows as more types are added. If it exceeds ~300 lines it may be worth splitting by domain, re-exporting through the same barrel.

### Status

Accepted.

---

# Decision 009

## Shiki for Syntax Highlighting

### Reason

Shiki is installed and runs at build time (Server Component), producing pre-rendered HTML with embedded styles. No client-side JavaScript is needed for syntax highlighting.

The highlighter is instantiated as a singleton to avoid re-initializing on every request. Supported languages: C#, TypeScript, JavaScript. Theme: `github-dark`.

### Trade-off

Adding new languages requires updating `lib/shiki.ts` and restarting the server.

### Status

Accepted.

---

# Decision 010

## Code Samples as Real Files in public/

### Reason

Code samples in project data reference paths to real `.cs` files stored in `public/codes/projects/[slug]/`. `CodeSampleBlock` reads them at build time using `fs` and highlights them with Shiki.

This keeps source code as actual files (not strings in data), making them editable with proper syntax highlighting in the IDE and version-controllable independently of the data file.

### Trade-off

Files must exist in `public/` or `CodeSampleBlock` will render a fallback error message. Missing files are caught gracefully with a try/catch.

### Status

Accepted.

---

# Decision 011

## Project Grid: Simple Responsive Grid with Expand Toggle

### Reason

Several alternative project grid layouts were prototyped and evaluated:

- CSS columns masonry — column order felt unnatural for card content
- Absolute-positioned radial/spiral layout — visually interesting but hostile to mobile, not responsive without significant JS complexity, and confusing for recruiters scanning quickly
- Bento-style fixed tile grid — required cropping to fill fixed tile shapes
- Various bin-packing approaches — produced inconsistent results depending on image aspect ratios

The final decision is a standard CSS Grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`) showing 3 featured projects by default, with a "View All Projects" button that expands the grid to show all projects. This is predictable, fully responsive, and requires no JavaScript for layout.

### Thumbnail handling

Each card uses a fixed `aspect-[4/3]` frame with `object-contain` and a subtle background fill (`bg-muted/30`). This guarantees zero cropping: portrait thumbnails are letterboxed with even space on the sides, landscape thumbnails with space top/bottom. The card's outer shape is always uniform so the grid stays clean.

### Trade-off

All cards are the same size regardless of image content. A more "designed" irregular grid would require either cropping (for fixed tile shapes) or complex JS layout calculation (for ratio-matched organic packing).

### Status

Accepted.

---

# Decision 012

## Project Detail Page as Thin Composition Layer

### Reason

The project detail page (`app/projects/[slug]/page.tsx`) is ~50 lines. Every section is extracted into its own component in `components/project/sections/`, each taking a single `project` prop.

This was done to honor the "small components, single responsibility" principle from `ARCHITECTURE.md`. A monolithic 600-line page component makes individual sections hard to restyle, test, or reorder.

### Status

Accepted.

---

# Decision 013

## Shared Section Wrapper Component

### Reason

Every project page section and homepage section previously repeated `<section className="border p-8 space-y-4">` in its own JSX. A shared `Section` component (`components/ui/Section.tsx`) eliminates this duplication and provides a single place to change the visual treatment of all sections when visual polish is applied.

### Status

Accepted.

---

# Future Decisions

This document should be updated whenever a major architectural or technical choice is made, such as:

- Introducing a CMS.
- Adding authentication.
- Changing animation libraries.
- Restructuring the project.
- Adopting new development workflows.
- Adding MDX-powered content routes.

Every significant decision should explain **why** it was made and what trade-offs were accepted.