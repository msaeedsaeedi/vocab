export const productContent = {
  hero: {
    heading: "Language learning that works around your routine.",
    body: "VOCAB is a research-stage language-learning application that runs quietly in the background and brings vocabulary into the environment you already use. Instead of asking you to begin another study session, VOCAB explores when a word should appear, when it should return, and how your interactions should influence what happens next.",
    cta: "Try the alpha →",
    status: "Current · Research-stage · English first",
  },
  afterInstall: {
    heading: "What happens after you install VOCAB?",
    lead: "You install it once. Then VOCAB begins working in the background.",
    steps: [
      { title: "1. A word enters your environment.", body: "VOCAB currently uses your desktop background to introduce vocabulary. The goal is simple: create useful exposure without asking you to stop what you're doing and open a lesson." },
      { title: "2. You continue your day.", body: "There is no study session that needs to remain open. You work, read, browse, write, or study as usual. VOCAB waits." },
      { title: "3. The word returns.", body: "Later, VOCAB attempts recall. Today, that interaction primarily happens through lightweight notifications. You might remember the meaning clearly, recognize it only partially, or not remember it at all. Each of those outcomes can tell us something different." },
      { title: "4. The system adjusts.", body: "Your feedback can influence: how many words appear; how they are spaced; when previously encountered words return; how the learning pace changes over time. The aim is not simply to show more vocabulary. It is to make each appearance more useful." },
    ],
  },
  loop: {
    heading: "One loop, repeated over time.",
    loop: "Exposure → Recall → Feedback → Adaptation → Return",
    body: "VOCAB keeps a history of what you have encountered and how previous interactions went. That history can influence future decisions. A word that appears once should not simply disappear into a completed list. It can return. And what happens when it returns can influence what happens after that.",
  },
  adapts: {
    items: [
      { title: "Learning pace", body: "VOCAB can adjust how much vocabulary enters the learning loop." },
      { title: "Spacing", body: "Words do not all need to appear at the same interval." },
      { title: "Returning words", body: "Previously encountered vocabulary can be scheduled to return instead of being treated as permanently finished." },
      { title: "Learner feedback", body: "Recall responses become part of the history used by the learning system." },
    ],
    note: "The current implementation is still early. These mechanisms exist, but the quality of the decisions around them is actively being improved.",
  },
  hardPart: {
    heading: "The difficult part isn't showing a word.",
    lead: "It's deciding what should happen next.",
    items: [
      { title: "Recall timing", body: "When should a word return? A fixed delay is unlikely to be equally useful for every learner, every word, and every previous interaction. VOCAB is researching how timing should adapt." },
      { title: "Exposure certainty", body: "A word appearing on your desktop does not guarantee that you noticed it. VOCAB is exploring better ways to distinguish screen exposure from meaningful exposure." },
      { title: "Feedback without interruption", body: "Notifications provide a direct interaction, but they are easy to miss and can become disruptive. We are researching quieter ways to collect useful signals." },
      { title: "Partial knowledge", body: "Language knowledge is rarely just known or unknown. You may recognize a word but fail to recall it. You may recall its meaning but use it imprecisely. Understanding those differences is part of the product research." },
    ],
  },
  attention: {
    heading: "Less attention, not more engagement.",
    body: "Many products are designed to maximize the amount of time you spend inside them. VOCAB has a different constraint. If learning requires constant interruption, another dashboard, another streak, and another habit to maintain, then part of the learning problem has been handed back to the learner. The product should earn attention only when that attention has a useful purpose.",
    close: "The goal is not more interaction. The goal is better learning with less management.",
  },
  history: {
    heading: "Built around learner history.",
    body: "VOCAB is designed around a continuing history rather than isolated sessions. Over time, the system can build a richer picture of: what you have encountered; what has returned; what you recalled; what remained uncertain; how frequently words have appeared; how previous interactions went. That history can influence future word selection, pacing, and recall.",
    note: "The learner model is still evolving. VOCAB should not pretend to perfectly \"know what you know.\" It makes decisions from incomplete evidence — and improving that evidence is part of the research.",
  },
  localFirst: {
    heading: "Local first.",
    body: "The core direction is local and private. Learner history and the core learning loop are designed to remain close to the learner rather than requiring a cloud account for every interaction. Connected capabilities may exist separately where they are genuinely useful.",
    items: ["Cloud sync", "Cross-device continuity", "Connected services that require external infrastructure"],
    note: "These are optional directions rather than requirements for the core learning model.",
  },
  englishFirst: {
    heading: "English first. Language later.",
    body: "VOCAB currently begins with English vocabulary. But the system is being designed with a broader language-learning direction in mind.",
    items: ["multilingual learning", "richer relationships between words and meanings", "word senses and context", "relationships across languages", "a deeper model of learner familiarity", "learning beyond isolated vocabulary"],
    extended: "We are also exploring possible learning surfaces such as voice interaction, pronunciation feedback, scenario-based practice, and more active learning modes. These ideas may change, narrow, or disappear as the product develops. They are explorations, not commitments.",
  },
  notBecoming: {
    body: "VOCAB is not trying to become another place you have to spend an hour every day. It is not trying to reward activity for its own sake. And it is not assuming that one learning interaction works equally well for everyone.",
    points: ["bring useful language into existing routines", "bring it back when recall matters", "learn from what happens", "ask for as little unnecessary attention as possible"],
  },
  status: {
    groups: [
      { status: "Current", items: ["Background operation", "Desktop vocabulary exposure", "Recall prompts", "Learner feedback", "Adaptive pacing", "Returning vocabulary", "English-first implementation"] },
      { status: "Researching", items: ["Recall timing", "Exposure certainty", "Feedback quality", "Lower-interruption recall", "Individual pacing", "Partial learner knowledge"] },
      { status: "Exploring", items: ["Multilingual language representation", "Richer learner modeling", "Voice interaction", "Pronunciation feedback", "Scenario-based practice", "Active-learning modes", "Optional connected services"] },
    ],
    note: "Nothing in Exploring should be read as a promised feature.",
  },
  cta: {
    heading: "Want to experience the current product?",
    body: "VOCAB is still early. That means the alpha may change quickly, some interactions may be rough, and some experiments may fail. That's part of the work. If you're comfortable using unfinished software and giving useful feedback, we'd like to learn from you.",
    cta: "Try the alpha →",
  },
} as const;
