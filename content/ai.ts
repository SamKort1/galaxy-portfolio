export type PipelineStage = {
  id: string;
  label: string;
  title: string;
  text: string;
  detail: string;
};

/** One ticket at work, start to finish. This is the skill I run most days. */
export const pipelineStages: PipelineStage[] = [
  {
    id: "ticket",
    label: "Ticket",
    title: "I paste a ticket key.",
    text: "The agent reads the ticket, the comments and any linked design docs, then makes a branch from the latest main.",
    detail: "Jira through MCP · git",
  },
  {
    id: "plan",
    label: "Plan",
    title: "It comes back with a plan and waits.",
    text: "It looks at the code first and tells me what it wants to do and which options it sees. Nothing gets written until I say yes. This is where I ask why it chose that way.",
    detail: "First stop",
  },
  {
    id: "build",
    label: "Build",
    title: "It writes the change.",
    text: "After every edit a hook runs Prettier and ESLint on that file and gives the errors straight back to the model, so lint problems don't reach review.",
    detail: "Hook after every edit",
  },
  {
    id: "check",
    label: "Check",
    title: "It checks its own work.",
    text: "It runs the tests and opens the app in a real browser, or I test it by hand. The report has to say what was run and what wasn't.",
    detail: "Vitest · Playwright · browser",
  },
  {
    id: "review",
    label: "Review",
    title: "Three separate reviews.",
    text: "A simplify pass, a code review and a security review, each in its own fresh session so they don't just agree with each other. Security findings are only reported. I decide what happens with them.",
    detail: "Three fresh sessions",
  },
  {
    id: "push",
    label: "Push",
    title: "I push, it opens the pull request.",
    text: "Nothing leaves my machine until I say so. When colleagues leave comments, I check each one against the code before anything changes.",
    detail: "Second stop",
  },
];

export type Skill = { name: string; purpose: string; how: string };

