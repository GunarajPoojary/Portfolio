# Contributing

Although this is a personal project, the repository follows professional engineering practices.

---

# Coding Standards

## Components

Use PascalCase.

```text
Navbar.tsx
ProjectCard.tsx
Hero.tsx
```

---

## Hooks

Use camelCase.

```text
useProjects.ts
```

---

## Utilities

Use camelCase.

```text
formatDate.ts
getProjects.ts
```

---

## Types

Use PascalCase.

```text
Project.ts
Technology.ts
```

---

## Folders

Use lowercase or kebab-case.

```text
components/
project/
layout/
```

---

# Component Guidelines

Components should:

* Have a single responsibility.
* Remain reusable whenever possible.
* Avoid unnecessary complexity.

---

# Styling

Primary styling uses:

* Tailwind CSS
* shadcn/ui

Avoid large custom CSS files unless necessary.

---

# Commits

Follow Conventional Commits.

Examples:

```text
feat:
fix:
docs:
style:
refactor:
test:
chore:
```

Example:

```text
feat: create homepage prototype
docs: update roadmap
fix: correct project card spacing
```

---

# Pull Requests

If collaborating in the future:

* Keep PRs focused.
* Include screenshots for UI changes.
* Update documentation when architecture changes.

---

# Documentation

Documentation is considered part of the project.

Major architectural or workflow changes should be reflected in the appropriate files under `docs/`.

---

# Philosophy

Write code that is easy to understand six months from now.

Prioritize clarity over cleverness.
