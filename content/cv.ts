import { jobTitle } from "./profile";

/**
 * Content for /cv and the PDF printed from it (`npm run cv`).
 * It has to fit on one A4 page, so keep entries short.
 */
export const cv = {
  summary: [
    "Software engineer in Amsterdam. I work at WoodWing on a digital asset management platform, mostly in Angular, with Kotlin and Java behind it.",
    "I care a lot about making development easier for the team: migrations, test setup, tooling, and how we work with coding agents. Outside work I'm building my first game in Unreal Engine.",
  ],

  experience: [
    {
      title: jobTitle,
      org: "WoodWing",
      period: "2023 — now",
      points: [
        "Full-stack work on a digital asset management platform: Angular and Nx in front, Kotlin and Java behind, on AWS.",
        "Moved the frontend monorepo to standalone components, signals and zoneless change detection, in small pull requests.",
        "Moved the tests from Karma to Vitest, made CI faster, and keep the repo on current Angular, Nx and TypeScript releases.",
        "Built features through the whole stack, such as a plugin platform and hierarchical taxonomy.",
        "Set up how the team works with coding agents: project instructions, rules, skills, hooks and a review bot on pull requests.",
        "Supervise an intern and review pull requests from colleagues and from coding agents.",
      ],
    },
    {
      title: "Freelance website",
      org: "Dylan Putman",
      period: "2025",
      points: ["Portfolio site for an art director, built with Next.js and Sanity so new work can be added without me."],
    },
  ],

  projects: [
    {
      name: "Galactic War",
      kind: "strategy game, Unreal Engine 5",
      period: "2026 — now",
      text: "My first game: a turn-based campaign map with real-time battles. AI writes most of the C++ through a ticket board and per-ticket agent sessions that I set up. I review, playtest, and do the 3D work in Blender.",
    },
    {
      name: "Life Map",
      kind: "iOS and Android app",
      period: "2026",
      text: "Puts your travel photos on a map. SwiftUI, Jetpack Compose and Supabase. In the App Store.",
    },
    {
      name: "Daily Shorts",
      kind: "automated video pipeline",
      period: "2026",
      text: "Researched, wrote, voiced, edited and uploaded one short video a day on its own. Python, Anthropic SDK, ffmpeg.",
    },
  ],

  education: [
    {
      title: "Software Engineering, bachelor",
      org: "Amsterdam University of Applied Sciences",
      period: "2021 — 2025",
      text: "Graduated in 2025. Minors in Artificial Intelligence and Blockchain Development. 7.4 for the final internship.",
    },
    {
      title: "Business & Economics profile",
      org: "Spinoza Lyceum, Amsterdam",
      period: "2016 — 2021",
      text: "",
    },
  ],

  skills: [
    { group: "Front end", items: ["TypeScript", "Angular", "React", "Next.js", "Nx", "RxJS and signals", "three.js"] },
    { group: "Back end", items: ["Kotlin", "Java", "Spring", "Python", "Elasticsearch", "PostgreSQL", "AWS", "Docker"] },
    { group: "Mobile and games", items: ["Swift and SwiftUI", "Jetpack Compose", "Unreal Engine 5 (C++)", "Blender"] },
    { group: "AI tooling", items: ["Claude Code", "MCP", "skills, hooks and subagents", "Anthropic API"] },
    { group: "Testing", items: ["Vitest", "Playwright", "Cypress", "GitHub Actions"] },
  ],

  languages: [
    { name: "Dutch", level: "C2" },
    { name: "English", level: "C1" },
    { name: "German", level: "A2" },
  ],

  interests:
    "Cooking, older strategy games (Medieval II: Total War, Empire at War), Lord of the Rings, my self-built PC, nature documentaries.",
};
