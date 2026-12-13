/**
 * Who I am. The sentences here are mine, tidied up as little as possible.
 * If something reads like a slogan, it doesn't belong in this file.
 */
export const profile = {
  name: "Sam Kort",
  role: "Software Engineer",
  location: "Amsterdam, NL",
  coordinates: "52.37° N  4.90° E",
  email: "samkort@hotmail.nl",
  site: "https://galaxy-portfolio-kohl.vercel.app",
  cv: "/cv.pdf",
  portrait: "/portrait.jpeg",
  links: [
    { label: "GitHub", href: "https://github.com/SamKort1" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sam-kort-603547195/" },
  ],

  tagline: "Software engineer at WoodWing. Outside work I'm mostly busy building my first game.",

  aboutHeading: "Hi, I'm Sam.",
  about: [
    "I'm a software engineer in Amsterdam. I work at WoodWing on a digital asset management platform, mostly in Angular, with Kotlin and Java behind it.",
    "My colleagues generally say I'm a pleasant person to work with. I care a lot about making development easier for the team, so I end up doing a lot of the work around the features: migrations, test setup, tooling, and the rules our coding agents follow.",
    "Outside work I'm mostly busy with my game, Galactic War. I had never built a game before, only failed attempts, but it's something that genuinely interests me a lot. Right now I'm learning Blender and how to tell if a 3D model is made correctly, and I'm trying to find out how far AI is useful in that process.",
    "I also love optimizing my workspace so AI is as useful as possible while spending the least amount of tokens.",
  ],

  outside: [
    "I like cooking a lot, and I love to spend time and effort on it.",
    "I play strategy games, mostly older ones like Medieval II: Total War and Star Wars: Empire at War.",
    "I'm a huge Lord of the Rings fan.",
    "I built my own computer, which is way too powerful for the games I play.",
    "I keep up with news on a lot of different subjects, from tech to nature, and I watch a lot of nature documentaries.",
  ],
};

export type TimelineEntry = { period: string; title: string; org: string; text: string };

/** My job title at WoodWing, in one place because the site and the CV both use it. */
export const jobTitle = "Software Engineer";

export const timeline: TimelineEntry[] = [
  {
    period: "2023 — now",
    title: jobTitle,
    org: "WoodWing",
    text: "A digital asset management platform: Angular and Nx in front, Kotlin and Java behind. I started here while I was still studying.",
  },
  {
    period: "2025",
    title: "Freelance website",
    org: "Dylan Putman",
    text: "A portfolio for an art director, built on a CMS so new work can be added without me.",
  },
  {
    period: "2021 — 2025",
    title: "Software Engineering, bachelor",
    org: "Amsterdam University of Applied Sciences",
    text: "Graduated in 2025, with a 7.4 for the final internship.",
  },
  {
    period: "2023 — 2024",
    title: "Minor, Artificial Intelligence",
    org: "Amsterdam University of Applied Sciences",
    text: "Machine learning and object detection. My project found parked cars in street video and counted the free parking spaces.",
  },
  {
    period: "2022 — 2023",
    title: "Minor, Blockchain Development",
    org: "Amsterdam University of Applied Sciences",
    text: "Solidity contracts, and tools that scan them for vulnerabilities.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Front end",
    items: ["TypeScript", "Angular", "React", "Next.js", "Nx", "NGXS", "RxJS & signals", "PrimeNG", "Tailwind", "three.js"],
  },
  {
    group: "Back end",
    items: ["Kotlin", "Java", "Spring", "Python", "Elasticsearch", "PostgreSQL", "Supabase", "Docker", "AWS"],
  },
  {
    group: "Mobile & games",
    items: ["Swift / SwiftUI", "Jetpack Compose", "Unreal Engine 5 (C++)", "Blender"],
  },
  {
    group: "AI tooling",
    items: ["Claude Code", "MCP", "Skills, hooks, subagents", "Anthropic API", "PyTorch / YOLO"],
  },
  {
    group: "Testing",
    items: ["Vitest", "Playwright", "Cypress", "Unreal Automation", "GitHub Actions"],
  },
];
