# Development Log

This document records the development journey of the project.

Unlike the changelog, this file focuses on **why** decisions were made and what was learned during development.

---

# Day 1 — Project Initialization

## Goal

Create a strong technical foundation before writing UI.

---

## Completed

* Created the Next.js project.
* Selected TypeScript and Tailwind CSS.
* Installed the core libraries.
* Defined the initial architecture.
* Created project documentation.

---

## Key Decisions

### Next.js

Selected for:

* Excellent React ecosystem.
* App Router.
* Strong TypeScript support.
* Future scalability.

---

### shadcn/ui

Chosen because:

* Accessible components.
* Full ownership of component code.
* Easy customization.
* Works naturally with Tailwind CSS.

---

### Content-Driven Architecture

Projects will be treated as content rather than hardcoded pages.

Future project pages will support:

* Gameplay videos
* Screenshots
* Technical write-ups
* Code samples
* Lessons learned

---

### Homepage Strategy

Instead of designing a polished homepage immediately, the first version is a wireframe.

The prototype validates:

* Layout
* Information hierarchy
* Navigation flow

before visual polish.

---

## Lessons Learned

* Architecture decisions are easier to make before writing production code.
* Clear documentation reduces future uncertainty.
* Small reusable components are easier to maintain than large page components.

---

## Next Focus

* Build the design system.
* Create reusable UI components.
* Begin implementing the homepage.
