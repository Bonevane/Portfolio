// Reverse Order
export const projects = [
  {
    title: "iCalc",
    section: "Experiments",
    description:
      "A calculator app built with vanilla JavaScript and HTML. Based on Apple's old iOS calculator.",
    tags: ["JavaScript", "HTML", "CSS"],
    live: "https://bonevane.github.io/calculator/",
    code: "https://github.com/Bonevane/calculator",
    thumbnail: "/projects/Calculator.webp",
    media: [
      { type: 'image', url: '/projects/Calculator.webp' }
    ]
  },
  {
    title: "X&O",
    section: "Experiments",
    description:
      "A tic-tac-toe game built to demonstrate basic game logic and UI design.",
    tags: ["JavaScript", "HTML", "CSS"],
    live: "https://bonevane.github.io/tic-tac-toe/",
    code: "https://github.com/Bonevane/tic-tac-toe",
    thumbnail: "/projects/TicTacToe.webp",
    media: [
      { type: 'image', url: '/projects/TicTacToe.webp' }
    ]
  },
  {
    title: "To Do",
    section: "Experiments",
    description:
      "A simple to-do list app built with vanilla JavaScript and HTML.",
    tags: ["JavaScript", "HTML", "CSS"],
    live: "https://bonevane.github.io/to-do/",
    code: "https://github.com/Bonevane/to-do",
    thumbnail: "/projects/ToDo.webp",
    media: [
      { type: 'image', url: '/projects/ToDo.webp' }
    ]
  },
  {
    title: "Weather",
    section: "Experiments",
    description:
      "A weather app that fetches data from Visual Crossing API. Based on Pixel Weather from Google. Not quite responsive yet. ",
    tags: ["API", "JS", "Visual Crossing"],
    live: "https://bonevane.github.io/weather-app/",
    code: "https://github.com/Bonevane/weather-app",
    thumbnail: "/projects/Weather.webp",
    media: [
      { type: 'image', url: '/projects/Weather.webp' }
    ]
  },
  {
    title: "Autolist",
    section: "Experiments",
    description:
      "An inventory system containing detailed info about cars from the GTA series...Well some of them.",
    tags: ["Express.js", "PostgreSQL", "Neon DB"],
    live: "https://gta-cars-inventory.onrender.com/manufacturers",
    code: "https://github.com/Bonevane/gta-cars-inventory",
    thumbnail: "/projects/Autolist.webp",
    media: [
      { type: 'image', url: '/projects/Autolist.webp' }
    ]
  },
  {
    title: "Notebox",
    section: "Experiments",
    description: "A mini message board app built using Express.js.",
    tags: ["Express.js", "EJS", "Forum"],
    live: "https://mini-message-board-mdy9.onrender.com/",
    code: "https://github.com/Bonevane/mini-message-board",
    thumbnail: "/projects/Messages.webp",
    media: [
      { type: 'image', url: '/projects/Messages.webp' }
    ]
  },
  {
    title: "CUDA Neural Net",
    section: "Experiments",
    description:
      "A high-performance neural network implemented from scratch using CUDA and cuBLAS for MNIST digit classification.",
    tags: ["CUDA", "cuBLAS", "Deep Learning", "C++"],
    live: "",
    code: "https://github.com/Bonevane/CUDA-Neural-Network-for-MNIST-Classification",
    thumbnail: "/projects/CUDA.webp",
    media: [
      { type: 'image', url: '/projects/CUDA.webp' }
    ]
  },
  {
    title: "F1 RL Driver",
    section: "Experiments",
    description:
      "An AI that taught itself to drive the Red Bull Ring in F1 2020. It learns from the game's live telemetry, with an overlay showing what it sees.",
    tags: ["Python", "RL", "SAC", "F1 2020"],
    live: "",
    code: "https://github.com/Bonevane/F1-Reinforcement",
    thumbnail: "/projects/F1RL.webp",
    media: [
      {
        type: 'video',
        url: '/videos/f1-rl-lap.mp4',
        uploadDate: '2026-12-25T20:09:56+05:00',
        aspect: '16 / 9',
        title: 'F1 RL Driver',
        description: 'One full lap of the Red Bull Ring in 1:11.4, driven by the trained agent, with an overlay of what it sees.'
      },
      { type: 'image', url: '/projects/F1RL-2.webp' },
      { type: 'image', url: '/projects/F1RL-3.webp' }
    ]
  },
  {
    title: "Hyaline",
    section: "Experiments",
    description:
      "Live desktop widgets for your Mac, made of real Liquid Glass. Sixty-three of them, built to look like they shipped with macOS.",
    tags: ["Swift", "SwiftUI", "macOS"],
    live: "https://github.com/Bonevane/Hyaline/releases",
    code: "https://github.com/Bonevane/Hyaline",
    thumbnail: "/projects/Hyaline.webp",
    media: [
      { type: 'image', url: '/projects/Hyaline.webp' },
      { type: 'image', url: '/projects/Hyaline-2.webp' },
      { type: 'image', url: '/projects/Hyaline-3.webp' },
      { type: 'image', url: '/projects/Hyaline-4.webp' },
      { type: 'image', url: '/projects/Hyaline-5.webp' }
    ]
  },
  {
    title: "WheelBridge",
    section: "Experiments",
    description:
      "Force feedback for Logitech racing wheels in Windows games on a Mac. Works with CrossOver, Whisky and other Wine apps, without turning off SIP.",
    tags: ["Swift", "C", "Wine", "macOS"],
    live: "https://github.com/Bonevane/WheelBridge/releases",
    code: "https://github.com/Bonevane/WheelBridge",
    thumbnail: "/projects/WheelBridge.webp",
    media: [
      { type: 'image', url: '/projects/WheelBridge.webp' },
      { type: 'image', url: '/projects/WheelBridge-2.webp' },
      { type: 'image', url: '/projects/WheelBridge-3.webp' }
    ]
  },
  {
    title: "Bridge",
    section: "Experiments",
    description:
      "Your Android phone on your Mac, Windows or Linux computer, from anywhere. See and control it over any network, even when it's locked, with shared files, clipboard and notifications.",
    tags: ["Kotlin", "Swift", "Rust", "iroh"],
    live: "https://github.com/Bonevane/Bridge/releases",
    code: "https://github.com/Bonevane/Bridge",
    thumbnail: "/projects/Bridge.webp",
    media: [
      {
        type: 'video',
        url: '/videos/bridge-promo.mp4',
        uploadDate: '2026-10-24T00:00:00+05:00',
        aspect: '16 / 9',
        title: 'Bridge',
        description: 'Your Android phone on your computer, from anywhere: screen mirroring even when locked, media controls, clipboard, notifications, files and audio.'
      },
      { type: 'image', url: '/projects/Bridge.webp' },
      { type: 'image', url: '/projects/Bridge-2.webp' },
      { type: 'image', url: '/projects/Bridge-3.webp' }
    ]
  },
  {
    title: "Inside",
    section: "Game_Dev",
    description:
      "A minimalist, narrative-heavy 2D text adventure. Inspired by acclaimed titles like To the Moon, Signalis, and Undertale.",
    tags: ["Narrative", "Indie", "C++", "SFML"],
    live: "https://bonevane.itch.io/inside",
    code: "https://github.com/Bonevane/Inside-Remastered",
    thumbnail: "/projects/Inside.webp",
    media: [
      { type: 'image', url: '/projects/Inside.webp' }
    ]
  },
  {
    title: "Orrery",
    section: "Game_Dev",
    description:
      "A 2D real-time planetary sandbox that visualizes orbital mechanics, collisions, and other dynamic systems.",
    tags: ["Java", "LibGDX", "Physics", "Space"],
    live: "https://bonevane.github.io/Orrery/",
    code: "https://github.com/Bonevane/Orrery",
    thumbnail: "/projects/Orrery.webp",
    media: [
      { type: 'image', url: '/projects/Orrery.webp' },
      { type: 'image', url: '/projects/Orrery-2.webp' },
      { type: 'image', url: '/projects/Orrery-3.webp' }
    ]
  },
  {
    title: "Path Tracer",
    section: "Game_Dev",
    description:
      "An elementary path tracer that simulates realistic lighting and material interactions in Unity.",
    tags: ["Unity", "HLSL", "C#"],
    live: "",
    code: "https://github.com/Bonevane/Path-Tracer",
    thumbnail: "/projects/PathTracer.webp",
    media: [
      { type: 'image', url: '/projects/PathTracer.webp' },
      { type: 'image', url: '/projects/PathTracer-2.webp' },
      { type: 'image', url: '/projects/PathTracer-3.webp' },
      { type: 'image', url: '/projects/PathTracer-4.webp' }
    ]
  },
  {
    title: "Aperture",
    section: "Game_Dev",
    description:
      "A 2D Hyper-Casual Puzzle game built in Unity. Based on “Portal” from Valve.",
    tags: ["Unity", "Android", "Puzzle", "2D"],
    live: "https://bonevane.itch.io/aperture",
    code: "",
    thumbnail: "/projects/FeatureLarge.webp",
    media: [
      { type: 'image', url: '/projects/FeatureLarge.webp' },
      { type: 'image', url: '/projects/Aperture.webp' },
      { type: 'image', url: '/projects/Aperture-2.webp' },
      { type: 'image', url: '/projects/Aperture-3.webp' }
    ]
  },
  {
    title: "ScalAR",
    section: "Game_Dev",
    description:
      "A mobile AR measuring app utilizing ARCore depth sensing and real-time camera tracking to measure objects and spaces.",
    tags: ["AR", "ARCore", "Android", "Mobile"],
    live: "",
    code: "https://github.com/Bonevane/ScalAR-Measurement",
    thumbnail: "/projects/ScalAR.webp",
    media: [
      { type: 'image', url: '/projects/ScalAR.webp' },
      { type: 'image', url: '/projects/ScalAR-2.webp' },
      { type: 'image', url: '/projects/ScalAR-3.webp' }
    ]
  },
  {
    title: "Never Settle",
    section: "Blender",
    description:
      "A 3D model of the OnePlus 8 made as a homage to my old favorite.",
    tags: ["Oneplus", "Product Render", "3D"],
    live: "",
    code: "",
    thumbnail: "/projects/Oneplus.webp",
    media: [
      { type: 'image', url: '/projects/Oneplus.webp' }
    ]
  },
  {
    title: "Living",
    section: "Blender",
    description:
      "A study of lighting and materials inside a lived in space. Made in Blender.",
    tags: ["Interior", "Materials", "Lighting"],
    live: "",
    code: "",
    thumbnail: "/projects/Couch.webp",
    media: [
      { type: 'image', url: '/projects/Couch.webp' },
      { type: 'image', url: '/projects/Couch-2.webp' },
      { type: 'image', url: '/projects/Couch-3.webp' }
    ]
  },
  {
    title: "Formula 1",
    section: "Blender",
    description:
      "A high poly blender model of a Formula 1 car, based on the 2022 regulations.",
    tags: ["3D", "F1", "Cycles", "Materials"],
    live: "",
    code: "",
    thumbnail: "/projects/F1.webp",
    media: [
      { type: 'image', url: '/projects/F1.webp' },
      { type: 'image', url: '/projects/F1-2.webp' },
      { type: 'image', url: '/projects/F1-3.webp' },
      { type: 'image', url: '/projects/F1-4.webp' },
      { type: 'image', url: '/projects/F1-5.webp' },
      { type: 'image', url: '/projects/F1-6.webp' }
    ]
  },
  {
    title: "Sunset Drive",
    section: "Blender",
    description: "An experiment in sunset & nature composition in Blender.",
    tags: ["Blender", "3D", "Realism", "Nature"],
    live: "",
    code: "",
    thumbnail: "/projects/SunsetDrive.webp",
    media: [
      { type: 'image', url: '/projects/SunsetDrive.webp' },
      { type: 'image', url: '/projects/SunsetDrive-2.webp' }
    ]
  },
  {
    title: "Moon Over the Castle",
    section: "Blender",
    description:
      "A Gran Turismo 4 inspired cinematic movie sequence, rendered in Blender, and graded & edited in Adobe Premiere Pro.",
    tags: ["Blender", "3D", "Animation", "Premiere Pro"],
    live: "",
    code: "",
    thumbnail: "/projects/GT4.webp",
    media: [
      { 
        type: 'video', 
        url: '/videos/gt-final.mp4', 
        uploadDate: '2025-07-22T00:00:00+05:00',
        aspect: '2 / 1', // width / height, so the player is the right shape before it loads
        title: 'Moon Over the Castle', 
        description: 'A Gran Turismo 4 inspired cinematic movie sequence, rendered in Blender, and graded & edited in Adobe Premiere Pro.'
      },
      { type: 'image', url: '/projects/GT4.webp' },
      { type: 'image', url: '/projects/GT4-2.webp' },
      { type: 'image', url: '/projects/GT4-3.webp' },
      { type: 'image', url: '/projects/GT4-4.webp' },
      { type: 'image', url: '/projects/GT4-5.webp' }
    ]
  },
  {
    title: "Made by Google",
    section: "Blender",
    description:
      "A full product commercial for my current daily driver, modelled, lit and animated in Blender.",
    tags: ["Blender", "Product Render", "Animation", "3D"],
    live: "",
    code: "",
    thumbnail: "/projects/Pixel.webp",
    media: [
      {
        type: 'video',
        url: '/videos/pixel-commercial.mp4',
        uploadDate: '2026-07-20T00:00:00+05:00',
        aspect: '9 / 16',
        title: 'Made by Google',
        description: 'A full product commercial for my current daily driver, modelled, lit and animated in Blender.'
      },
      { type: 'image', url: '/projects/Pixel-2.webp' },
      { type: 'image', url: '/projects/Pixel-3.webp' },
      { type: 'image', url: '/projects/Pixel-4.webp' }
    ]
  },
  {
    title: "Danish's Space",
    section: "Web_Dev",
    description:
      "A portfolio website for Danish Munib, showcasing his work and skills. Built with Vanilla JS and CSS.",
    tags: ["JavaScript", "HTML", "CSS", "Frontend", "Design"],
    live: "https://bonevane.github.io/homepage/",
    code: "",
    thumbnail: "/projects/dmunib.webp",
    media: [
      { type: 'image', url: '/projects/dmunib.webp' }
    ]
  },
  {
    title: "Staccato",
    section: "Web_Dev",
    description:
      "A minimalist Rapid Serial Visual Presentation (RSVP) engine designed for deep comprehension and high-velocity reading.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Zustand"],
    live: "https://staccato-read.vercel.app/",
    code: "https://github.com/Bonevane/Staccato",
    thumbnail: "/projects/Staccato.webp",
    media: [
      { type: 'image', url: '/projects/Staccato.webp' },
      { type: 'image', url: '/projects/Staccato-2.webp' }
    ]
  },
  {
    title: "GHMS",
    section: "Web_Dev",
    description:
      "An hospital management system designed to manage patient records, appointments, and staff schedules at Gulgasht Hospital Multan.",
    tags: ["PostgreSQL", "Next.js", "Healthcare"],
    live: "",
    code: "https://github.com/Bonevane/GHMS",
    thumbnail: "/projects/GHMS.webp",
    media: [
      { type: 'image', url: '/projects/GHMS.webp' }
    ]
  },
  {
    title: "INF-19",
    section: "Web_Dev",
    description:
      "An interactive infectious disease sandbox for a synthetic social network, with configurable parameters for both the network structure and disease characteristics.",
    tags: ["D3.js", "Network Sim", "Data Viz"],
    live: "https://inf-19.vercel.app",
    code: "https://github.com/Bonevane/INF-19",
    thumbnail: "/projects/INF-19.webp",
    media: [
      { type: 'image', url: '/projects/INF-19.webp' },
      { type: 'image', url: '/projects/INF-19-2.webp' },
      { type: 'image', url: '/projects/INF-19-3.webp' }
    ]
  },
  {
    title: "SEN-D",
    section: "Web_Dev",
    description:
      "A kidney stone detection network based on the StackedEnsembleNet Detection (SEN-D) architecture.",
    tags: ["AI", "ML", "React", "FastAPI"],
    live: "https://sen-d.vercel.app",
    code: "https://github.com/Bonevane/SEN-D",
    thumbnail: "/projects/SEN-D.webp",
    media: [
      { type: 'image', url: '/projects/SEN-D.webp' }
    ]
  },
  {
    title: "Spillage",
    section: "Web_Dev",
    description:
      "A search engine for over 190k indexed Medium articles with AI based summaries. Built on Google's foundational research paper.",
    tags: ["Next.js", "FastAPI", "NLP", "AI"],
    live: "https://spillage-search.vercel.app",
    code: "https://github.com/Bonevane/Spillage-Search",
    thumbnail: "/projects/Spillage.webp",
    media: [
      { type: 'image', url: '/projects/Spillage.webp' },
      { type: 'image', url: '/projects/Spillage-2.webp' },
      { type: 'image', url: '/projects/Spillage-3.webp' },
      { type: 'image', url: '/projects/Spillage-4.webp' }
    ]
  },
  {
    title: "REACH",
    section: "Web_Dev",
    description:
      "An AI-powered alert intelligence system that transforms verbose emergency reports into location-specific, actionable warnings.",
    tags: ["LLMs", "Qwen3-VL", "React", "PostGIS"],
    live: "https://reach-prototype.netlify.app/",
    code: "https://github.com/dmunish/reaching/",
    thumbnail: "/projects/REACH.webp",
    media: [
      { type: 'image', url: '/projects/REACH.webp' },
      { type: 'image', url: '/projects/REACH-2.webp' }
    ]
  },
];

