# Portfolio migration: sketch design -> card-deck design

Drop-in replacement for the source folders of your Next.js project
(`app/`, `components/`, `data/`, `lib/`, `types/`). Your project data is unchanged.

## 1. Delete these old files (no longer used)

    app/projects/                       (project detail page, not needed)
    components/layout/BackLink.tsx
    components/layout/NavLinks.tsx
    components/layout/SectionWrap.tsx
    components/project/                 (whole folder)
    components/sections/About.tsx       (replaced by Bio.tsx)
    components/sections/Contact.tsx     (contact now lives in the footer)
    components/sections/FeaturedProjects.tsx  (replaced by Projects.tsx)
    components/sketch/                  (whole folder)
    components/ui/DashList.tsx, DividedList.tsx, Label.tsx, Pill.tsx, Tag.tsx, ToggleChip.tsx
    lib/shiki.ts, lib/skills.ts

Then copy the folders from this zip over your project.

## 2. What changed

- `app/globals.css`   : the new dark design (ported from portfolio.html).
- `app/layout.tsx`    : fonts are now Permanent Marker, Gochi Hand, Patrick Hand (via next/font).
- `app/page.tsx`      : Hero -> Projects -> Experience -> Bio -> Footer.
- `components/sections/Projects.tsx` : ONE card deck with filter chips
  (All / Featured / Professional / Game jams / Learning). Featured picks come first.
  Cards show the thumbnail (or a drawn monster if there is none), genre, summary,
  "Play demo" / "Source code" buttons, and a "Source lost" tag where it applies.
- `components/layout/NavBar.tsx` : floating nav, mobile menu, active-section highlight.
- `components/ui/CheatCode.tsx`  : the Konami-code confetti easter egg from the HTML.
- `lib/projects.ts`   : now exposes `getCardItems()` (no detail-page links).
- `types/types.ts`    : `ListItem` reshaped for cards; `Author.facts` added (optional).
- `data/author.ts`    : added `facts` (shown as small badges on the Bio card).
  Add e.g. `{ label: "Based in", value: "City, Country" }`.

`data/projects.ts`, `data/archive.ts`, `data/experience.ts`, `data/skills.ts` are untouched.
The detail-page fields in projects.ts (screenshots, codeSamples, ...) are simply unused now.

## 3. Housekeeping

- Keep your `public/` folder: `profile.jpg`, the resume PDF and `/images/projects/...` are still used.
- `public/fonts/Virgil.woff2` is no longer needed.
- Dependencies `shiki` is no longer used and can be removed. Tailwind / shadcn are not used by the
  new components (the new CSS is plain), so you can remove those too if nothing else needs them.
- The two Experience entries in `data/experience.ts` are still your placeholders.
