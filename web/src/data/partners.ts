export const partnersContent = {
  hero: {
    heading: "Explore the problem with us.",
    body: "VOCAB is an early product and research project exploring how language learning can fit into everyday digital routines. We are interested in working with people and organizations that can help us understand the problem better, test the product responsibly, expand the research, or support the work where there is genuine alignment.",
    note: "This page is for collaborators — not only investors.",
    cta: "Start a conversation →",
  },
  why: {
    body: "People encounter language constantly. They read, work, browse, study, watch, communicate, and increasingly interact with systems that produce language for them. But exposure does not guarantee recall. And many learning products still depend on a separate habit: open the app, begin a lesson, study, return later. VOCAB is exploring a different model. Language can enter an existing digital routine, return over time, and adapt based on what the learner actually does. The current implementation begins with English vocabulary. The larger questions involve recall, attention, learner history, timing, and eventually broader language learning.",
  },
  interesting: {
    items: [
      { title: "Language learning", body: "How do people move from recognition to recall to precise use?" },
      { title: "Human attention", body: "How much interruption is useful before a learning system starts working against the user?" },
      { title: "Adaptive systems", body: "How should learner history influence what appears next?" },
      { title: "Privacy", body: "How can a learner-aware system remain local, understandable, and proportional in the data it uses?" },
      { title: "Product design", body: "Can useful learning happen without creating another demanding daily habit?" },
    ],
    note: "These are still open questions. That is precisely why collaboration can be valuable at this stage.",
  },
  stage: {
    groups: [
      { status: "Current", items: ["English-first vocabulary learning", "Desktop exposure", "Recall interactions", "Feedback-driven pacing", "Local learner history", "Open-source core"] },
      { status: "Researching", items: ["Recall timing", "Exposure certainty", "Feedback quality", "Lower-interruption interaction", "Learner-specific pacing", "Partial knowledge"] },
      { status: "Exploring", items: ["Multilingual learning", "Richer language relationships", "Deeper learner modeling", "Voice and pronunciation interactions", "Scenario-based practice", "Active-learning modes", "Optional cloud services"] },
    ],
    note: "The exploratory layer is intentionally not a roadmap. Some directions may change or disappear as the research develops.",
  },
  collaborate: [
    { title: "Research collaboration", body: "For universities, labs, researchers, and practitioners working in areas such as language acquisition, memory and retrieval, HCI, education, cognitive science, adaptive systems, learning analytics. Possible collaboration could include experiment design, evaluation methods, research discussion, or studies built around real product behavior.", cta: "Discuss research collaboration →" },
    { title: "Education collaboration", body: "For educators, schools, language programs, and organizations interested in how language learning fits into existing study environments. We are especially interested in learning from people who understand vocabulary development, student attention, classroom constraints, learner motivation, multilingual contexts, and younger learners through parent or educator involvement. VOCAB is not currently presented as a finished institutional product. At this stage, educational collaboration is primarily about learning, testing, and understanding fit.", cta: "Discuss education collaboration →" },
    { title: "Technical collaboration", body: "For developers, infrastructure providers, language technology teams, and open-source contributors. Areas of interest may include local-first systems, language data, Windows integration, efficient background software, privacy-preserving analytics, multilingual representation, evaluation infrastructure. The core is open source, so technical partners can inspect the project directly.", cta: "Explore the open-source project →" },
    { title: "Support or sponsorship", body: "Some organizations or individuals may want to support the work without participating directly in product development. Support could help enable work such as broader alpha testing, research infrastructure, multilingual experimentation, accessibility work, independent evaluation, and product and engineering development. Any sponsorship should be transparent and should not determine research conclusions.", cta: "Discuss support →" },
    { title: "Strategic investment", body: "VOCAB is still early. We do not want to disguise that with artificial traction language or speculative certainty. For people evaluating the longer-term opportunity, the current story is: a real language-learning problem; a distinct product hypothesis; an open technical foundation; active research questions; an expanding but deliberately uncommitted product space. We are open to conversations where there is strong strategic alignment.", cta: "Start a strategic conversation →" },
  ],
  antiPartnership: {
    heading: "What partnership should not mean",
    body: "A partner should not need to accept the VOCAB thesis before engaging. Useful collaboration may challenge: whether ambient learning works; whether recall timing can be improved meaningfully; whether learners tolerate the interaction model; whether the product should remain narrow; whether certain future directions are worth pursuing at all.",
    close: "The goal is not to collect logos. The goal is to improve the quality of the product and the evidence behind it.",
  },
  openCore: {
    body: "VOCAB's core is open source under GPL-3.0. The product direction is local-first, with learner history and core learning behavior remaining close to the learner. Optional connected services may exist separately where they add real value. That structure gives VOCAB room to explore sustainable services without making the core learning system opaque.",
  },
  contact: {
    heading: "Interested in working together?",
    body: "Tell us what kind of collaboration you have in mind and why VOCAB is relevant to your work.",
    noPitchDeck: "No pitch-deck gate. No generic newsletter signup disguised as partnership interest.",
    cta: "Start a conversation →",
  },
} as const;