/** The long version, shown on /ai. */
export const aiDetail = {
  heading: "My setup for working with AI.",
  lede: "I think AI should be allowed to do most of the writing, but staying in the loop is very important to me. What is it building, why did it choose this way, and how can it improve itself? This page is the setup I use for that.",

  numbers: [
    { value: "1,793", label: "messages I typed to an agent" },
    { value: "91", label: "days I used it" },
    { value: "14", label: "words in a typical message" },
    { value: "20+", label: "skills written" },
  ],
  numbersSource: "Counted from my own session logs and prompt history, 30 June to 11 December 2026.",

  skills: {
    title: "Skills I wrote",
    intro: "A skill is a written procedure the agent follows. These are the four I use most at work.",
    items: [
      {
        name: "ticket-to-pr",
        purpose: "From a ticket to an open pull request.",
        how: "Reads the ticket, makes a plan and waits for my OK, builds it, checks it, runs the review steps, and waits again before anything is pushed.",
      },
      {
        name: "pre-pr-review",
        purpose: "Checks before a branch becomes a pull request.",
        how: "A simplify pass, a code review that fixes what it finds, and a security review that only reports. Each one runs in a fresh session. If a step fails it stops and commits nothing.",
      },
      {
        name: "review-pr",
        purpose: "Helps me review a colleague's pull request.",
        how: "It gives me a numbered list of possible comments. I pick the ones worth posting and they go into my pending review. Only I can submit it.",
      },
      {
        name: "review-agent-prs",
        purpose: "For pull requests that agents wrote.",
        how: "A checklist based on what I kept finding in those pull requests: tests that repeat each other, and code that guards against things a user can't do. If I see the same thing three times, it becomes a rule for the agent that writes them.",
      },
    ] satisfies Skill[],
  },

  sessions: {
    title: "One session per ticket",
    body: [
      "Galactic War is where I take this the furthest. One long-running session hands out the work. It starts a new session for each ticket, each in its own git worktree. Every session gets a brief, writes a plan and a short report, and merges its own branch. Only the main session pushes, and only when I say so.",
      "The tickets are files in the repo, on a board I built for it. Small tickets run on their own. Anything that changes how the game feels waits until I've played it.",
      "I had the agents go through their own logs to see where the tokens went. A lot of it went to threads that ran for days and kept growing, so now the main session is cleared at the end of every day. My one condition was that saving tokens could not make the model worse.",
    ],
    facts: [
      { value: "240+", label: "sessions started" },
      { value: "1,055", label: "tickets in the repo" },
      { value: "2,627", label: "commits co-authored by AI" },
    ],
    boardCaption: "The board the sessions work from.",
    rosterLabel: "Helper agents, each on a fixed model",
    roster: [
      { name: "engine-scout", model: "Sonnet · low effort", job: "Looks things up in the engine source. Has to give file and line." },
      { name: "ue-reviewer", model: "Opus", job: "Reviews C++ for memory, lifetimes, tick cost and tests." },
      { name: "image-judge", model: "Opus", job: "Looks at a render and answers pass or fail per checklist line." },
      { name: "asset-artist", model: "Sonnet", job: "Runs the art pipeline. A hook limits where it can write." },
      { name: "ui-concept", model: "Opus", job: "Turns a UI mockup into a concept image." },
    ],
  },

  work: {
    title: "At work",
    body: [
      "I wrote the first agent rules for our main repositories, and after that the rest of the setup: project instructions, rule files for state, testing and module boundaries, skills for the chores we repeat, a format-and-lint hook, an allow and deny list, and a review bot on pull requests.",
      "For a large design-system migration I wrote a skill that turns each component into the same steps: list what it does, record the behaviour and the tests, rewrite it, port the tests, and check it in the running app.",
      "I also review pull requests that agents wrote. When the same comment keeps coming back, it goes into the agents' rules so it doesn't come up again.",
    ],
  },

  rules: {
    title: "Things the agents can't skip",
    items: [
      {
        title: "Some commands are blocked",
        text: "Push, hard reset, rm -rf and publish are denied in the repo's settings. Anything that costs credits or deploys has to ask me first.",
      },
      {
        title: "Hooks check things automatically",
        text: "One hook blocks edits to binary files. Another keeps a session from finishing until its ticket, plan and report exist. The hooks have tests of their own.",
      },
      {
        title: "Reviews run separately",
        text: "Simplify, review and security each run in their own session. For the game there is also a read-only reviewer for the C++ and one that judges renders.",
      },
      {
        title: "It has to say what it didn't do",
        text: "A skill must report what it did not run. An agent that looks something up must answer \"not found\" instead of guessing.",
      },
      {
        title: "Corrections are saved",
        text: "When I correct an agent, the correction goes into its memory, so I don't have to say it twice.",
      },
      {
        title: "Cheaper models for routine work",
        text: "A table says which model and effort level each kind of task gets. This is a big part of spending fewer tokens.",
      },
    ],
  },

  art: {
    title: "3D models and images",
    body: [
      "This is the part I'm learning right now: Blender, and how to tell if a 3D model is made correctly. I'm trying to find out how far AI is useful in this process.",
      "What I've found so far: AI is useful for concepts and for a first version of a model. It is not good at judging its own work. Hands, textures and rigs I check myself.",
      "At one point I did a whole unit by hand to compare: a high-poly model, retopology, UV unwrap, a 2k texture, then rigging. It still looked good at the end. My conclusion was that we were making things very complicated when it wasn't necessary.",
    ],
    steps: [
      { tool: "Higgsfield", job: "Concept boards and UI concepts" },
      { tool: "Tripo", job: "3D models from the concepts" },
      { tool: "Blender", job: "Rigging and checking the models" },
      { tool: "Unreal Engine", job: "Import, tests and the game itself" },
    ],
    caption: "A faction board from the game. Concepts like this get turned into models.",
  },
};
