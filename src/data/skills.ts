import type { SkillCategory } from "@/types/types";

export const skills: SkillCategory[] = [
  {
    category: "Game Development",
    skills: [
      { name: "Unity 2D/3D" },
      { name: "C#" },
      { name: "Gameplay Systems Development" },
      { name: "ScriptableObjects" },
      { name: "State Machines" },
      { name: "Coroutines" },
      { name: "Physics & Collision Systems" },
      { name: "Unity UGUI" },
    ],
  },
  {
    category: "Architecture & Programming",
    skills: [
      { name: "Object-Oriented Programming" },
      { name: "SOLID Principles" },
      { name: "Design Patterns" },
      { name: "Component-Based Architecture" },
    ],
  },
  {
    category: "Optimization & Performance",
    skills: [
      { name: "Object Pooling" },
      { name: "Memory Management" },
      { name: "Build Size Optimization" },
    ],
  },
  {
    category: "Tools & Workflow",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Visual Studio" },
      { name: "Jira" },
      { name: "Figma" },
      { name: "AI-Assisted Development" },
    ],
  },
];
