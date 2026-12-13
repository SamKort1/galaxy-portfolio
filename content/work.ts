export type Media =
  | {
      kind: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      fit?: "cover" | "contain";
      caption?: string;
    }
  | {
      kind: "video";
      src: string;
      poster: string;
      alt: string;
      width: number;
      height: number;
      fit?: "cover" | "contain";
      caption?: string;
    };

export type CaseStudy = {
  id: string;
  index: string;
  title: string;
  kind: string;
  year: string;
  pitch: string;
  body: string[];
  facts?: { value: string; label: string }[];
  stack: string[];
  /** Only real screenshots and recordings. Leave empty when there is nothing I can show. */
  media: Media[];
  links?: { label: string; href: string }[];
  note?: string;
};

export const workIntro = {
  heading: "Things I've built.",
  lede: "My own projects, my job, and a few smaller things.",
};

export const caseStudies: CaseStudy[] = [
  {
    id: "galactic-war",
    index: "01",
    title: "Galactic War",
    kind: "Strategy game · Unreal Engine 5 · in progress",
    year: "2026",
    pitch: "A strategy game with a turn-based campaign on a galaxy map and real-time battles between armies.",
    body: [
      "This is what I'm mostly busy with outside work. I had never built a game before, only failed attempts in Godot and Unity, and I had zero experience with Blender. The idea is a hybrid of a Total War game and Star Wars: Empire at War. It started as a Star Wars fan project and I'm moving it to a universe of my own.",
      "AI writes most of the C++. I work from a ticket board I built for the project, with one agent session per ticket, and I playtest everything that changes how the game feels.",
      "What I notice is that the code writing is not the bottleneck. Creating units, animations and visuals is. A generated model can look fine at first, but the faults left in it come back when you rig and animate it: fingers that are fused together, smudged textures, hands that hold the rifle wrong.",
      "So I'm learning Blender and how to tell if a model is made correctly, and I do that part piece by piece with my own eye on it. The clips here are those checks, not polished footage.",
    ],
    facts: [
      { value: "5", label: "weeks in so far" },
      { value: "1,055", label: "tickets on my own board" },
      { value: "221k", label: "lines of C++" },
    ],
    stack: ["Unreal Engine 5", "C++", "Blender", "Python", "Claude Code"],
    media: [
      {
        kind: "image",
        src: "/media/galactic-war-map.jpg",
        alt: "Galactic War campaign map: star systems joined by lanes, with faction territories outlined.",
        width: 1110,
        height: 763,
        caption: "The campaign map: star systems joined by lanes, with each faction's territory outlined.",
      },
      {
        kind: "video",
        src: "/media/gw-campaign-turn.mp4",
        poster: "/media/gw-campaign-turn.jpg",
        alt: "The campaign map while another faction moves its armies.",
        width: 960,
        height: 540,
        caption: "Another faction taking its turn on the campaign map.",
      },
      {
        kind: "video",
        src: "/media/gw-battle-test.mp4",
        poster: "/media/gw-battle-test.jpg",
        alt: "Two formations of infantry firing at each other on an empty test floor.",
        width: 1280,
        height: 720,
        caption: "A battle test on an empty floor: two lines of infantry trading fire.",
      },
      {
        kind: "video",
        src: "/media/gw-rig-bend-test.mp4",
        poster: "/media/gw-rig-bend-test.jpg",
        alt: "Three character rigs bending through the same poses, coloured by bone weights.",
        width: 1280,
        height: 720,
        fit: "contain",
        caption: "Checking if a rig bends properly: my own rig, the Unreal mannequin, and a generated rig after repair.",
      },
      {
        kind: "video",
        src: "/media/gw-walk-audition.mp4",
        poster: "/media/gw-walk-audition.jpg",
        alt: "Five walk animations playing side by side on the same two characters.",
        width: 1280,
        height: 320,
        fit: "contain",
        caption: "Five walk cycles next to each other, to pick the one that fits how fast the unit moves.",
      },
      {
        kind: "video",
        src: "/media/gw-walk-trial.mp4",
        poster: "/media/gw-walk-trial.jpg",
        alt: "A rifleman with a beaked helmet walking, seen from the side and the front.",
        width: 1280,
        height: 864,
        fit: "contain",
        caption: "First draft of a walk for one of the riflemen.",
      },
    ],
    note: "Personal project, not released.",
  },
  {
    id: "life-map",
    index: "02",
    title: "Life Map",
    kind: "Mobile app · in the App Store",
    year: "2026",
    pitch: "An app that puts your travel photos on a map.",
    body: [
      "My own app. It reads the location and date of the photos on your phone, finds the trips you took, and puts them on a map. You can share a trip with friends and ask it for ideas for the next one.",
      "The iOS app is SwiftUI and there is an Android version in Jetpack Compose, with Supabase behind both. The first version was in the App Store about two weeks after I started.",
    ],
    stack: ["Swift", "SwiftUI", "Kotlin", "Jetpack Compose", "Supabase", "Mapbox", "StoreKit"],
    media: [
      {
        kind: "image",
        src: "/media/life-map-1.jpg",
        alt: "Life Map on iPhone: a dark map of Tuscany with round photo pins on each town visited.",
        width: 720,
        height: 1472,
        fit: "contain",
      },
      {
        kind: "image",
        src: "/media/life-map-2.jpg",
        alt: "Life Map on iPhone: the Discover tab, with trip recommendations based on your travel history.",
        width: 720,
        height: 1472,
        fit: "contain",
      },
      {
        kind: "image",
        src: "/media/life-map-3.jpg",
        alt: "Life Map on iPhone: the Discover Past Trips screen, which scans the photo library on the device to find trips.",
        width: 720,
        height: 1472,
        fit: "contain",
      },
    ],
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/life-map/id6758656544" },
      { label: "life-map.dev", href: "https://life-map.dev" },
    ],
  },
  {
    id: "woodwing",
    index: "03",
    title: "WoodWing",
    kind: "My job · Angular, Kotlin, Java",
    year: "2023 — now",
    pitch: "A digital asset management platform that media and brand teams keep their files in.",
    body: [
      "A lot of what I've done here is making the codebase easier to work in. I moved the frontend monorepo to standalone components, signals and zoneless change detection, and moved the tests from Karma to Vitest. The standalone migration went in as 23 small pull requests so it stayed reviewable.",
      "I also made CI faster, grouped the dependency updates so packages that belong together arrive in one pull request, and set up end-to-end tests in Playwright.",
      "I also build features through the whole stack, like a plugin platform and a taxonomy feature that goes from the Kotlin backend and the search index up to the tree in the client.",
      "And I set up how the team works with coding agents: the project instructions, rules, skills, hooks and a review bot on pull requests.",
    ],
    stack: ["Angular", "TypeScript", "Nx", "NGXS", "Vitest", "Playwright", "Kotlin", "Java", "Elasticsearch", "AWS"],
    media: [],
    note: "No screenshots here, because it's my employer's product.",
  },
  {
    id: "daily-shorts",
    index: "04",
    title: "Daily Shorts",
    kind: "Experiment · automated video pipeline",
    year: "2026",
    pitch: "A pipeline that made one short video a day without me touching it.",
    body: [
      "I wanted to see if AI could run a small video channel on its own. Claude looked up a true story and wrote the script, image and voice models made the footage and the narration, ffmpeg cut it together with captions, and a scheduled job uploaded it.",
      "It also scored its own topics and openings on the views after a week, and rewrote its own instructions from that once a week. It made 80 videos at about a dollar each before I paused it.",
    ],
    stack: ["Python", "Anthropic SDK", "Gemini image", "ElevenLabs", "ffmpeg", "GitHub Actions"],
    media: [],
  },
];

