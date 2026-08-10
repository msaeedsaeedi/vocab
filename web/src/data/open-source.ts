export const openSourceContent = {
  hero: {
    heading: "Built in the open.",
    body: "VOCAB's core is open source. That means the learning mechanics behind the product can be inspected, questioned, tested, and improved instead of being hidden behind vague claims about \"intelligence\" or \"personalization.\"",
    cta: "View the project on GitHub →",
  },
  why: {
    body: "VOCAB is experimenting with systems that can influence: what a learner sees; when a word returns; how feedback is interpreted; how learning pace changes; what the system believes about previous learning. Those decisions should be understandable. Open source gives contributors and users a way to inspect how the system behaves, challenge assumptions, and help improve it.",
    close: "The goal is not openness as branding. The goal is inspectable learning mechanics.",
  },
  openToday: {
    body: "VOCAB's core application is open source and currently licensed under GPL-3.0. The project includes the systems behind the current learning loop, including areas such as: background operation; vocabulary exposure; recall interactions; learner feedback; scheduling and pacing; local learner history; the core desktop experience.",
    note: "The exact scope should always match what is actually present in the repository.",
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
    note: "This is the current core. The algorithms and product behavior around these steps are still evolving.",
  },
  localFirst: {
    body: "VOCAB's core direction is local-first. Learner history and the core learning loop are intended to remain close to the learner rather than requiring every interaction to pass through a cloud service. That matters for: privacy; transparency; reliability; offline use; user ownership of learning history.",
    items: ["Cloud sync", "Cross-device continuity", "Optional connected capabilities"],
    note: "Those services should remain distinct from the core rather than becoming an invisible dependency.",
  },
  problems: {
    questions: [
      { title: "What counts as exposure?", body: "A word being visible does not guarantee that it was noticed." },
      { title: "What counts as recall?", body: "A missed notification does not prove that the learner forgot." },
      { title: "What should happen next?", body: "Scheduling needs to respond to incomplete and uncertain evidence." },
      { title: "How much interruption is acceptable?", body: "The most effective system is not necessarily the one that asks for the most interaction." },
      { title: "What should the system store?", body: "A useful learner model should remain proportional to what the product actually needs." },
    ],
    note: "These problems sit across engineering, UX, learning research, and privacy. That makes VOCAB broader than a codebase alone.",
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
  directions: {
    groups: [
      { status: "Researching", items: ["Better recall timing", "More reliable exposure signals", "Lower-interruption feedback", "Improved adaptive pacing", "Better interpretation of learner history"] },
      { status: "Exploring", items: ["Richer language relationships", "Multilingual systems", "Voice interaction", "Pronunciation feedback", "Scenario-based practice", "Additional active-learning modes", "Optional connected services"] },
    ],
    note: "Exploring does not mean committed. Some directions may change, narrow, or disappear.",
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
