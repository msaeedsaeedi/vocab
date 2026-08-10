export const productContent = {
  hero: {
    heading: "Language learning that works around your routine.",
    body: "VOCAB runs quietly in the background, introduces vocabulary through your desktop, and brings words back later for recall.",
    cta: "Try the alpha →",
    status: "Current · Research-stage · English first",
  },
  afterInstall: {
    heading: "A learning loop outside the lesson.",
    lead: "Install it once, then continue with your day.",
    steps: [
      { title: "A word appears", body: "Vocabulary enters the desktop environment without opening a lesson." },
      { title: "You carry on", body: "You work, read, browse, or study as usual. VOCAB waits." },
      { title: "The word returns", body: "A lightweight prompt asks what you remember." },
      { title: "Your response matters", body: "Feedback influences pacing, spacing, and when the word returns again." },
    ],
  },
  loop: {
    heading: "One loop, repeated over time.",
    loop: "Exposure → Recall → Feedback → Adaptation → Return",
    body: "VOCAB keeps a local history of encounters and responses. A word does not disappear into a completed list; it can return, and that response can shape what follows.",
  },
  adapts: {
    items: [
      { title: "Learning pace", body: "VOCAB can adjust how much vocabulary enters the learning loop." },
      { title: "Spacing", body: "Words do not all need to appear at the same interval." },
      { title: "Returning words", body: "Previously encountered vocabulary can be scheduled to return instead of being treated as permanently finished." },
      { title: "Learner feedback", body: "Recall responses become part of the history used by the learning system." },
    ],
    note: "These mechanisms work today. The quality of the decisions around them is still being improved.",
  },
  hardPart: {
    heading: "The difficult part isn't showing a word.",
    items: [
      { title: "Recall timing", body: "A fixed delay is unlikely to suit every learner, word, and previous response." },
      { title: "Exposure certainty", body: "A word appearing on screen does not guarantee that it was noticed." },
      { title: "Quiet feedback", body: "Notifications are direct, but they are easy to miss and easy to overuse." },
      { title: "Partial knowledge", body: "Recognition, recall, and precise use are different forms of familiarity." },
    ],
  },
  attention: {
    heading: "Less attention, not more engagement.",
    body: "If learning requires constant interruption, another dashboard, and another habit to maintain, the work has been handed back to the learner. VOCAB should earn attention only when it has a useful purpose.",
    close: "The goal is not more interaction. The goal is better learning with less management.",
  },
  localFirst: {
    heading: "Local first.",
    body: "Learner history and the core loop are designed to remain close to the learner rather than requiring a cloud account for every interaction.",
  },
  englishFirst: {
    heading: "English first. Language later.",
    body: "VOCAB currently begins with English vocabulary. But the system is being designed with a broader language-learning direction in mind.",
    extended: "Richer language relationships, voice, pronunciation, and active practice remain exploratory directions, not commitments.",
  },
  cta: {
    heading: "Want to experience the current product?",
    body: "VOCAB is still early. That means the alpha may change quickly, some interactions may be rough, and some experiments may fail. That's part of the work. If you're comfortable using unfinished software and giving useful feedback, we'd like to learn from you.",
    cta: "Try the alpha →",
  },
} as const;
