export type ResearchQuestion = {
  question: string;
  answer: string;
};

export type StatusGroup = {
  status: "Current" | "Researching" | "Exploring";
  items: readonly string[];
};

export type TrustItem = {
  heading: string;
  body: string;
  cta?: string;
  href?: string;
  external?: boolean;
};

export type ParticipationPath = {
  id: "alpha" | "research" | "discussion" | "contribute";
  title: string;
  body: string;
  cta: string;
  href: string;
  external?: boolean;
};

export const homeContent = {
  hero: {
    headline: "Learn words without making time for another learning app.",
    body: "VOCAB explores a different kind of language learning — one that fits into the routines you already have, bringing exposure and recall into your day without asking you to build another study habit.",
    primaryCta: "See how it works",
    status: "Research-stage · Open-source core · English first, multilingual by design",
  },
  exposure: {
    heading: "You see more words than you keep.",
    word: "meticulous",
    definition: "very careful and precise",
    example: "Her meticulous notes made the review easy.",
    body: [
      "You understand words all day — while reading, working, studying, browsing, and talking.",
      "But understanding a word once is not the same as being able to bring it back later.",
    ],
  },
  meetVocab: {
    heading: "Language learning that stays out of the way.",
    body: [
      "VOCAB lives in the background of your computer.",
      "It introduces vocabulary through the environment you're already using, gives you time to move on, and brings previously encountered words back later.",
      "You don't need to keep a lesson open.",
      "You keep doing what you were already doing.",
    ],
    steps: [
      {
        title: "A word appears.",
        body: "Vocabulary enters the environment without requiring a study session.",
      },
      {
        title: "You carry on.",
        body: "No lesson needs to remain open. You keep doing what you were already doing.",
      },
      { title: "It comes back.", body: "Later, VOCAB attempts recall." },
      {
        title: "What happens next can change.",
        body: "Your feedback helps influence pacing, spacing, how much vocabulary appears, and when previously encountered words should return.",
      },
    ],
    current:
      "Background exposure · Recall prompts · Learner feedback · Adaptive pacing",
    researching:
      "Recall timing · Exposure signals · Lower-interruption feedback · Personalization",
  },
  recall: {
    heading: "Do you remember this one?",
    lead: "A moment ago, you saw meticulous.",
    question: "What did it mean?",
    answers: [
      "Very careful and precise",
      "Very energetic",
      "Difficult to understand",
      "I don't remember",
    ],
    revealHeading: "That's the gap VOCAB is interested in.",
    revealBody: [
      "Seeing a word is exposure.",
      "Being able to retrieve it later is different.",
      "What should happen between those two moments is where things become interesting.",
    ],
  },
  learning: {
    heading: "The simple loop hides difficult questions.",
    lead: [
      "Bringing a word back is easy.",
      "Knowing when, how, and whether it should return is harder.",
    ],
    questions: [
      {
        question: "Did you actually notice it?",
        answer: "A word can be visible without ever really entering your attention.",
      },
      {
        question: "When should it return?",
        answer:
          "Too soon may tell us very little. Too late may miss the useful moment entirely.",
      },
      {
        question: "How do we ask without becoming annoying?",
        answer:
          "Notifications can help, but they are easy to miss and easy to overuse.",
      },
      {
        question: "What does silence mean?",
        answer:
          "Ignoring a prompt does not necessarily mean you forgot. You might simply be busy.",
      },
      {
        question: "When is a word learned?",
        answer:
          "Recognizing a word is different from recalling it. Recalling it is different from using it precisely.",
      },
    ] satisfies ResearchQuestion[],
    close: [
      "The goal isn't to make VOCAB appear more often.",
      "It's to find the least attention needed for meaningful learning.",
    ],
    link: "Explore the research →",
  },
  vision: {
    heading: "Today, vocabulary. The larger question is language.",
    body: [
      "VOCAB starts with English vocabulary.",
      "The broader idea is whether a learning system can understand enough about language, previous learning, context, and time to decide what is worth bringing back.",
    ],
    groups: [
      {
        status: "Current",
        items: [
          "English-first vocabulary",
          "Desktop exposure",
          "Recall prompts",
          "Feedback-driven pacing",
          "Returning previously encountered words",
        ],
      },
      {
        status: "Researching",
        items: [
          "Better recall timing",
          "Exposure certainty",
          "Less dependence on notifications",
          "Individual pacing",
          "Better understanding of familiarity",
        ],
      },
      {
        status: "Exploring",
        items: [
          "Multilingual learning",
          "Richer relationships between words, meanings, usage, and context",
          "Deeper learner modeling",
          "Learning beyond isolated vocabulary",
        ],
      },
    ] satisfies StatusGroup[],
    exploringNote:
      "We are also exploring directions such as voice interaction, pronunciation feedback, scenario-based practice, and more active forms of learning. These are directions, not promises.",
    principle: [
      "More intelligence should mean less work managing your learning.",
      "Not another dashboard to maintain.",
      "Not another system to remember to open.",
    ],
    trustNote:
      "The core direction is local-first and private, with connected services such as sync treated separately where they are useful.",
  },
  audience: {
    heading: "Which feels closest to your experience?",
    options: [
      "I recognize words but struggle to use them precisely.",
      "I understand words while reading but can't recall them later.",
      "I keep forgetting vocabulary I've already encountered.",
      "I'd like to improve my language, but regular study rarely fits my day.",
      "I already have a system that works for me.",
    ],
    followupQuestion: "How do you usually learn new words?",
    followupOptions: [
      "Reading or content",
      "Language-learning apps",
      "Flashcards",
      "Classes or tutoring",
      "Work or study",
      "I don't actively study vocabulary",
    ],
    fitQuestion: "Could something like VOCAB fit into your routine?",
    fitOptions: [
      "Yes — I'd try it.",
      "Possibly — I'd want more control.",
      "Possibly — I'd need evidence that it works.",
      "Probably not.",
    ],
    controlFollowup: {
      question: "What would you want more control over?",
      options: [
        "When VOCAB appears",
        "How often",
        "Which words",
        "How recall happens",
        "Data and privacy",
        "All of the above",
        "Something else",
      ],
    },
    evidenceFollowup: {
      question: "What evidence would matter most to you?",
      options: [
        "Better retention",
        "Better recall",
        "Useful vocabulary selection",
        "Less study time",
        "Long-term improvement",
      ],
    },
    microcopy:
      "Your answers help us understand the problem we're building around. You don't need to provide your email.",
  },
  participate: {
    heading: "Want to take part?",
    body: "VOCAB is early enough that real users can still influence what it becomes.",
    paths: [
      {
        id: "alpha",
        title: "Try the alpha",
        body: "Use an unfinished version and help us learn what works, what interrupts, and what should change.",
        cta: "I'm interested in the alpha →",
        href: "/participate",
      },
      {
        id: "research",
        title: "Take part in research",
        body: "Help us understand how people learn, forget, recall, and use language.",
        cta: "Join the research →",
        href: "/participate",
      },
      {
        id: "discussion",
        title: "Discuss the product",
        body: "Have a useful perspective as a learner, educator, parent, researcher, or product builder?",
        cta: "Start a discussion →",
        href: "/participate",
      },
      {
        id: "contribute",
        title: "Contribute",
        body: "VOCAB's core is open source. Inspect it, challenge it, report issues, or help build it.",
        cta: "Explore the open-source project →",
        href: "https://github.com/msaeedsaeedi/vocab",
        external: true,
      },
    ] satisfies ParticipationPath[],
  },
  trust: {
    items: [
      {
        heading: "Built in the open.",
        body: "VOCAB's core is open source so its learning mechanics can be inspected, challenged, and improved.",
        cta: "View on GitHub →",
        href: "https://github.com/msaeedsaeedi/vocab",
        external: true,
      },
      {
        heading: "Still being figured out.",
        body: "VOCAB is a research-stage product. Some parts already work. Others are being tested. Some of the larger ideas shown here are directions we're exploring rather than features we're promising.",
      },
      {
        heading: "Learning shouldn't require unnecessary surveillance.",
        body: "As VOCAB explores signals around exposure, recall, and learning behavior, data collection should remain deliberate, understandable, and proportional to what the system actually needs.",
      },
    ] satisfies TrustItem[],
    links: [
      { label: "Explore the research →", href: "/research" },
      { label: "See the product →", href: "/product" },
      { label: "Partners →", href: "/partners" },
    ],
  },
} as const;
