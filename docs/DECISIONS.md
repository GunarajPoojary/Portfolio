# Architectural Decisions

This document records important technical decisions made throughout the project.

Each decision includes the reasoning behind the choice and the accepted trade-offs.

---

# Decision 001

## Use Next.js

### Reason

* Excellent React ecosystem.
* App Router support.
* Strong TypeScript integration.
* Long-term maintainability.

### Alternatives Considered

* Astro
* Gatsby

### Status

Accepted.

---

# Decision 002

## Use Tailwind CSS

### Reason

* Utility-first workflow.
* Excellent integration with shadcn/ui.
* Consistent design system.

### Alternatives Considered

* CSS Modules
* Sass
* Styled Components

### Status

Accepted.

---

# Decision 003

## Use shadcn/ui

### Reason

* Accessible components.
* Components live in the repository.
* Easy to customize.
* No runtime dependency.

### Alternatives Considered

* Material UI
* Chakra UI
* Mantine

### Status

Accepted.

---

# Decision 004

## Use MDX for Project Content

### Reason

Projects require more than plain text.

MDX allows combining:

* Markdown
* React components
* Videos
* Code samples
* Images

within a single document.

### Status

Accepted.

---

# Decision 005

## Prototype Before Polish

### Reason

Following game development practices:

Prototype → Iterate → Polish

This helps validate layouts before investing time in visual refinement.

### Status

Accepted.

---

# Decision 006

## Use a Content-Driven Architecture

### Reason

Project content should remain separate from presentation.

Benefits include:

* Easier maintenance.
* Better scalability.
* Cleaner routing.
* Simpler content management.

### Status

Accepted.

---

# Decision 007

## Component Naming

### Decision

Application components use **PascalCase**.

Examples:

```text
Navbar.tsx
Hero.tsx
ProjectCard.tsx
```

shadcn/ui components keep their original lowercase filenames to simplify future updates.

### Status

Accepted.

---

# Future Decisions

This document should be updated whenever a major architectural or technical choice is made, such as:

* Introducing a CMS.
* Adding authentication.
* Changing animation libraries.
* Restructuring the project.
* Adopting new development workflows.

Every significant decision should explain **why** it was made and what trade-offs were accepted.
