import { skills } from "@/data/skills";

export function getSkillStamps(count = 6): string[] {
  return skills.flatMap((category) => category.skills.map((s) => s.name)).slice(0, count);
}