// URL-safe name for a project, used for /projects/<slug>.
export function slugify(title) {
  return title
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

for (const p of projects) p.slug = slugify(p.title);

// Longer write-ups for project pages (/projects/<slug>), keyed by slug.
export const longDescriptions = {
  "icalc": "A calculator modelled on Apple's old iOS calculator, built from scratch in vanilla JavaScript, HTML and CSS for The Odin Project. One of my first projects, and the one where I learned to handle user input and keep the display in sync with what's going on underneath.",
  "x-and-o": "Tic-tac-toe in plain JavaScript, HTML and CSS, made for The Odin Project. A small project, but the first one where I focused on structuring the game logic and the display separately.",
  "to-do": "A to-do list app built with vanilla JavaScript and bundled with Webpack for The Odin Project. The code is split into separate modules for data, storage and UI, and tasks are saved in the browser so nothing is lost between visits.",
  "weather": "A weather app inspired by Google's Pixel Weather, built with vanilla JavaScript for The Odin Project. It pulls live forecasts from the Visual Crossing API and swaps icons and backgrounds for day, night and conditions like snow or clear skies. It isn't fully responsive yet.",
  "autolist": "An inventory of cars from Grand Theft Auto V, listing them by manufacturer and vehicle class. It's a server-rendered Express app backed by PostgreSQL on Neon, built for The Odin Project to learn routing, controllers and working with a real database.",
  "notebox": "A small message board built with Express and EJS for The Odin Project. Anyone can post a message with their name, and messages are stored in PostgreSQL and rendered on the server. A first step into backend development.",
  "cuda-neural-net": "A neural network for handwritten digit classification (MNIST) written from scratch in CUDA, with cuBLAS for the matrix maths. It's a small network (784 → 128 → 10, with ReLU and softmax) trained with SGD and momentum on the GPU, and it reaches 97.5% accuracy on the MNIST test set.",
  "f1-rl-driver": "A reinforcement learning agent that drives F1 2020 around the Red Bull Ring. It reads the game's live telemetry, looks about 140 metres down the track, and steers through a virtual Xbox pad 20 times a second. It started from laps I recorded on my racing wheel, then improved by driving on its own with Soft Actor-Critic (SAC). The full lap in the video is a 1:11.4, and the overlay shows what the agent sees.",
  "hyaline": "Hyaline puts live widgets on the macOS 26 desktop, made from the same Liquid Glass Apple uses. Apple's own widgets only refresh now and then, so things like CPU graphs, seek bars and fan speeds can't move while you watch. Hyaline gives each widget its own window on the desktop layer instead, snapped to Apple's grid, and slows down on battery to save power. There are 63 of them, covering clocks, weather, calendar, music, system stats and more. Built with Swift, SwiftUI and AppKit.",
  "wheelbridge": "WheelBridge gives Logitech racing wheels force feedback in Windows games running on a Mac through CrossOver, Whisky, Heroic or any other Wine. Normally the wheel steers but never pushes back. WheelBridge puts a small DirectInput proxy, written in C, inside the Wine bottle, which passes the game's effects through shared memory to a Swift helper that drives the real wheel 500 times a second. It needs no kernel extension and no SIP changes, and it releases the motor if a game stalls or crashes. Tested with a G29 and F1 2021 on CrossOver.",
  "bridge": "Bridge lets you see and control your Android phone from a Mac, Windows or Linux computer over any network, including when the phone is locked. It also shares files, clipboard, notifications, media controls and sign-in codes, and can open phone apps in their own windows. The connection runs through an end-to-end encrypted iroh tunnel, or Bluetooth for the small things when the phone is nearby, and the screen is streamed with scrcpy's server. It doesn't need root or an account. The phone app is Kotlin and Jetpack Compose, the Mac app is SwiftUI, and the Windows and Linux app is Rust with Slint. Linux support is still in alpha.",
  "inside": "INSIDE is a narrative text adventure inspired by To the Moon, Signalis and Undertale, written in C++ with SFML. You explore with typed commands (look, move, interact), piece together memories, and fight in a turn-based combat system with attack, defend and focus moves. It has an inventory, a map, and save and load. Released on itch.io for Windows.",
  "orrery": "Orrery is a 2D gravity sandbox built in Java with LibGDX. You place planets, stars and black holes, drag to set their starting velocity, and watch orbits, collisions and slingshots play out in real time. There are trails, a camera that can follow any body, and a debug view showing velocity vectors and masses. It runs in the browser and on Android.",
  "path-tracer": "A path tracer built in Unity with HLSL shaders. It simulates light bouncing around a scene to produce realistic lighting, shadows and reflections, and was my way of learning how rendering engines like Blender's Cycles actually work.",
  "aperture": "Aperture is a 2D puzzle game for Android inspired by Valve's Portal. Instead of a portal gun, you use a slingshot to fire portals onto surfaces, then use them to move through each level. I built it in Unity during my internship at Mindstorm Labs, and released it on itch.io.",
  "scalar": "ScalAR is an augmented reality measuring app for Android, built in Unity with Google ARCore. You place points in the real world through the camera and it measures the distance between them, using ARCore's depth API for precision. It supports several measurements at once, snaps to nearby points with haptic feedback, and keeps its labels facing the camera.",
  "never-settle": "A 3D model of the OnePlus 8, modelled, textured and rendered in Blender as a homage to my old favourite phone. The same model was the phone on the Skills page of this site before the Pixel 9 Pro replaced it.",
  "living": "A study of lighting and materials inside a lived-in room, made in Blender. The focus was on getting natural light, surfaces and small details to feel real, rather than on the objects themselves.",
  "formula-1": "A high-poly Blender model of a Formula 1 car based on the 2022 technical regulations, the ground-effect era. Modelled, textured and rendered in Cycles.",
  "sunset-drive": "An experiment in sunset lighting and natural composition in Blender, focused on getting the warm light and the landscape to feel real.",
  "moon-over-the-castle": "A cinematic sequence inspired by Gran Turismo 4, rendered in Blender and then graded and edited in Adobe Premiere Pro. It's a short film built around cars, night lighting and the feel of GT4's intro.",
  "made-by-google": "A full product commercial for my Pixel 9 Pro in the style of Apple's product films, made entirely in Blender. I modelled the phone, lit it, animated the camera moves and rendered it in three colours: Hazel, Porcelain and Pink. The same model now sits on the Skills page of this site.",
  "danishs-space": "A portfolio website for Danish Munib, showcasing his architecture work. It's built with vanilla JavaScript and CSS, with project galleries and a contact page, and started as a project for The Odin Project.",
  "staccato": "Staccato is a speed reading app based on rapid serial visual presentation (RSVP): instead of moving your eyes across lines of text, words appear one at a time at a fixed point, each aligned on its optimal recognition point. You can upload PDF, DOCX or plain text, read a condensed summary instead of the full document, and control everything from the keyboard. Built with React 19, TypeScript, Tailwind CSS, Zustand and Framer Motion.",
  "ghms": "A hospital management system for Gulgasht Hospital in Multan, built with Next.js and PostgreSQL through Supabase. Staff can manage patients, medical records, appointments, surgeries, rooms, staff schedules and the waiting list from one dashboard, with reports and charts.",
  "inf-19": "INF-19 is an interactive simulation of how an infectious disease spreads through a synthetic social network. You shape the network (how many communities there are, how connected they are, how people move between them) and the disease (transmission, recovery, death, vaccination and immunity), then watch it play out on a live graph built with D3.js.",
  "sen-d": "SEN-D detects kidney stones in CT scans using a stacked ensemble of three convolutional networks (InceptionV3, InceptionResNetV2 and Xception) combined by a meta-learner. It reaches 98.74% accuracy, and shows Grad-CAM heatmaps so you can see which part of the scan drove each decision. The model runs behind a FastAPI backend with a React frontend.",
  "spillage": "Spillage is a search engine for more than 190,000 Medium articles, built on the architecture from Google's original search engine paper. It uses a barrel-based inverted index with BM25 ranking across titles, content, tags and authors, supports adding new articles in real time, and can summarise any result with AI. The backend is FastAPI and the frontend is Next.js.",
  "reach": "REACH turns Pakistan's official disaster warnings into clear, location-specific alerts. It collects bulletins from agencies like NDMA, PMD and the PDMAs, reads PDFs, maps and scanned reports with vision-language models (Qwen3-VL), rewrites vague warnings into actionable guidance, and pins them to exact locations on a live map. Built as a team for a hackathon, with PostGIS, Supabase, React and Mapbox."
};
for (const p of projects) p.longDescription = longDescriptions[p.slug] || "";
{
  const seen = new Set();
  for (const p of projects) {
    if (seen.has(p.slug)) throw new Error(`Duplicate project slug: ${p.slug}`);
    seen.add(p.slug);
  }
}

// Titles to feature up front, in the order they should appear.
// The carousel opens on the last card and scrolls backwards, so the first
// title here is the first thing a visitor sees.
export const highlights = [
  "Bridge",
  "REACH",
  "Spillage",
  "ScalAR",
  "Made by Google",
  "Moon Over the Castle",
];

export const cards = [
  ...projects,
  ...[...highlights].reverse().map((title) => ({
    ...projects.find((p) => p.title === title),
    section: "Highlights",
  })),
];
