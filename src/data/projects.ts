import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "pixel-stomp",
    title: "Pixel Stomp",
    featured: true,
    // built: "Built the player movement, run timer, death counter and apple collection in Unity with C#.",
    summary: "Pixel Stomp is a 2D action platformer about quick reflexes and careful timing. Make your way to the end of each level, collect fruit along the way, and replay to improve your star rating.",
    thumbnail: "/images/projects/pixelstomp/pixelstomp.png",
    categories: ["personal"],
    status:"featured",
    github: "https://github.com/GunarajPoojary/Unity2D-Pixel-Platformer",
    itch: "https://gunaraj-poojary.itch.io/pixel-stomp",
    clip: "/videos/pixelstomp.mp4",
  },
  {
    slug: "santa-seeker",
    featured: false,
    title: "Santa Seeker",
    summary:
      "Help Santa retrieve the lost treasures by manipulating and altering the maze, using Santa's control over ice and snow. You are able to insert blocks into the maze in specific rows that let Santa pass through. Once a block is inserted, you can click to the desired destination that you're able to move into, or click in place to stay in place",
    thumbnail:
      "/images/projects/santaseeker/santaseeker-preview.jpg",
    categories: ["gamejam"],
    github: "https://github.com/GunarajPoojary/Unity3D-Santa-Seeker",
    itch: "https://masterzeromus.itch.io/santaseeker",
  },
  {
    slug: "hungry-ants-sort-puzzle",
    featured: false,
    title: "Hungry Ants: Sort Puzzle",
    summary:
      "A colorful, relaxing puzzle game where a colony of hungry ants needs your help to carry home their favorite candy.",
    thumbnail: "/images/projects/hungryants/hungryantsbanner.png",
    categories: ["freelance"],
    github: "https://github.com/GunarajPoojary/Unity3D-Ant-Project",
    googleplay: "https://play.google.com/store/apps/details?id=com.gamesquiverstudios.hungry.ants&hl=en_IN",
  },
  {
    slug: "this-is-blast-clone",
    featured: false,
    title: "This Is Blast! Clone",
    summary:
      "Mobile puzzle shooter with 20 levels, a level editor, tutorials, and progression.",
    thumbnail: "/images/projects/thisisblast/Level17.jpg",
    categories: ["personal"],
    github: "https://github.com/GunarajPoojary/Unity3D-This-Is-A-Blast",
  },
  {
    slug: "dynamic-inventory-system",
    featured: false,
    title: "Dynamic Inventory System",
    summary:
      "Model–presenter inventory with stackable items, a ScriptableObject shop, and DOTween UI.",
    thumbnail: "/images/projects/inventorysystem/inventory-system-preview.png",
    categories: ["personal"],
    github:
      "https://github.com/GunarajPoojary/Unity3D-Dynamic-Inventory-System",
  },
  {
    slug: "twisted-attraction",
    featured: false,
    title: "Twisted Attraction",
    summary:
      "2D horror sidescroller set in a haunted carnival escape room. I was a programmer on a team of 7.",
    thumbnail:
      "/images/projects/twistedattraction/twistedattraction-preview.png",
    categories: ["gamejam"],
    itch: "https://servorgul.itch.io/twisted-attraction",
  },
  {
    slug: "interaction-system",
    featured: false,
    title: "Interaction System",
    summary:
      "Interface-based interactions for chests, doors, and NPCs, wired with event channels.",
    thumbnail:
      "/images/projects/interactionsystem/interaction-system-preview.png",
    categories: ["personal"],
    github: "https://github.com/GunarajPoojary/Unity3D-ThirdPerson_Interaction",
  },
  {
    slug: "gravity-shift",
    featured: false,
    title: "Gravity Shift",
    summary:
      "Physics puzzle where you preview a gravity flip with a hologram before committing.",
    thumbnail: "/images/projects/gravityshift/gravity-manipulation-preview.png",
    categories: ["personal"],
    github: "https://github.com/GunarajPoojary/Gravity_Manipulation_Puzzle",
  },
  {
    slug: "universary",
    featured: false,
    title: "Universary",
    summary:
      "Solo puzzle adventure that runs through Unity's free asset scenes toward a party.",
    thumbnail: "/images/projects/universary/Universary.png",
    categories: ["gamejam"],
    itch: "https://mepadev.itch.io/universary",
  },
  {
    slug: "realfit",
    featured: false,
    title: "RealFit",
    summary:
      "Fitness mobile app with AI motion tracking and personalized plans.",
    thumbnail: "/images/projects/project-preview-placeholder.png",
    categories: ["internship"],
    status: "canceled"
  },
  {
    slug: "project-galactic-adventure",
    featured: false,
    title: "Project Galactic Adventure",
    summary: "Space station city builder and colony sim for PC.",
    thumbnail: "/images/projects/project-preview-placeholder.png",
    categories: ["internship"],
    status: "onhold",
  },
];
