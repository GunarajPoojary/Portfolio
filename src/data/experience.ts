import type { Experience } from "@/types/types";

export const experience: Experience[] = [
  {
    role: "Game Programmer",
    company: "BlackMarch Studios",
    period: "Dec 2025 – Jan 2026",
    highlights: [
      "Designed and implemented a multi-layered navigation system with a state-driven camera architecture (Cinemachine), giving each gameplay layer independent camera behavior.",
      "Built a custom Unity Editor tool that let designers procedurally configure systems in Edit Mode, and implemented A* pathfinding for in-world navigation.",
    ],
    tags: ["Unity", "C#"],
  },
  {
    role: "Unity 3D Intern",
    company: "Realfy Oasis Pvt Ltd",
    period: "Sep 2024 – March 2025",
    highlights: [
      "Built an AI-powered fitness app integrating AI-based diet/workout plans and MoveNet real-time motion tracking for personalized user feedback",
      "Collaborated with a cross-functional team to design and implement interactive Unity 3D features in C#, following OOP and agile development principles",
      "Optimized UI assets, textures, and images for Unity integration, improving rendering efficiency, memory usage, and performance across devices.",
    ],
    tags: ["Unity", "C#"],
  },
];
