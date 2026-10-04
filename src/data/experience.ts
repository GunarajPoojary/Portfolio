import type { Experience } from "@/types/types";

/**
 * Work history shown in the "Experience" section (newest first).
 *
 * ⚠️  The two entries below are PLACEHOLDERS so you can see the design.
 *     Replace them with your real history.
 *     To hide the section (and its nav link) entirely, set:  export const experience: Experience[] = [];
 */
export const experience: Experience[] = [
  {
    role: "Your Current Role",
    company: "Company / Studio Name",
    period: "20XX – Present",
    current: true,
    highlights: [
      "Describe a system, feature or tool you built and the result it had.",
      "Add a second highlight — keep each one to a sentence or two.",
    ],
    tags: ["Unity", "C#"],
  },
  {
    role: "Previous Role",
    company: "Company / Studio Name",
    period: "20XX – 20XX",
    highlights: ["Describe what you worked on and what you learned."],
    tags: ["Unity", "C#"],
  },
];
