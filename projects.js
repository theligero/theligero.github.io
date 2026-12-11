// Edit the project records here. Leave media arrays empty until you have real captures.
window.PORTFOLIO = {
  name: 'Ignacio Ligero Martín', github: 'https://github.com/theligero',
  // Add your public contact details only when you are ready to share them.
  email: 'iligerom10@gmail.com', linkedin: '', cv: 'assets/ignacio-ligero-cv.pdf',
  projects: [
    {id:'flux-graphics', title:'Flux Engine / Graphics', type:'Bachelor’s thesis', area:'Engine & graphics', categories:['Engine & graphics','Systems'], tech:['C++','DirectX 12','Ogre3D','Vulkan'], featured:true, art:'graphics',
     summary:'A graphics abstraction layer and experimental explicit rendering backend for a modular C++ game engine.',
     overview:'The thesis explores how an existing engine can separate its scene and rendering logic from a specific graphics implementation. The project includes an Ogre backend, experimental DirectX 12 integration and standalone graphics API experiments.',
     highlights:['Renderer and scene interfaces that reduce direct coupling to Ogre.','Explicit frame lifecycle, GPU synchronization and experimental DirectX 12 rendering.','Standalone Vulkan and DirectX 12 experiments; benchmarking infrastructure.'],
     challenge:'The experimental DirectX 12 path is not a feature-equivalent replacement for Ogre: it uses simplified geometry and lacks equivalent UI, materials and animation support. Benchmark results should be interpreted with these differences in mind.',
     role:'Bachelor’s thesis work on rendering architecture and graphics API exploration; built on the existing Flux Engine team project.', repo:'https://github.com/TFG-2025-26/graphics', media:
     [
      {type:'image', src:'assets/media/flux-engine/cover.png', alt:'Peppa`s Pizza in Flux Engine', caption:'In-engine scene (Ogre3D)', cover:true},
      {type:'image', src:'assets/media/flux-engine/dx12_version.png', alt:'Peppa`s Pizza (cubemap version) in Flux Engine', caption:'In-engine scene (DX12)'},
      {type:'image', src:'assets/media/flux-engine/architecture_diagram.png', alt:'Flux Engine`s dependencies diagram', caption:'Architecture diagram'}
     ]
    },
    {id:'silent-hill-audio', title:'Silent Hill 2 / Audio Study', type:'University project · fan study', area:'Technical audio', categories:['Audio & immersion','Gameplay & AI'], tech:['Unity','C#','FMOD Studio'], featured:true, art:'audio',
     summary:'An interactive soundscape inspired by the opening car park in Silent Hill 2 (2001).',
     overview:'An academic audio scene exploring how environmental sound and responsive audio systems can create tension and a sense of place. An independent fan study, not affiliated with Konami.',
     highlights:['Layered ambience and randomized environmental sound events.','Runtime audio parameters, simulated occlusion through EQ and mixer automation.','Surface-aware footsteps and activity-driven breathing.'],
     challenge:'The focus is on making the environment respond to movement and surroundings rather than relying solely on static loops.', role:'Audio implementation and interactive sound design in Unity and FMOD as part of my university coursework.', repo:'https://github.com/theligero/SON_PF', media:
     [
      {type:'image', src:'assets/media/silent-hill-audio/cover.png', alt:'Parking scene in Unity', caption:'In-engine scene', cover:true}
     ]
    },
    {id:'metal-gear-ai', title:'Metal Gear Solid / Stealth AI', type:'University project · fan study', area:'Gameplay AI', categories:['Gameplay & AI'], tech:['Unity','C#','Behaviour trees','FSMs'], featured:true, art:'ai',
     summary:'An AI experiment based on stealth gameplay: patrols, suspicion, pursuit and search.',
     overview:'A study of autonomous enemy behaviour inspired by Metal Gear Solid, using finite-state machines and behaviour-tree concepts to model the changing reactions of guards. Independent academic fan study.',
     highlights:['State transitions and action execution for autonomous agents.','Patrol, suspicion, detection, pursuit and search behaviours.','Behaviour-tree scripting as an alternative approach to structuring decisions.'],
     challenge:'Organizing state transitions and conditional behaviours so that enemies respond coherently to a changing player situation.', role:'University AI programming project, focused on modelling enemy behaviour and decision logic.', repo:'https://github.com/theligero/IAV24-LigeroMartin', media:
     [
      {type:'image', src:'assets/media/metal-gear-wannabe/cover.png', alt:'Snake on an idle pose', caption:'Snake in a labyrinth similar to the VR missions', cover:true}
     ]
    },
    {id:'tower-defense', title:'Cross-Platform Tower Defense', type:'University project', area:'Systems programming', categories:['Systems','Gameplay & AI'], tech:['Java','Android','Desktop','Gradle'], featured:true, art:'systems',
     summary:'Shared game logic running on desktop and Android through platform-independent interfaces.',
     overview:'A Java tower defense built around separate platform implementations and common gameplay code. The repository documents both the architecture and later practice extensions.',
     highlights:['Shared interfaces for graphics, input, audio and storage.','Separate Android and desktop adapters with common game logic.','Persistent statistics, achievements and audio preferences.'], challenge:'Keeping gameplay independent of platform-specific frameworks and persistence APIs.', role:'University mobile development coursework and subsequent practice extensions.', repo:'https://github.com/theligero/TowerDefense', media:
     [
      {type:'image', src:'assets/media/tower-defense-android/cover.png', alt:'Defeating the enemies using a three-based tower structure', caption:'Typical infinity mode playthrough', cover:true},
      {type:'image', src:'assets/media/tower-defense-android/title_screen.png', alt:'Boot-up screen', caption:'Menu scene'}
     ]
    },
    {id:'physics', title:'Tiro al Pato / Physics Lab', type:'University project', area:'Simulation', categories:['Systems','Gameplay & AI'], tech:['C++','PhysX'], featured:false, art:'physics',
     summary:'Interactive experiments with rigid bodies, particles and physical forces.', overview:'A collection of game physics coursework, including the Tiro al Pato scene and simulation experiments.', highlights:['Rigid-body interactions.','Particle and force experiments.','Interactive physics scenarios.'], role:'Academic physics programming work.', repo:'https://github.com/theligero/SimulacionFisicaVideojuegos', media:[]},
    {id:'project-versus', title:'Project Versus', type:'Team project', area:'Gameplay programming', categories:['Gameplay & AI','Team projects'], tech:['C++','SDL2'], featured:false, art:'game',
     summary:'A collaborative 2D platform fighter developed in C++ and SDL2.', overview:'A university team project featuring characters from earlier student games. The repository contains the shared game code and documentation.', highlights:['2D fighting gameplay.','C++ game development with SDL2.','Collaborative codebase and project integration.'], role:'Team member; the linked repository represents the collective work of the team.', repo:'https://github.com/ivo-hr/project-versus', media:[]},
    {id:'bot-the-builder', title:'Bot the Builder', type:'Team project', area:'Game development', categories:['Gameplay & AI','Team projects'], tech:['Unity','C#'], featured:false, art:'game',
     summary:'A university team game combining tower defense and bullet hell elements.', overview:'A collaborative game development project from the degree, using Unity and C#.', highlights:['Tower defense and action mechanics.','Unity-based development.','Team production and integration.'], role:'Team member; the linked repository represents the collective work of the team.', repo:'https://github.com/Proyectos1-FDI-UCM/c2021-Grupo09', media:[]},
    {id:'flux-engine', title:'Flux Engine / Modular Systems', type:'Team project', area:'Engine architecture', categories:['Engine & graphics','Systems','Team projects'], tech:['C++','Ogre3D','SDL','Bullet','FMOD','Lua'], featured:false, art:'systems',
     summary:'A modular university game engine integrating rendering, input, physics, audio and scripting.', overview:'The original Flux Engine was a collaborative university project, with separate runtime modules and a game DLL. Peppa’s Pizza and Tilt & Roll are examples of games developed around the engine.', highlights:['Modular integration of third-party middleware.','Entity/component and scripting architecture.','Game and engine separation.'], role:'Member of the university engine team; the engine and associated games are collective work.', repo:'', media:[]},
    {id:'battle-city', title:'Battle City / Machine Learning', type:'University project', area:'Applied machine learning', categories:['Gameplay & AI'], tech:['Python','scikit-learn','Unity','ONNX'], featured:false, art:'ai',
     summary:'A supervised learning experiment exploring neural-network-driven game behaviour.', overview:'An academic experiment using gameplay data and a multilayer perceptron classifier, with model export for integration in Unity.', highlights:['Data preprocessing and supervised classification.','Neural network training and evaluation.','Exploration of model export and game integration.'], role:'University machine learning coursework.', repo:'https://github.com/theligero/AA', repoLabel:'Related coursework repository', media:[]}
  ]
};
