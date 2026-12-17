export type ExternalLink = {
    label: string;
    url: string;
};

export type Project = {
    slug: string;
    title: string;
    cardBlurb: string;
    description: string;
    skills: string[];
    cardSkills?: string[]; // short tag list for the small home cards; falls back to skills
    githubUrl: string;
    videoSrc?: string;
    poster?: string;
    externalLink?: ExternalLink;
    highlight?: string; // award callout, shown in light bronze
    status?: string; // status callout, shown in green
};

export const Projects: Project[] = [
    {
        slug: "custom-engine",
        title: "Custom Game Engine",
        cardBlurb: "A constantly growing C++20 game engine built from scratch, with a hand-written Vulkan renderer, ray-traced shadows, physics and networking.",
        description:
            "This is the constantly growing custom game engine I'm building in C++20, which started as an ECS and a renderer and has since picked up physics and networking.\n" +
            "\n" +
            "Game objects live in an ECS, a layout that packs data together so the engine can process many objects quickly. The graphics run on a hand-written Vulkan renderer with lighting, a skybox and ray-traced shadows.\n" +
            "\n" +
            "You can pick up and drag objects with the physics system, and the networking lets players join a server and send input. I also built my own tools to measure and debug the engine, including a memory leak monitor, a profiler and a set of tests.\n" +
            "\n" +
            "Collision between shapes, audio and a debug UI are next.",
        skills: ["C++20", "Vulkan", "ECS", "Networking", "Physics", "SDL3"],
        githubUrl: "https://github.com/Vakarian-S/2026_GameEngines5",
        videoSrc: "https://www.youtube.com/embed/5NmnNWHyu_U",
        poster: "/engine-title-card.png",
        status: "In active development",
    },
    {
        slug: "free-fall",
        title: "Free Fall",
        cardBlurb: "A multiplayer Unreal Engine 5 racing game set in a post-apocalyptic world where buildings collapse around the track. Built by a 15+ person cross-disciplinary team and played with an Asetek racing wheel.",
        description:
            "Free Fall is a multiplayer racing game set in a post-apocalyptic world, where buildings collapse around the track using Unreal's Chaos destruction system. It was built in Unreal Engine 5 over four months by a team of 15+ game programming and 3D Animation students, and it won 3rd place for the People's Choice Award at the Level Up Showcase.\n" +
            "\n" +
            "I led the project as Tech Design and Programming lead. I programmed all of the UI, built the checkpoint and respawn logic, and used C++ to generate a spline in code that tracks each player's race progress. I also helped build the networking, including the replication of effects and of resources such as the nitro boost.\n" +
            "\n" +
            "The game is meant to be played with a racing simulator wheel from Asetek. Since Unreal's Enhanced Input system does not support the wheel, the team integrated it through a custom DLL. I worked on the Blueprint side of that integration, connecting the wheel's inputs to the game's features and adding input behaviors such as press-and-hold actions.",
        skills: ["Unreal Engine 5", "C++", "Blueprints", "Replication", "UI", "Splines", "Hardware Input", "Team Lead"],
        githubUrl: "https://github.com/MattPiet/GAME259_2026_WinterA",
        videoSrc: "https://www.youtube.com/embed/DBT8PXQmHnM",
        externalLink: {
            label: "Game website",
            url: "https://freefallhumber.wixsite.com/free-fall",
        },
        highlight: "3rd Place, Level Up Showcase People's Choice Award",
    },
    {
        slug: "ecengine",
        title: "ECEngine",
        cardBlurb: "C++20/OpenGL engine with an Entity-Component architecture and a chess demo.",
        description:
            "ECEngine is a small 3D game engine I built in C++20 with SDL3 and OpenGL to learn how game engines work under the hood. It follows an Entity-Component (EC) architecture, similar to the actor and component model in Unity and Unreal. Every object in the scene is an actor made of components, such as transform, mesh, shader, material, physics, and collision. Actors can have parents, so the chess pieces follow the board when it moves.\n" +
            "\n" +
            "Scenes are data-driven. An asset manager reads an XML file that lists meshes, shaders, textures, and actor setups, then loads each asset only once so pieces of the same type share it. For lighting, I wrote a GLSL Phong shader that supports up to 8 point lights, including five firework lights that rise, flicker, burst, and fade with randomized colors and timing.\n" +
            "\n" +
            "I also built a collision system that works like a system in ECS: it loops over every actor with collision and physics components, detects sphere and box overlaps, and bounces pieces with a mass-based response. An ImGui panel lets you switch between four cameras, generate colliders, show their wireframes, and launch pieces into each other. Along the way, I moved the codebase from raw pointers to smart pointers and added debug checks that catch memory leaks.",
        skills: ["C++", "OpenGL", "GLSL", "SDL3", "Entity-Component", "Collision Physics", "ImGui"],
        cardSkills: ["OpenGL", "GLSL", "ImGui"],
        githubUrl: "https://github.com/Vakarian-S/2026_ECEngine",
        videoSrc: "https://www.youtube.com/embed/KTLeOqmhNn8?si=o-htLjwmPmdpzX4M",
    },
    {
        slug: "graphics-and-physics-collection",
        title: "Graphics & Physics Collection",
        cardBlurb: "C++ projects on OpenGL rendering and collision physics.",
        description:
            "This project is a collection of small projects made during my second semester at Humber, containing a mix of work from the Graphics and Physics classes. It mostly focuses on learning how to use the OpenGL API and its rendering pipeline to display graphics in C++ projects. For the physics portion, the work focuses on applying physics equations in code to calculate collisions, rotations, movement, and other related systems.",
        skills: ["C++", "OpenGL", "SDL2", "Physics", "Rendering", "Collision", "3D Graphics"],
        cardSkills: ["OpenGL", "SDL2", "Physics"],
        githubUrl: "https://github.com/Vakarian-S/FirstYearGameProgramming",
        videoSrc: 'https://youtube.com/embed/BNyhRWVlTFI'
    },
    {
        slug: "midstone-team-project",
        title: "Midstone Team Project",
        cardBlurb: "A collaborative C++ game with OpenGL, SDL3 and sprite animation.",
        description:
            "The midstone project highlights collaboration with other students to integrate multiple systems into a single game, using the knowledge gained from the graphics and physics classes. The end result was a C++ project that uses the OpenGL API and the SDL library to create a small 2D game based on collision physics. The main goal of this project is to demonstrate collaboration with other developers in the context of video game programming.",
        skills: ["C++", "OpenGL", "SDL3", "Physics", "Collisions", "Sprite Animations"],
        cardSkills: ["SDL3", "Collisions", "Sprites"],
        githubUrl: "https://github.com/MattPiet/Mid-Stone",
        videoSrc: 'https://youtube.com/embed/QmRGF4kQKY0'
    },
    {
        slug: "unreal-skill-tree-research",
        title: "Unreal Skill Tree Research",
        cardBlurb: "A work-in-progress Unreal Engine research project exploring data-driven skill trees, UI integration, and a light roguelike mechanic that introduces randomized skill choices.",
        description:
            "This project is a work in progress. As part of an assignment for our Unreal class, we were tasked with researching a gameplay system and implementing it in Unreal Engine. In this case, I chose to investigate how to develop a skill tree system.\n" +
            "\n" +
            "With a focus on data assets and their connection to UI elements, I created a simple skill tree widget. As an extension of the system, I implemented a small roguelike-style mechanic where a special skill randomly presents three skills from a defined pool of choices. Additionally, I iterated on the implementation with an alternative version that offers more versatility, such as automatically drawn skill trees based on data, at the cost of developing a custom rendering system to correctly organize skills within the canvas.",
        skills: ["Unreal Engine", "Blueprints", "UI Widgets", "Data Assets"],
        githubUrl: "https://github.com/Vakarian-S/Unreal-Skill-Tree",
        videoSrc: 'https://youtube.com/embed/9E0s5IEM8tY'
    },
];

export type Talk = {
    title: string;
    blurb: string;
    href: string;
    preview: string;
};

export const EcsTalk: Talk = {
    title: "I taught a class on ECS",
    blurb: "A deck I presented to my Game Engines 5 class. It shows why objects and pointers cause cache misses. Then it builds an ECS step by step: archetypes, systems and a command buffer.",
    href: "/slides/ecs/index.html",
    preview: "/slides/ecs-preview.webp",
};
