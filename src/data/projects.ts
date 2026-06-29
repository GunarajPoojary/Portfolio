import type { Project } from "@/types";

export const projects: Project[] = [
  {
    // Identity
    slug: "this-is-blast-clone",
    title: "This-Is-Blast!-Clone",
    subtitle: "A 3D block-based puzzle shooter",
    featured: true,
    order: 1,

    // Status
    status: "Released",
    projectType: "Game",

    // Visuals
    thumbnail: "/images/projects/thisisblast/Level17.jpg",
    cover: "/images/projects/thisisblast/Level17.jpg",
    screenshots: [
      { image: "/images/projects/thisisblast/Level1.jpg" },
      { image: "/images/projects/thisisblast/Level2.jpg" },
      { image: "/images/projects/thisisblast/Level6.jpg" },
      { image: "/images/projects/thisisblast/Level8.jpg" },
      { image: "/images/projects/thisisblast/Level9.jpg" },
      { image: "/images/projects/thisisblast/Level16.jpg" },
      { image: "/images/projects/thisisblast/Level17.jpg" },
      { image: "/images/projects/thisisblast/Level19.jpg" },
    ],
    videos: [
      {
        type: "video",
        url: "/videos/projects/thisisblast/gameplaylevel17.mp4",
      },
    ],

    // Code Samples
    codeSamples: [
      {
        title: "Core Game Objects",
        description: "Core Blocks Implementation",
        files: [
          {
            name: "ColorBlock",
            path: "/codes/projects/thisisblast/ColorBlock.cs",
          },
          { name: "Shooter", path: "/codes/projects/thisisblast/Shooter.cs" },
        ],
      },
    ],

    // Overview
    overview:
      "A 3D block-based puzzle shooter game where players destroy colored blocks and enemy targets using strategic color-matching mechanics, animated interactions, and dynamic grid systems.",
    features: [
      "Developed a casual puzzle shooter inspired by This Is Blast!, featuring color-matching mechanics, destructible blocks, enemy targets, cascading block-drop systems, and dynamic level progression.",
      "Built a modular gameplay architecture using layered grid systems, object pooling, ScriptableObjects, and event-driven design patterns to improve scalability, maintainability, and runtime performance.",
      "Implemented responsive visual feedback systems including DOTween animations, particle effects, wobble shaders, block destruction effects, and enemy explosion sequences to enhance player engagement.",
      "Created a custom Unity Editor level-design tool using UI Toolkit, enabling visual block placement, multi-layer level editing, shooter configuration, and rapid content creation workflows.",
    ],

    // Classification
    genres: ["Puzzle"],
    platforms: [{ name: "Android" }],

    // Technology
    engine: "Unity",
    languages: ["C#"],
    technologies: [
      { name: "Unity", category: "Engine" },
      { name: "C#", category: "Language" },
      { name: "ScriptableObjects", category: "Architecture" },
      { name: "State Machines", category: "Pattern" },
      { name: "DOTween", category: "Package" },
    ],
    architecture: {
      principles: ["SOLID"],
      patterns: ["Observer", "Object Pooling"],
    },

    // Team
    teamSize: 1,
    contributors: [{ name: "Gunaraj Poojary", role: "Gameplay Programmer" }],

    // My Role
    roles: [
      "Gameplay Programmer",
      "Tools Programmer",
      "Game Designer",
      "UI Programmer",
    ],
    contributions: [
      {
        category: "Tools",
        items: [
          "Designed and developed custom level editor tool using UI Toolkit",
        ],
      },
      {
        category: "Gameplay",
        items: ["Implemented core mechanics of the game"],
      },
    ],

    // Engineering
    challenges: [],
    lessonsLearned: [
      "Learned how to make designer-friendly tools to help boost productivity",
    ],

    // Timeline
    duration: {
      start: "2026-04",
      end: "2026-05",
    },

    // Editor Tools
    editorTools: [
      {
        title: "Level Editor",
        description:
          "A custom Unity Editor window built with UI Toolkit that enables visual block placement, multi-layer level editing, and shooter configuration — designed to let designers build levels without touching code.",
        howToUse:
          "Open the tool via Unity menu: Tools > Level Editor. Select a layer, choose a block color from the palette, and click cells in the grid to place blocks. Use the shooter panel to configure the shooter queue. Press Save to serialize the level as a ScriptableObject.",
        screenshots: [
          {
            image: "/images/projects/thisisblast/BlockPalette.png",
            caption: "Block palette and grid view",
          },
          {
            image: "/images/projects/thisisblast/EditorToolSnapshot.png",
            caption: "Level Editow Window",
          },
          {
            image: "/images/projects/thisisblast/ShooterPalette.png",
            caption: "Shooter configuration panel",
          },
          {
            image: "/images/projects/thisisblast/LevelData.png",
            caption: "Level Data in ScriptableObject",
          },
        ],
      },
    ],

    // Links
    links: {
      repository: {
        github: "https://github.com/GunarajPoojary/Unity3D-This-Is-A-Blast",
      },
    },
  },

  // Dynamic Inventory System
  {
    slug: "dynamic-inventory-system",
    title: "Dynamic-Inventory-System",
    subtitle: "A Gameplay System",
    featured: true,
    order: 2,

    // Status
    status: "Released",
    projectType: "Gameplay System",

    // Visuals
    thumbnail: "/images/projects/inventorysystem/thumb.webp",
    cover: "/images/projects/inventorysystem/cover.webp",
    screenshots: [
      { image: "/images/projects/inventorysystem/screenshot1.webp" },
      { image: "/images/projects/inventorysystem/screenshot2.webp" },
    ],
    videos: [
      { type: "video", url: "/videos/inventorysystem/gameplay1.mp4" },
      { type: "video", url: "/videos/inventorysystem/gameplay2.mp4" },
    ],

    // Overview
    overview:
      "A modular inventory model, a presenter that mediates between model & view, a fully featured UI (tabs, grid, overview, quantity selector), a shop generated from ScriptableObjects, and DOTween-powered UI polish.",
    features: [
      "Three item categories: Weapons (non-stackable), Armor (non-stackable), Resources (stackable)",
      "Stack handling for resources with ItemStack helper",
      "Automatic compaction of inventory after removals (shifts items left)",
      "Tab-based UI with capacity counters (e.g. 12/40)",
      "Auto-selection of first occupied slot when opening/switching tabs",
      "Shop generated from ScriptableObject database (SOItemDatabase)",
      "DOTween-based UI polish: button press/hover, slot select scale, popup animations",
      "ScriptableObject-driven animation configuration (SOTweenButtonConfig)",
      "Event-driven communication via GameEvents (decoupled systems)",
      "MVP (Model–View–Presenter) structure for clean separation and testability",
    ],

    // Classification
    genres: ["Horror", "Platform"],
    platforms: [{ name: "Windows" }],

    // Technology
    engine: "Unity",
    languages: ["C#"],
    technologies: [
      { name: "Unity", category: "Engine" },
      { name: "C#", category: "Language" },
      { name: "ScriptableObjects", category: "Architecture" },
      { name: "State Machines", category: "Pattern" },
      { name: "DOTween", category: "Package" },
    ],
    architecture: {
      principles: ["SOLID"],
      patterns: ["Observer", "Object Pooling"],
    },

    // Team
    teamSize: 1,
    contributors: [{ name: "Gunaraj Poojary", role: "Gameplay Programmer" }],

    // My Role
    roles: [
      "Gameplay Programmer",
      "Tools Programmer",
      "Game Designer",
      "UI Programmer",
    ],
    contributions: [
      {
        category: "Gameplay",
        items: ["Implemented core mechanics of the game"],
      },
    ],

    // Engineering
    challenges: [],
    lessonsLearned: [],

    // Timeline
    duration: {
      start: "2025-04",
      end: "2025-05",
    },

    // Code Samples
    codeSamples: [
      {
        title: "Gameplay Mechanic",
        description: "Inventory System",
        files: [
          {
            name: "Inventory Model",
            path: "/codes/projects/inventorysystem/Inventory.cs",
          },
          {
            name: "Inventory Presenter",
            path: "/codes/projects/inventorysystem/InventoryPresenter.cs",
          },
          {
            name: "Inventory Manager",
            path: "/codes/projects/inventorysystem/InventoryManager.cs",
          },
          {
            name: "Item Stack",
            path: "/codes/projects/inventorysystem/ItemStack.cs",
          },
          {
            name: "Item Configuration",
            path: "/codes/projects/inventorysystem/SOItemConfig.cs",
          },
          {
            name: "Inventory UI",
            path: "/codes/projects/inventorysystem/UIInventory.cs",
          },
          {
            name: "Inventory Item Slot",
            path: "/codes/projects/inventorysystem/UIInventoryItemSlot.cs",
          },
        ],
      },
    ],

    // Links
    links: {
      repository: {
        github:
          "https://github.com/GunarajPoojary/Unity3D-Dynamic-Inventory-System",
      },
    },
  },

  // Twisted Attraction
  {
    slug: "twisted-attraction",
    title: "Twisted-Attraction",
    subtitle: "A 2D Horror Sidescroller",
    featured: true,
    order: 3,

    // Status
    status: "Released",
    projectType: "Game",

    // Visuals
    thumbnail: "/images/projects/twistedattraction/thumb.webp",
    cover: "/images/projects/twistedattraction/cover.webp",
    screenshots: [
      { image: "/images/projects/twistedattraction/screenshot1.webp" },
      { image: "/images/projects/twistedattraction/screenshot2.webp" },
    ],
    videos: [
      { type: "video", url: "/videos/twistedattraction/gameplay1.mp4" },
      { type: "video", url: "/videos/twistedattraction/gameplay2.mp4" },
    ],

    // Overview
    overview:
      "Player finds himself trapped in a gloomy circus and the goal is to find a way out.",
    features: ["2D Character Movement", "Interaction system"],

    // Classification
    genres: ["Horror", "Platform"],
    platforms: [{ name: "Windows" }],

    // Technology
    engine: "Unity",
    languages: ["C#"],
    technologies: [
      { name: "Unity", category: "Engine" },
      { name: "C#", category: "Language" },
      { name: "ScriptableObjects", category: "Architecture" },
      { name: "State Machines", category: "Pattern" },
      { name: "DOTween", category: "Package" },
    ],
    architecture: {
      principles: ["SOLID"],
      patterns: ["Observer", "Object Pooling"],
    },

    // Team
    teamSize: 1,
    contributors: [{ name: "Gunaraj Poojary", role: "Gameplay Programmer" }],

    // My Role
    roles: [
      "Gameplay Programmer",
      "Tools Programmer",
      "Game Designer",
      "UI Programmer",
    ],
    contributions: [
      {
        category: "Gameplay",
        items: ["Implemented core mechanics of the game"],
      },
    ],

    // Engineering
    challenges: [],
    lessonsLearned: [],

    // Timeline
    duration: {
      start: "2025-04",
      end: "2025-05",
    },

    // Code Samples
    codeSamples: [
      {
        title: "Core Gameplay Mechanics",
        description: "Character movement and interaction system",
        files: [
          {
            name: "CharacterController",
            path: "/codes/twistedattraction/CharacterController.cs",
          },
          {
            name: "CharacterInteraction",
            path: "/codes/twistedattraction/CharacterInteraction.cs",
          },
        ],
      },
    ],

    // Links
    links: {
      playable: {
        itch: "https://servorgul.itch.io/twisted-attraction",
      },
    },
  },
];
