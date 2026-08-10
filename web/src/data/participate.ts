export type ParticipatePath = {
  id: "alpha" | "research" | "discussion" | "contribute";
  title: string;
  body: string;
  cta: string;
  href?: string;
  external?: boolean;
};

export const participateContent = {
  hero: {
    heading: "Help shape what VOCAB becomes.",
    body: "The product is unfinished, the research questions are open, and useful feedback can still change the direction. You only need a real perspective.",
  },
  paths: [
    { id: "alpha", title: "Try the alpha", body: "Use VOCAB in your normal routine and tell us what feels useful, interruptive, confusing, or easy to ignore.", cta: "I'm interested in alpha testing →" },
    { id: "research", title: "Take part in research", body: "Help us understand how people encounter, forget, recall, and use language through interviews or product experiments.", cta: "I'd like to take part in research →" },
    { id: "discussion", title: "Discuss the product", body: "Share a perspective as a learner, educator, parent, researcher, language professional, or product builder. No installation needed.", cta: "Start a product discussion →" },
    { id: "contribute", title: "Contribute to the open-source project", body: "Help with code, testing, language data, documentation, product thinking, or research discussion.", cta: "Explore the open-source project →", href: "https://github.com/msaeedsaeedi/vocab", external: true },
  ] satisfies ParticipatePath[],
  context: {
    noWaitlist: "Contributors can go straight to the repository—no form required.",
  },
  parents: {
    body: "If you're interested in VOCAB for someone younger, we'd prefer to hear from you rather than collect information directly from a child. VOCAB's current product and research are still evolving, and any future work involving younger learners should be designed with appropriate safeguards and consent.",
    cta: "Discuss learning for younger users →",
  },
  expectations: {
    lead: "Useful participation does not mean positive feedback. Tell us when:",
    items: ["something is annoying", "the product misunderstands you", "the learning idea does not fit your routine", "another tool already solves the problem better", "the value is unclear", "you would not install it"],
    close: "Those answers are useful. We're trying to understand whether the product deserves to exist — not manufacture agreement.",
  },
} as const;
