export type PageShellContent = {
  title: string;
  eyebrow?: string;
  intro?: string;
};

export const pageShells = {
  home: {
    title: "Learn words without making time for another learning app.",
    intro:
      "VOCAB explores a different kind of language learning — one that fits into the routines you already have, bringing exposure and recall into your day without asking you to build another study habit.",
  },
  product: {
    eyebrow: "Product",
    title: "Language learning that works around your routine.",
    intro:
      "VOCAB is a research-stage language-learning application that runs quietly in the background and brings vocabulary into the environment you already use. Instead of asking you to begin another study session, VOCAB explores when a word should appear, when it should return, and how your interactions should influence what happens next.",
  },
  research: {
    eyebrow: "Research",
    title: "Learning is easy to show. Harder to understand.",
    intro:
      "Can language learning fit into everyday digital routines without losing the benefits of meaningful recall?",
  },
  participate: {
    eyebrow: "Participate",
    title: "Help shape what VOCAB becomes.",
    intro:
      "VOCAB is still early. That means the product is unfinished, the research questions are open, and useful feedback can still change the direction.",
  },
  openSource: {
    eyebrow: "Open Source",
    title: "Built in the open.",
    intro:
      "VOCAB's core is open source. That means the learning mechanics behind the product can be inspected, questioned, tested, and improved instead of being hidden behind vague claims about \"intelligence\" or \"personalization.\"",
  },
  partners: {
    eyebrow: "Partners",
    title: "Explore the problem with us.",
    intro:
      "VOCAB is an early product and research project exploring how language learning can fit into everyday digital routines. We are interested in working with people and organizations that can help us understand the problem better, test the product responsibly, expand the research, or support the work where there is genuine alignment.",
  },
  privacy: { eyebrow: "Legal", title: "Privacy" },
  terms: { eyebrow: "Legal", title: "Terms" },
  license: { eyebrow: "Legal", title: "License" },
  contact: { eyebrow: "Contact", title: "Start a conversation." },
} satisfies Record<string, PageShellContent>;