export type IndexEntry = {
  title: string;
  what: string;
  stack: string;
  year: string;
  href?: string;
  media?: Media;
};

export const moreWork: IndexEntry[] = [
  {
    title: "Aevium Compass",
    what: "A guide site for a fan-made RPG. About 3,500 pages generated from the game's data, and it can read your save file in the browser.",
    stack: "Next.js · TypeScript",
    year: "2026",
  },
  {
    title: "Mindly",
    what: "An iOS app where you drop in text, voice or a screenshot and it files it as a note, a date or a reminder.",
    stack: "Swift · SwiftData · Supabase",
    year: "2026",
  },
  {
    title: "Parking detection",
    what: "The project for my AI minor: a YOLOv8 model that finds parked cars in street video and counts the free parking spaces.",
    stack: "PyTorch · YOLOv8 · Python",
    year: "2024",
    media: {
      kind: "video",
      src: "/media/parking-detection.mp4",
      poster: "/media/parking-detection.jpg",
      alt: "Street footage with detected cars boxed and free parking spaces marked.",
      width: 640,
      height: 360,
    },
  },
  {
    title: "Dylan Putman",
    what: "A portfolio site for an art director, built on Sanity so new work can be added without me.",
    stack: "Next.js · Sanity · Tailwind",
    year: "2025",
    href: "https://dylanputman.nl/",
    media: {
      kind: "image",
      src: "/media/dylan-putman.jpg",
      alt: "Home page of the Dylan Putman portfolio.",
      width: 1400,
      height: 714,
    },
  },
  {
    title: "Studero",
    what: "A study app: notes in folders, a text editor with AI, calendar sync and quizzes made from your notes.",
    stack: "Java · Spring · Next.js · Docker",
    year: "2025",
  },
  {
    title: "This site",
    what: "Next.js and three.js. The black hole in the background is a single shader. AI wrote most of the code, same as in my other projects.",
    stack: "three.js · GLSL · Next.js",
    year: "2026",
    href: "https://github.com/SamKort1/galaxy-portfolio",
  },
];
