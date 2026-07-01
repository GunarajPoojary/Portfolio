# Roadmap

This document tracks the long-term development plan for the Game Dev Portfolio.

---

# Phase 1 — Foundation

**Status:** ✅ Complete

## Goals

- [x] Initialize Next.js project
- [x] Configure TypeScript
- [x] Configure Tailwind CSS v4
- [x] Install shadcn/ui
- [x] Install Motion
- [x] Install Shiki
- [x] Install MDX
- [x] Install image-size
- [x] Create project documentation
- [x] Define project architecture
- [x] Create homepage wireframe
- [x] Define typed data model (`types/types.ts`)
- [x] Populate author, skills, and projects data
- [x] Create data access layer (`lib/projects.ts`)

---

# Phase 2 — Homepage

**Status:** ✅ Complete (wireframe stage)

## Goals

- [x] Responsive navigation with working anchor links
- [x] Hero section with real content and CTA buttons
- [x] Projects section with expand/collapse toggle
- [x] About section with avatar
- [x] Skills section from typed data
- [x] Contact section with social links
- [x] Footer with copyright and socials
- [ ] Visual polish (design system, typography, color)
- [ ] Responsive refinements (mobile testing)
- [ ] Motion animations

---

# Phase 3 — Project System

**Status:** ✅ Complete (wireframe stage)

## Goals

- [x] Dynamic project routing (`/projects/[slug]`)
- [x] Static generation for all project pages
- [x] Project detail page as thin composition layer
- [x] All project sections as individual components
- [x] Screenshot and video support via `MediaGrid`
- [x] Shiki-powered code samples (collapsible, per-file)
- [x] Editor tools section with screenshots, videos, and how-to-use
- [x] Engineering challenges (challenge/action/result structure)
- [x] Team/contributors section
- [ ] Visual polish on project detail pages
- [ ] Open Graph metadata per project page
- [ ] Related projects

---

# Phase 4 — Polish

**Status:** 🔜 Next

## Goals

- [ ] Design system (typography scale, color palette, spacing)
- [ ] Visual polish across all sections
- [ ] Dark/light theme toggle
- [ ] Motion animations (section entrances, card hover)
- [ ] Loading states and Suspense boundaries
- [ ] SEO optimization (meta tags, sitemap, robots.txt)
- [ ] Open Graph metadata and social share images
- [ ] Performance optimization (image formats, bundle analysis)
- [ ] Accessibility audit (keyboard navigation, ARIA labels)
- [ ] Responsive refinements across breakpoints

---

# Phase 5 — Future Ideas

- [ ] Blog or devlog section (MDX-powered freeform writing)
- [ ] Per-project case study pages (MDX narrative + structured data)
- [ ] Search across projects
- [ ] Interactive project filtering by type, platform, or technology
- [ ] Command palette (`Cmd+K`)
- [ ] Analytics dashboard
- [ ] Interactive timeline
- [ ] PWA support
- [ ] Internationalization

---

# Guiding Principle

Every new feature should:

1. Solve a real problem for the visitor or maintainer.
2. Improve the recruiter or collaborator experience.
3. Keep the codebase maintainable.
4. Be documented before major architectural changes.