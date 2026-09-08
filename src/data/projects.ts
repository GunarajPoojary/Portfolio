import type { Project } from "@/types";

export const projects: Project[] = [
/*
  {
    slug: "this-is-blast-clone",
    title: "This Is Blast! Clone",
    subtitle: "A 3D block-based puzzle shooter",
    featured: true,
    order: 1,

    status: "Released",
    projectType: "Game",

    playableEmbed: {
    url: "/games/my-unity-game/index.html",
    aspectRatio: "16/9",
    buildSize: "62 MB",
  },
  
    thumbnail: "/images/projects/thisisblast/Level17.jpg",
    cover: "/images/projects/thisisblast/Level17.jpg",
    screenshots: [
      {
        image: "/images/projects/thisisblast/Level1.jpg",
        caption: "Level 1",
      },
      {
        image: "/images/projects/thisisblast/Level2.jpg",
        caption: "Level 2",
      },
      {
        image: "/images/projects/thisisblast/Level6.jpg",
        caption: "Level 6",
      },
      {
        image: "/images/projects/thisisblast/Level8.jpg",
        caption: "Level 8",
      },
      {
        image: "/images/projects/thisisblast/Level9.jpg",
        caption: "Level 9",
      },
      {
        image: "/images/projects/thisisblast/Level16.jpg",
        caption: "Level 16",
      },
      {
        image: "/images/projects/thisisblast/Level16WithGuide.jpg",
        caption: "Connected Shooter Type Tutorial",
      },
      {
        image: "/images/projects/thisisblast/Level17.jpg",
        caption: "Level 17",
      },
      {
        image: "/images/projects/thisisblast/Level19.jpg",
        caption: "Level 19",
      },
    ],
    videos: [
      {
        type: "video",
        url: "/videos/projects/thisisblast/gameplaylevel17.mp4",
        caption: "Level 17 gameplay",
      },
      {
        type: "drive",
        url: "https://drive.google.com/file/d/1WTmm501YAIn5FYw4fGZttcogTjcHBAsW/view?usp=sharing",
        caption: "Level 1-20 gameplay",
      },
    ],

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

    overview:
      "A 3D mobile puzzle shooter built in Unity featuring the complete gameplay loop, progression systems, tutorials, and polished player experience.",
    features: [
      "Designed and developed a complete vertical slice containing the first 20 playable levels.",
      "Created engaging color-matching puzzle gameplay with progressively challenging levels.",
      "Implemented multiple block types with unique behaviors and mechanics to increase gameplay variety.",
      "Designed a shooter merge mechanic that rewards strategic planning and resource management.",
      "Built a progression system introducing new mechanics and features as players advance.",
      "Developed an interactive tutorial system to onboard new players through gameplay.",
      "Implemented win/lose conditions, rewards, and level progression.",
      "Created responsive UI, animations, and visual feedback to improve game feel and player satisfaction.",
      "Optimized gameplay systems and assets to ensure smooth performance on mobile devices.",
      "Built reusable tools and workflows that accelerated level creation and future content development.",
    ],

    // Classification
    genres: ["Puzzle"],
    platforms: [{ name: "Android" }],

    // Technology
    engine: "Unity",
    languages: ["C#"],
    technologies: [
      { name: "ScriptableObjects", category: "Architecture" },
      { name: "Particle System", category: "Package" },
      { name: "Editor Scripting", category: "Tool" },
      { name: "Unity UI (UGUI)", category: "Tool" },
      { name: "DOTween", category: "Package" },
    ],
    architecture: {
      principles: ["SOLID", "OOP"],
      patterns: ["Observer", "Object Pooling"],
    },

    // Team
    teamSize: 1,
    contributors: [{ name: "Gunaraj Poojary", role: "Game Developer" }],

    // My Role
    roles: ["Game Developer"],
    contributions: [
      {
        category: "Tools",
        items: [
          "Designed and developed custom level editor tool using UI Toolkit",
        ],
      },
      {
        category: "Gameplay",
        items: ["Built a vertical slice clone containing first 20 levels of This Is Blast! game"],
      },
    ],

    // Engineering
    challenges: [
      {
        challenge: "Low FPS due to usage high poly count 3D models",
        action: "Reduced poly counts on 3D models using Blender",
        result: "Boosted FPS significantly",
      },
    ],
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
          "The Level Editor is a tool used to create and edit levels for This is Blast. It allows you to place blocks, configure shooters, adjust level settings, and organize levels without editing data manually.",
        howToUse: `
        Open the tool from **Tools > Level Editor**.
        Create a new level entry or select an existing one, then assign a Level Data asset.
        Configure the level settings such as Level Index, Block Layers, Block Rows, Docks, and Shooter Grid Size.
        Drag Block Palette and Shooter Palette assets into their respective palette sections.
        Select the layer you want to edit from the Layers panel.
        Click a block or shooter palette to make it the active selection.
        Left-click on the grid to place blocks or shooters, and right-click to erase them.
        Use the mouse wheel to zoom the editor canvas for easier editing.
        Check the Status panel to ensure the number of blocks matches the required shooter ammo.
        Save the project to persist the changes made to the level assets.
        `,
        screenshots: [
          {
            image: "/images/projects/thisisblast/BlockPalette.png",
            caption: "Block palette and grid view",
          },
          {
            image: "/images/projects/thisisblast/EditorToolSnapshot.png",
            caption: "Level Editor Window",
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
  },
  */

  // Dynamic Inventory System
  // {
  //   slug: "dynamic-inventory-system",
  //   title: "Dynamic Inventory System",
  //   subtitle: "A Gameplay System",
  //   featured: true,
  //   order: 2,

  //   status: "Released",
  //   projectType: "Gameplay System",

  //   thumbnail: "/images/projects/inventorysystem/inventory-system-preview.png",
  //   cover: "/images/projects/inventorysystem/inventory-system-preview.png",
  //   videos: [
  //     { type: "video", url: "/videos/projects/inventorysystem/gameplay.mp4" },
  //   ],

  //   overview:
  //     "A modular inventory model, a presenter that mediates between model & view, a fully featured UI (tabs, grid, overview, quantity selector), a shop generated from ScriptableObjects, and DOTween-powered UI polish.",
  //   features: [
  //     "Three item categories: Weapons (non-stackable), Armor (non-stackable), Resources (stackable)",
  //     "Stack handling for resources with ItemStack helper",
  //     "Automatic compaction of inventory after removals (shifts items left)",
  //     "Tab-based UI with capacity counters (e.g. 12/40)",
  //     "Auto-selection of first occupied slot when opening/switching tabs",
  //     "Shop generated from ScriptableObject database (SOItemDatabase)",
  //     "DOTween-based UI polish: button press/hover, slot select scale, popup animations",
  //     "ScriptableObject-driven animation configuration (SOTweenButtonConfig)",
  //     "Event-driven communication via GameEvents (decoupled systems)",
  //     "MVP (Model–View–Presenter) structure for clean separation and testability",
  //   ],

  //   // Classification
  //   genres: ["RPG"],
  //   platforms: [{ name: "Windows" }],

  //   // Technology
  //   engine: "Unity 6",
  //   languages: ["C#"],
  //   technologies: [
  //     { name: "ScriptableObjects", category: "Architecture" },
  //     { name: "Unity UI (UGUI)", category: "Tool" },
  //     { name: "DOTween", category: "Package" },
  //   ],
  //   architecture: {
  //     principles: ["SOLID", "OOP"],
  //     patterns: ["Observer", "Object Pooling", "MVP"],
  //   },

  //   // Team
  //   teamSize: 1,
  //   contributors: [{ name: "Gunaraj Poojary", role: "Gameplay Programmer" }],

  //   // My Role
  //   roles: ["Gameplay Programmer", "UI Programmer"],
  //   contributions: [
  //     {
  //       category: "Gameplay",
  //       items: ["Implemented core mechanics"],
  //     },
  //   ],

  //   // Timeline
  //   duration: {
  //     start: "2025-04",
  //     end: "2025-05",
  //   },

  //   codeSamples: [
  //     {
  //       title: "Gameplay System",
  //       description: "Inventory System",
  //       files: [
  //         {
  //           name: "Inventory Model",
  //           path: "/codes/projects/inventorysystem/Inventory.cs",
  //         },
  //         {
  //           name: "Inventory Presenter",
  //           path: "/codes/projects/inventorysystem/InventoryPresenter.cs",
  //         },
  //         {
  //           name: "Inventory Manager",
  //           path: "/codes/projects/inventorysystem/InventoryManager.cs",
  //         },
  //         {
  //           name: "Item Stack",
  //           path: "/codes/projects/inventorysystem/ItemStack.cs",
  //         },
  //         {
  //           name: "Item Configuration",
  //           path: "/codes/projects/inventorysystem/SOItemConfig.cs",
  //         },
  //         {
  //           name: "Inventory UI",
  //           path: "/codes/projects/inventorysystem/UIInventory.cs",
  //         },
  //         {
  //           name: "Inventory Item Slot",
  //           path: "/codes/projects/inventorysystem/UIInventoryItemSlot.cs",
  //         },
  //       ],
  //     },
  //   ],

  //   // Links
  //   links: {
  //     repository: {
  //       github:
  //         "https://github.com/GunarajPoojary/Unity3D-Dynamic-Inventory-System",
  //     },
  //   },
  // },

  // // Interaction System
  // {
  //   slug: "interaction-system",
  //   title: "Interaction System",
  //   subtitle: "A gameplay mechanic",
  //   featured: false,
  //   order: 3,

  //   status: "Released",
  //   projectType: "Gameplay Mechanic",

  //   thumbnail:
  //     "/images/projects/interactionsystem/interaction-system-preview.png",
  //   cover: "/images/projects/interactionsystem/interaction-system-preview.png",
  //   videos: [
  //     { type: "video", url: "/videos/projects/interactionsystem/gameplay.mp4" },
  //   ],

  //   overview:
  //     "A robust and extensible interaction system for third-person Unity games, designed to manage interactions with objects like chests, doors, NPCs, and in-world UI prompts. Built with modular architecture using ScriptableObjects for event-driven communication and clean separation between gameplay logic, input, and UI systems.",
  //   features: [
  //     "Third-person camera system with smooth player-controlled rotation using Cinemachine.",
  //     "Modular interaction framework using IInteractable interface and ScriptableObject event channels.",
  //     "Visual feedback system with outline highlights and floating UI prompts.",
  //     "Event-driven architecture ensuring decoupled communication between systems.",
  //     "Example interactable objects including chests, doors, computers, and NPCs.",
  //     "Input handling powered by Unity's New Input System with flexible device bindings.",
  //     "Billboard UI system that maintains camera-facing orientation.",
  //     "Animation integration with DOTween for smooth object interactions.",
  //   ],

  //   // Classification
  //   platforms: [{ name: "Windows" }],

  //   // Technology
  //   engine: "Unity 6",
  //   languages: ["C#"],
  //   technologies: [
  //     { name: "ScriptableObjects", category: "Architecture" },
  //     { name: "State Machines", category: "Pattern" },
  //     { name: "DOTween", category: "Package" },
  //   ],
  //   architecture: {
  //     principles: ["SOLID"],
  //     patterns: ["Observer", "Object Pooling"],
  //   },

  //   // Team
  //   teamSize: 1,
  //   contributors: [{ name: "Gunaraj Poojary", role: "Gameplay Programmer" }],

  //   // My Role
  //   roles: ["Gameplay Programmer"],
  //   contributions: [
  //     {
  //       category: "Gameplay",
  //       items: ["Implemented core mechanics of the game"],
  //     },
  //   ],

  //   // Timeline
  //   duration: {
  //     start: "2025-09",
  //     end: "2025-09",
  //   },

  //   codeSamples: [
  //     {
  //       title: "Core Gameplay Mechanics",
  //       description: "Character interaction system",
  //       files: [
  //         {
  //           name: "Chest",
  //           path: "/codes/projects/interactionsystem/Chest.cs",
  //         },
  //         {
  //           name: "Door",
  //           path: "/codes/projects/interactionsystem/Door.cs",
  //         },
  //         {
  //           name: "DoorComputer",
  //           path: "/codes/projects/interactionsystem/DoorComputer.cs",
  //         },
  //         {
  //           name: "IInteractable",
  //           path: "/codes/projects/interactionsystem/IInteractable.cs",
  //         },
  //         {
  //           name: "Interactor",
  //           path: "/codes/projects/interactionsystem/Interactor.cs",
  //         },
  //       ],
  //     },
  //   ],

  //   // Links
  //   links: {
  //     repository: {
  //       github:
  //         "https://github.com/GunarajPoojary/Unity3D-ThirdPerson_Interaction",
  //     },
  //   },
  // },

//   {
//     slug: "platformer-movement-controller",
//     title: "Platformer Movement Controller",
//     subtitle: "A pixel platformer character controller",
//     featured: true,
//     order: 1,
// // webgl link: https://play.unity.com/en/games/6e37d9a5-df1f-4320-bbaf-26f9ab28ce8e/platformer-character-movement
//     status: "Released",
//     projectType: "Gameplay Mechanic",
  
//     thumbnail: "/images/projects/thisisblast/Level17.jpg",
//     cover: "/images/projects/thisisblast/Level17.jpg",
//     screenshots: [
//       {
//         image: "/images/projects/thisisblast/Level1.jpg",
//         caption: "Level 1",
//       },
//       {
//         image: "/images/projects/thisisblast/Level2.jpg",
//         caption: "Level 2",
//       },
//       {
//         image: "/images/projects/thisisblast/Level6.jpg",
//         caption: "Level 6",
//       },
//       {
//         image: "/images/projects/thisisblast/Level8.jpg",
//         caption: "Level 8",
//       },
//       {
//         image: "/images/projects/thisisblast/Level9.jpg",
//         caption: "Level 9",
//       },
//       {
//         image: "/images/projects/thisisblast/Level16.jpg",
//         caption: "Level 16",
//       },
//       {
//         image: "/images/projects/thisisblast/Level16WithGuide.jpg",
//         caption: "Connected Shooter Type Tutorial",
//       },
//       {
//         image: "/images/projects/thisisblast/Level17.jpg",
//         caption: "Level 17",
//       },
//       {
//         image: "/images/projects/thisisblast/Level19.jpg",
//         caption: "Level 19",
//       },
//     ],
//     videos: [
//       {
//         type: "video",
//         url: "/videos/projects/thisisblast/gameplaylevel17.mp4",
//         caption: "Level 17 gameplay",
//       },
//       {
//         type: "drive",
//         url: "https://drive.google.com/file/d/1WTmm501YAIn5FYw4fGZttcogTjcHBAsW/view?usp=sharing",
//         caption: "Level 1-20 gameplay",
//       },
//     ],

//     codeSamples: [
//       {
//         title: "Core Game Objects",
//         description: "Core Blocks Implementation",
//         files: [
//           {
//             name: "ColorBlock",
//             path: "/codes/projects/thisisblast/ColorBlock.cs",
//           },
//           { name: "Shooter", path: "/codes/projects/thisisblast/Shooter.cs" },
//         ],
//       },
//     ],

//     overview:
//       "A 3D mobile puzzle shooter built in Unity featuring the complete gameplay loop, progression systems, tutorials, and polished player experience.",
//     features: [
//       "Designed and developed a complete vertical slice containing the first 20 playable levels.",
//       "Created engaging color-matching puzzle gameplay with progressively challenging levels.",
//       "Implemented multiple block types with unique behaviors and mechanics to increase gameplay variety.",
//       "Designed a shooter merge mechanic that rewards strategic planning and resource management.",
//       "Built a progression system introducing new mechanics and features as players advance.",
//       "Developed an interactive tutorial system to onboard new players through gameplay.",
//       "Implemented win/lose conditions, rewards, and level progression.",
//       "Created responsive UI, animations, and visual feedback to improve game feel and player satisfaction.",
//       "Optimized gameplay systems and assets to ensure smooth performance on mobile devices.",
//       "Built reusable tools and workflows that accelerated level creation and future content development.",
//     ],

//     // Classification
//     genres: ["Puzzle"],
//     platforms: [{ name: "Android" }],

//     // Technology
//     engine: "Unity",
//     languages: ["C#"],
//     technologies: [
//       { name: "ScriptableObjects", category: "Architecture" },
//       { name: "Particle System", category: "Package" },
//       { name: "Editor Scripting", category: "Tool" },
//       { name: "Unity UI (UGUI)", category: "Tool" },
//       { name: "DOTween", category: "Package" },
//     ],
//     architecture: {
//       principles: ["SOLID", "OOP"],
//       patterns: ["Observer", "Object Pooling"],
//     },

//     // Team
//     teamSize: 1,
//     contributors: [{ name: "Gunaraj Poojary", role: "Game Developer" }],

//     // My Role
//     roles: ["Game Developer"],
//     contributions: [
//       {
//         category: "Tools",
//         items: [
//           "Designed and developed custom level editor tool using UI Toolkit",
//         ],
//       },
//       {
//         category: "Gameplay",
//         items: ["Built a vertical slice clone containing first 20 levels of This Is Blast! game"],
//       },
//     ],

//     // Engineering
//     challenges: [
//       {
//         challenge: "Low FPS due to usage high poly count 3D models",
//         action: "Reduced poly counts on 3D models using Blender",
//         result: "Boosted FPS significantly",
//       },
//     ],
//     lessonsLearned: [
//       "Learned how to make designer-friendly tools to help boost productivity",
//     ],

//     // Timeline
//     duration: {
//       start: "2026-04",
//       end: "2026-05",
//     },
//   },

//   // Twisted Attraction
//   {
//     slug: "twisted-attraction",
//     title: "Twisted Attraction",
//     subtitle: "A 2D Horror Sidescroller",
//     featured: true,
//     order: 4,

//     status: "Released",
//     projectType: "Game",

//     thumbnail:
//       "/images/projects/twistedattraction/twistedattraction-preview.png",
//     cover: "/images/projects/twistedattraction/twistedattraction-preview.png",

//     overview:
//       "This game was created during the Scream Jam 2025 by the team Fright Club. You play as an escape room technician trapped inside a surreal horror-themed escape room. This staged carnival play, has transformed into a haunted playground filled with living clown props, haunted marionettes and sinister puzzles that test your courage to your bones!",
//     features: [
//       "Challenge you mind by entering uniquely designed rooms, each featuring their own intricate puzzle!",
//       "Experience atmospheric and dark pixel art style paired with rich horror sound elements, pulling you deeper into this nightmare!",
//     ],

//     // Classification
//     genres: ["Horror", "Platform"],
//     platforms: [{ name: "Windows" }, { name: "Web" }],

//     // Technology
//     engine: "Unity",
//     languages: ["C#"],
//     technologies: [
//       { name: "ScriptableObjects", category: "Architecture" },
//       { name: "Input System", category: "Package" },
//     ],
//     architecture: {
//       principles: ["OOP"],
//       patterns: ["Singleton"],
//     },

//     // Team
//     teamSize: 7,
//     contributors: [
//       { name: "Gunaraj Poojary", role: "Programmer" },
//       { name: "Christos Davillas", role: "Game design & Story" },
//       { name: "Zaid Alasfour", role: "Programming and Animations" },
//       { name: "Vangame", role: "Character and enemy art" },
//       { name: "Scinnahun", role: "Background, props and UI art" },
//       { name: "Mao_dev", role: "Music" },
//       { name: "Sofia Olivero", role: "Music and SFX" },
//     ],

//     // My Role
//     roles: ["Programmer"],
//     contributions: [
//       {
//         category: "Gameplay",
//         items: [
//           "Implemented character movement",
//           "Implemented inventory and interaction system",
//         ],
//       },
//     ],

//     // Timeline
//     duration: {
//       start: "2025-10",
//       end: "2025-10",
//     },

//     lessonsLearned: [
//       "Learned how to collaborate effectively under tight jam deadlines.",
//       "Gained experience coordinating across art, music, and programming disciplines in a remote team.",
//     ],

//     // Links
//     links: {
//       playable: {
//         itch: "https://servorgul.itch.io/twisted-attraction",
//       },
//     },
//   },

  // Gravity Manipulatin Puzzle
  // {
  //   slug: "gravity-shift",
  //   title: "Gravity Shift",
  //   subtitle: "A gameplay mechanic",
  //   featured: true,
  //   order: 5,

  //   status: "Released",
  //   projectType: "Gameplay Mechanic",

  //   thumbnail: "/images/projects/gravityshift/gravity-manipulation-preview.png",
  //   cover: "/images/projects/gravityshift/gravity-manipulation-preview.png",
  //   videos: [
  //     { type: "video", url: "/videos/projects/gravityshift/gameplay.mp4" },
  //   ],

  //   overview:
  //     "A physics-based puzzle prototype where players manipulate gravity directions to navigate challenging environments and collect objectives within time constraints. Features innovative hologram preview system for visualizing gravity shifts before applying them, demonstrating creative physics manipulation and player control mechanics within Unity.",
  //   features: [
  //     "Dynamic gravity shift system with real-time preview visualization using holographic projections.",
  //     "Free-fall detection system that monitors player safety and triggers appropriate game states.",
  //     "Collectible cube system driving game progression with score tracking and completion detection.",
  //     "Event-driven architecture using ScriptableObjects for decoupled system communication.",
  //     "Physics-based navigation requiring strategic planning and spatial reasoning skills.",
  //   ],

  //   // Classification
  //   genres: ["Puzzle"],
  //   platforms: [{ name: "Windows" }],

  //   // Technology
  //   engine: "Unity 2020.3 LTS",
  //   languages: ["C#"],
  //   technologies: [
  //     { name: "Cinemachine", category: "Package" },
  //     { name: "Input System", category: "Package" },
  //   ],
  //   architecture: {
  //     principles: ["OOP"],
  //     patterns: ["Observer", "Object Pooling"],
  //   },

  //   // Team
  //   teamSize: 1,
  //   contributors: [{ name: "Gunaraj Poojary", role: "Gameplay Programmer" }],

  //   // My Role
  //   roles: ["Gameplay Programmer"],
  //   contributions: [
  //     {
  //       category: "Gameplay",
  //       items: ["Prototyped gravity shift"],
  //     },
  //   ],

  //   // Timeline
  //   duration: {
  //     start: "2025-05",
  //     end: "2025-05",
  //   },

  //   codeSamples: [
  //     {
  //       title: "Core Gameplay Mechanics",
  //       description: "Gravity Shifting",
  //       files: [
  //         {
  //           name: "GravityShift",
  //           path: "/codes/projects/gravityshift/GravityShift.cs",
  //         },
  //         {
  //           name: "PlayerController",
  //           path: "/codes/projects/gravityshift/PlayerController.cs",
  //         },
  //       ],
  //     },
  //   ],

  //   // Links
  //   links: {
  //     repository: {
  //       github: "https://github.com/GunarajPoojary/Gravity_Manipulation_Puzzle",
  //     },
  //   },
  // },

  // Universary
  // {
  //   slug: "universary",
  //   title: "Universary",
  //   subtitle: "A Puzzle Adventure Jam Game",
  //   featured: false,
  //   order: 6,

  //   status: "Released",
  //   projectType: "Jam Game",

  //   thumbnail: "/images/projects/universary/Universary.png",
  //   cover: "/images/projects/universary/Universary.png",
  //   screenshots: [
  //     { image: "/images/projects/universary/image_2.png" },
  //     { image: "/images/projects/universary/image_3.png" },
  //     { image: "/images/projects/universary/image_4.png" },
  //   ],

  //   overview:
  //     "A Prototype created for the Unity 20th Anniversary Game Jam 2025. You play as a curious girl running through a collection of Unity's free asset scenes, exploring different eras, fixing small problems, and racing to reach the final celebration party. It's a fast journey through Unity's legacy of free assets: characters, props, terrains, dungeons, and sci-fi labs, all packed into one chaotic tribute.",

  //   // Classification
  //   genres: ["Adventure", "Puzzle"],
  //   platforms: [{ name: "HTML5" }],

  //   // Technology
  //   engine: "Unity 6",
  //   languages: ["C#"],
  //   technologies: [
  //     { name: "Cinemachine 3", category: "Package" },
  //     { name: "Input System", category: "Package" },
  //     { name: "Unity Version Control", category: "Collaboration" },
  //   ],
  //   architecture: {
  //     principles: ["OOP"],
  //     patterns: ["StateMachine", "Singleton"],
  //   },

  //   // Team
  //   teamSize: 1,
  //   contributors: [{ name: "Gunaraj Poojary", role: "Gameplay Programmer" }],

  //   // My Role
  //   roles: ["Gameplay Programmer"],
  //   contributions: [
  //     {
  //       category: "Gameplay",
  //       items: [
  //         "Implemented Third-person player movement using Cinemachine and Unity's Input System.",
  //         "Implemented Player Interaction System for picking up items.",
  //         "Implemented Enemy behaviour which contains patrol and chase behaviour and uses raycast based detection to detect player.",
  //       ],
  //     },
  //   ],

  //   // Timeline
  //   duration: {
  //     start: "2025-11",
  //     end: "2025-11",
  //   },

  //   // Links
  //   links: {
  //     playable: {
  //       itch: "https://mepadev.itch.io/universary",
  //     },
  //   },
  // },

  // // RealFit
  // {
  //   slug: "realfit",
  //   title: "RealFit",
  //   subtitle: "A Fitness Tracking Mobile App",
  //   featured: false,
  //   order: 7,

  //   status: "Cancelled",
  //   projectType: "App",

  //   thumbnail: "/images/projects/project-preview-placeholder.png",
  //   cover: "/images/projects/project-preview-placeholder.png",

  //   screenshots: [
  //     {
  //       image: "/images/projects/realfit/screenshot-1.jpg",
  //       caption: "Register Screen",
  //     },
  //     {
  //       image: "/images/projects/realfit/screenshot-2.png",
  //       caption: "Food Dairy Screen",
  //     },
  //     {
  //       image: "/images/projects/realfit/screenshot-3.jpg",
  //       caption: "BMR Result Screen",
  //     },
  //     {
  //       image: "/images/projects/realfit/screenshot-4.jpg",
  //       caption: "Home Screen",
  //     },
  //     {
  //       image: "/images/projects/realfit/screenshot-5.jpg",
  //       caption: "Fitness Trackers",
  //     },
  //     {
  //       image: "/images/projects/realfit/screenshot-6.jpg",
  //       caption: "Exercise Preferences Configuration",
  //     },
  //     {
  //       image: "/images/projects/realfit/screenshot-7.jpg",
  //       caption: "Food Selection",
  //     },
  //     {
  //       image: "/images/projects/realfit/screenshot-8.jpg",
  //       caption: "Diet Nutrition Brief Screen",
  //     },
  //     {
  //       image: "/images/projects/realfit/screenshot-9.jpg",
  //       caption: "AI Recommended Meals",
  //     },
  //     {
  //       image: "/images/projects/realfit/screenshot-10.jpg",
  //       caption: "Exercise Screen",
  //     },
  //   ],

  //   overview:
  //     "A fitness and wellness application designed to help users achieve health goals through interactive workouts, personalized diet plans, and AI-powered motion tracking. Built with Unity, the app integrates real-time pose estimation and gamification to keep users motivated.",

  //   // Classification
  //   genres: ["Health & Fitness"],
  //   platforms: [{ name: "Android" }, { name: "IOS" }],

  //   // Technology
  //   engine: "Unity 2022.3",
  //   languages: ["C#"],
  //   technologies: [
  //     { name: "Firebase", category: "SDK" },
  //     { name: "Custom Backend API", category: "Third Party API" },
  //     { name: "Google REST API", category: "Third Party API" },
  //     { name: "DOTween", category: "Package" },
  //     { name: "Github Desktop", category: "Tool" },
  //     { name: "Responsive UI Design", category: "Design" },
  //   ],
  //   architecture: {
  //     principles: ["OOP"],
  //     patterns: ["Singleton"],
  //   },

  //   // My Role
  //   roles: ["Unity Developer Intern"],
  //   contributions: [
  //     {
  //       category: "Unity Developer",
  //       items: [
  //         "Built a smart workout feature that tracks users' exercises in real time and provides personalized workout suggestions based on their movements.",
  //         "Developed user profile and health features that collect information such as height, weight, fitness goals, and health conditions to create a more personalized fitness experience.",
  //         "Created preference settings that allow users to customize their workout routines and dietary recommendations according to their individual needs and lifestyle.",
  //         "Connected the app with Google Fit so users can automatically sync their fitness activities and health data in one place.",
  //         "Designed and implemented an engaging, user-friendly interface with smooth screen transitions and interactive animations to improve the overall user experience.",
  //         "Developed a Food Diary that helps users record their daily meals, monitor calorie intake, and understand their nutrition through detailed meal tracking.",
  //         "Improved the app's speed, responsiveness, and reliability while ensuring different features worked together smoothly to provide a seamless user experience.",
  //       ],
  //     },
  //   ],

  //   // Engineering
  //   challenges: [
  //     {
  //       challenge:
  //         "Build size was high due to unoptimized texture import settings and high-quality sprite assets.",
  //       action:
  //         "Optimized Unity texture import settings by configuring platform-specific Texture Overrides, using ASTC compression for Android and iOS, disabling unnecessary mipmaps, and selecting appropriate compression quality for sprite assets.",
  //       result:
  //         "Reduced build size and texture memory usage while maintaining visual quality.",
  //     },
  //   ],

  //   // Timeline
  //   duration: {
  //     start: "2024-09",
  //     end: "2025-03",
  //   },
  // },

  // // Project Galactic Adventure
  // {
  //   slug: "project-galactic-adventure",
  //   title: "Project Galactic Adventure",
  //   subtitle: "A Space Simulation Game",
  //   featured: false,
  //   order: 8,

  //   status: "In Progress",
  //   projectType: "Game",

  //   thumbnail: "/images/projects/project-preview-placeholder.png",
  //   cover: "/images/projects/project-preview-placeholder.png",

  //   overview:
  //     "A City Builder and Colony Sim game about building and running your very own space station. Cater to civilians and outlaws alike, defend your station from hostile aliens and factions, and establish a radiant beacon in the vastness of the cosmos.",

  //   // Classification
  //   genres: ["Simulation"],
  //   platforms: [{ name: "PC" }],

  //   // Technology
  //   engine: "Unity 6000.0.63f1",
  //   languages: ["C#"],
  //   technologies: [
  //     { name: "Cinemachine 3", category: "Package" },
  //     { name: "ScriptableObjects", category: "Architecture" },
  //     { name: "A* Pathfinding", category: "AI" },
  //     { name: "Version Control System", category: "Collaboration" },
  //   ],

  //   // My Role
  //   roles: ["Game Programmer Intern"],
  //   teamSize: 4,
  //   contributors: [
  //     { name: "Gunaraj Poojary", role: "Game Programmer Intern" },
  //   ],
  //   contributions: [
  //     {
  //       category: "Game Programmer",
  //       items: [
  //         "Designed and implemented a multi-layered Star Navigation System including Galaxy Map, Star System Map, Star Location Map, and Harbor docking interface.",
  //         "Developed a state-driven camera architecture using Cinemachine 3, where each navigation layer operates with independent camera behaviors and skyboxes.",
  //         "Built a custom StarNavigationGenerator (MonoBehaviour) editor tool allowing designers to procedurally configure star systems in Edit Mode without entering Play Mode.",
  //         "Implemented A* pathfinding for spaceship navigation across the Star Map layer.",
  //         "Designed a modular Mission System within Star Locations, supporting multiple mission types such as Mining, Dungeon Combat, and Invasion scenarios.",
  //       ],
  //     },
  //   ],

  //   // Engineering
  //   challenges: [
  //     {
  //       challenge:
  //         "The team wanted to test different camera behaviours for different map and i modifying camera controller each time they asked.",
  //       action:
  //         "Switched to StateMachine where each state uses different camera behaviours using composition and camera behaviour can be added or removed.",
  //       result: "Adding and removing camera behaviour became easy.",
  //     },
  //   ],

  //   // Timeline
  //   duration: {
  //     start: "2025-12",
  //     end: "2026-01",
  //   },

  //   lessonsLearned: [
  //     "Learned how to collaborate with designers and QA Testers effectively.",
  //   ],
  // },
];
