# Project Architecture

## Overview

The Game Dev Portfolio is built as a **content-driven Next.js application**.

Unlike a traditional portfolio, this project is treated as a long-term software project. The architecture prioritizes maintainability, scalability, and documentation.

---

# Design Principles

## 1. Content First

Projects are the core of the website.

Everything else exists to help visitors discover and understand those projects.

---

## 2. Prototype Before Polish

Every feature follows the same workflow:

```
Idea
    ↓
Prototype
    ↓
Implementation
    ↓
Refinement
    ↓
Polish
```

The initial homepage is intentionally a wireframe.

---

## 3. Small Components

Each component should have a single responsibility.

Good:

```
Navbar
ProjectCard
Hero
Footer
```

Avoid components that become responsible for multiple unrelated features.

---

## 4. Feature-Oriented Organization

Components are grouped by responsibility rather than page.

---

# Folder Structure

```text
src/
├── app/
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── sections/
│   └── project/
│
├── config/
├── content/
├── data/
├── lib/
└── types/
```

---

# Folder Responsibilities

## app/

Contains all application routes using the Next.js App Router.

No reusable business logic should live here.

---

## components/

Contains reusable React components.

### ui/

Reusable UI primitives.

Examples:

* Button
* Card
* Badge
* Dialog

---

### layout/

Application layout components.

Examples:

* Navbar
* Footer

---

### sections/

Page sections.

Examples:

* Hero
* Featured Projects
* About
* Contact

---

### project/

Project-specific reusable components.

Examples:

* Project Card
* Project Gallery
* Video Player
* Code Block

---

## content/

Holds rich project content.

Future structure:

```text
content/
└── projects/
    └── my-project/
        ├── index.mdx
        ├── cover.webp
        ├── trailer.mp4
        └── screenshots/
```

---

## data/

Static structured data.

Examples:

* Navigation
* Skills
* Social links

Avoid storing project content here.

---

## lib/

Shared utilities.

Examples:

* formatDate()
* getProjects()
* parseMDX()

---

## config/

Application configuration.

Examples:

* Site metadata
* Navigation configuration
* SEO configuration

---

## types/

Shared TypeScript types.

---

# Styling

* Tailwind CSS
* shadcn/ui
* CSS variables
* Minimal custom CSS

---

# Documentation

Architecture decisions are documented before implementation whenever possible.

---

# Future Expansion

Potential future additions:

* Blog
* Search
* Analytics
* Interactive timeline
* Localization
* CMS integration (if needed)
