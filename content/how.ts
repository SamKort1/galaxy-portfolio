/** Something I actually wrote, copied as written. `where` says roughly where it comes from. */
export type Said = { text: string; where: string };

export const how = {
  heading: "With people, and with AI.",
  lede: "Most of my day is working with colleagues and with coding agents. This is how I do both.",

  team: {
    title: "With the team",
    body: [
      "What I care about most at work is making development easier for the team.",
      "A lot of that is work around the features. I moved our tests from Karma to Vitest, made CI quicker, grouped the dependency updates, and split the big framework upgrades into pull requests small enough to review.",
      "When I open a big pull request I tell the reviewer what they can skip. When I review, I mostly ask questions and say what the user would run into, and small things can go to a follow-up ticket. I also supervise an intern.",
    ],
    label: "From my reviews and pull requests, as written",
    said: [
      {
        text: "Looks great! I have just one small improvement but otherwise it can be merged!",
        where: "Review summary, 2026",
      },
      {
        text: "The loadPage() method has no error handling. If the API fails, the loading spinner will spin forever.",
        where: "Review comment, 2026",
      },
      {
        text: "Can you explain to me what this is supposed to do? I don't really get it 😅",
        where: "Review comment, 2026",
      },
      {
        text: "The first few commits are only config changes so no need to review those. Apart from that 99% of the changes are test fixes removing fakeAsync and adding a normal async await pattern.",
        where: "From one of my own pull request descriptions, 2026",
      },
      {
        text: "That looks a lot better indeed. I'm not yet very familiar with streams so from now on i'll pay more attention to it. Thanks for the tip 👍",
        where: "My reply when a colleague reviewed my code, 2025",
      },
    ] as Said[],
  },

  ai: {
    title: "With AI",
    body: [
      "What I think is most important about developing right now: AI is allowed to do most of the writing, but staying in the loop is very important. What is it building, why did it choose this way, and how can it improve itself?",
      "AI can do almost anything, but I like to take it to the limit. Game development is a good example, because it still has a lot of progress to make there.",
      "I also love optimizing my workspace so AI is as useful as possible while spending the least amount of tokens.",
    ],
    label: "Things I typed to an agent, as written",
    said: [
      {
        text: "Can you first explain to me exactly what was changed and why? I feel like it's not a correct fix.",
        where: "At work, August 2026",
      },
      {
        text: "Okey, in total it 46 file changes. That's too large. Please divide it up into separate branches.",
        where: "At work, September 2026",
      },
      {
        text: "It's a review, you are not supposed to write..",
        where: "At work, October 2026. It had started fixing a colleague's pull request.",
      },
      {
        text: "Write a short prompt for fable about what you've done now and to see if it can improve anything. Keep it neutral so that it doesn't have a bias towards what we've already build.",
        where: "At work, November 2026. Fable is a second model I use to check the first.",
      },
      {
        text: "Let's do this piece by piece and with my human eye on it as well",
        where: "Galactic War, December 2026. About fixing a 3D model.",
      },
    ] as Said[],
  },

  more: "That was one ticket. The skills, hooks and rules behind it are on their own page.",
};
