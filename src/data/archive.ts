import type { ArchiveProject } from "@/types";

const unityPlay = (id: string) =>
  `https://play.unity.com/en/games/${id}/webgl-builds`;

/**
 * Small learning projects that have no detail page.
 * Add `github` when the repository exists. Set `sourceLost: true` when only a build remains.
 */
export const archiveProjects: ArchiveProject[] = [
  {
    slug: "a-star-pathfinder",
    title: "A* Pathfinder",
    summary: "A* pathfinding implementation in Unity.",
    category: "Learning",
    date: "2025-12-15",
    // TODO: github: "https://github.com/GunarajPoojary/<repo-name>",
  },
  {
    slug: "spaceship-movement",
    title: "Spaceship Movement",
    summary: "Spaceship movement controller prototype.",
    category: "Learning",
    date: "2025-05-05",
    // TODO: github: "https://github.com/GunarajPoojary/<repo-name>",
    webgl:
      "https://play.unity.com/api/v1/games/game/4a707f6b-eb8b-4f51-9af3-51e349c2cf81/build/latest/frame",
  },
  {
    slug: "chess-2d",
    title: "Chess 2D",
    summary: "A 2D chess game.",
    category: "Learning",
    date: "2025-03-01",
    sourceLost: true,
    webgl: unityPlay("604d8ea3-c2b1-45b5-8c7b-c130f8cc908e"),
  },
  {
    slug: "platform-endless-runner",
    title: "Platform Endless Runner",
    summary: "A platform endless runner.",
    category: "Learning",
    date: "2023-12-18",
    sourceLost: true,
    webgl: unityPlay("8aff3b0c-24e4-4f7d-a879-8051280cf49f"),
  },
  {
    slug: "roll-a-ball",
    title: "Roll a Ball",
    summary: "A rolling-ball starter game.",
    category: "Learning",
    date: "2023-12-07",
    sourceLost: true,
    webgl: unityPlay("32c10561-fcb4-44f9-951d-46af30bd9171"),
  },
  {
    slug: "food-slice",
    title: "Food Slice",
    summary: "A Fruit Slice clone.",
    category: "Learning",
    date: "2023-11-27",
    sourceLost: true,
    webgl: unityPlay("21d025a3-4aa8-44f7-b4d7-452882157403"),
  },
  {
    slug: "zombie-side-scroll",
    title: "Zombie Side-Scroll",
    summary: "A 2D side-scrolling zombie game.",
    category: "Learning",
    date: "2023-07-15",
    sourceLost: true,
    webgl: unityPlay("e654c59c-a6c4-45b8-8fdd-2719c711f056"),
  },
  {
    slug: "helix-jump",
    title: "Helix Jump",
    summary: "A Helix Jump-style tower drop arcade game.",
    category: "Learning",
    date: "2023-05-04",
    // TODO: github: "https://github.com/GunarajPoojary/<repo-name>",
  },
];
