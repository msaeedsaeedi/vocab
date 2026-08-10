export const openSourceContent = {
  hero: {
    heading: "Built in the open.",
    body: "Inspect the learning loop, question its assumptions, and improve the systems that decide what returns and when.",
    cta: "View the project on GitHub →",
  },
  why: {
    body: "VOCAB influences what a learner sees, when a word returns, and how feedback changes the pace. Those decisions should be understandable and open to challenge.",
    close: "The goal is not openness as branding. The goal is inspectable learning mechanics.",
  },
  openToday: {
    body: "The core desktop application is licensed under GPL-3.0. The repository includes background operation, desktop exposure, recall interactions, feedback, scheduling, pacing, and local learner history.",
    note: "The repository is the definitive record of what is implemented.",
    links: { repository: "View repository →", license: "Read the license →" },
  },
  architecture: {
    lead: "At a high level, VOCAB currently works as a local background application.",
    steps: [
      { title: "Vocabulary enters the learning loop", body: "A word is selected from the current vocabulary source." },
      { title: "Exposure happens in the desktop environment", body: "VOCAB currently uses the desktop background as one way to introduce vocabulary without requiring an active study session." },
      { title: "Recall happens later", body: "A previously encountered word can return through a recall interaction." },
      { title: "Feedback becomes history", body: "Learner responses are stored as part of the continuing learning state." },
      { title: "History influences future decisions", body: "Spacing, pacing, and future word appearances can adapt over time." },
    ],
    note: "The algorithms and product behavior around these steps are still evolving.",
  },
  localFirst: {
    body: "Learner history and the core loop are intended to remain close to the learner instead of sending every interaction through a cloud service.",
    items: ["Cloud sync", "Cross-device continuity", "Optional connected capabilities"],
    note: "Those services should remain distinct from the core rather than becoming an invisible dependency.",
  },
  contribute: {
    items: [
      { title: "Engineering", body: "Core application behavior · Scheduling · Performance · Windows integration · Local storage · Testing · Reliability" },
      { title: "Product & UX", body: "Recall interactions · Feedback mechanisms · Attention cost · Accessibility · Onboarding · Control and settings" },
      { title: "Language", body: "Vocabulary quality · Definitions · Examples · Language relationships · Future multilingual work" },
      { title: "Research", body: "Learning models · Spacing · Recall · Exposure certainty · Evaluation methods · Experiment design" },
      { title: "Documentation", body: "Contributor guides · Technical explanations · Research notes · Product behavior" },
    ],
    note: "You do not need to contribute code to contribute meaningfully.",
  },
  cta: {
    heading: "Contribute where the work is real.",
    body: "The best place to understand the current state of VOCAB is the repository itself.",
    links: {
      github: "View GitHub →",
      issues: "Browse issues →",
      discussions: "Join discussions →",
      research: "More interested in learning questions? Explore the research →",
      alpha: "Want to try the current product? Join the alpha →",
    },
  },
} as const;
