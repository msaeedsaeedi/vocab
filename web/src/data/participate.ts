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
    body: "VOCAB is still early. That means the product is unfinished, the research questions are open, and useful feedback can still change the direction. You do not need to be an expert in language learning to contribute. You only need a real perspective.",
  },
  paths: [
    { id: "alpha", title: "Try the alpha", body: "Use an unfinished version of VOCAB in your normal routine and tell us what happens. We're especially interested in: what feels useful; what interrupts you; what gets ignored; what you remember; what feels confusing; what you wish the product understood better. The alpha may change quickly. Some experiments may fail. That is expected.", cta: "I'm interested in alpha testing →" },
    { id: "research", title: "Take part in research", body: "Help us understand how people encounter, forget, recall, and use language. Research participation may include: short surveys; product experiments; interviews; discussions about your current learning habits; feedback on new learning interactions. You do not need to already use VOCAB. And you do not need to agree with the product thesis. People whose current learning system already works well are useful participants too.", cta: "I'd like to take part in research →" },
    { id: "discussion", title: "Discuss the product", body: "Some of the most useful feedback does not require installing anything. If you are a learner, educator, parent, researcher, language professional, product builder, or someone with a strong perspective on the problem, we'd like to hear how you see it.", cta: "Start a product discussion →" },
    { id: "contribute", title: "Contribute to the open-source project", body: "VOCAB's core is open source. Contributions can include more than code. You can help with: implementation; testing; bug reports; UX and product thinking; language data; documentation; research discussions; technical review.", cta: "Explore the open-source project →", href: "https://github.com/msaeedsaeedi/vocab", external: true },
  ] satisfies ParticipatePath[],
  context: {
    body: "We only ask for information that helps with that specific kind of participation. For example, alpha testing may require basic platform and language information. Research participation may ask about your learning context and whether you're open to an interview. A developer heading to GitHub should not need to fill out a marketing form first.",
    noWaitlist: "No universal waitlist. Your reason for participating matters more than simply collecting another email address.",
  },
  unsure: {
    body: "Choose the path closest to what you want to do. You can always change later.",
    links: ["Alpha testing →", "Research →", "Product discussion →", "Open source →"],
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
  ready: [
    { title: "Try the product.", cta: "Join the alpha →" },
    { title: "Help investigate the problem.", cta: "Take part in research →" },
    { title: "Challenge or improve the project.", cta: "Contribute on GitHub →" },
  ],
} as const;
