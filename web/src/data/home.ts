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
    body: "Vocabulary enters your routine, returns when it matters, and adapts to how you actually learn.",
    primaryCta: "See how it works",
    status: "Research-stage · Open-source core · English first",
  },
  exposure: {
    heading: "You see more words than you keep.",
    word: "meticulous",
    definition: "very careful and precise",
    example: "Her meticulous notes made the review easy.",
    body: [
      "Words pass through your day—reading, working, browsing.",
      "Understanding one in the moment is not the same as retrieving it later.",
    ],
  },
  meetVocab: {
    heading: "Language learning that stays out of the way.",
    body: [
      "VOCAB runs in the background, introducing vocabulary through your existing environment.",
    ],
    steps: [
      {
        title: "A word appears.",
        body: "Without starting a lesson.",
      },
      {
        title: "You carry on.",
        body: "No app to keep open.",
      },
      { title: "It comes back.", body: "VOCAB attempts recall later." },
      {
        title: "What happens next can change.",
        body: "Your feedback shapes what comes next.",
      },
    ],
    current: "Desktop exposure · Recall prompts · Adaptive pacing",
    researching: "Recall timing · Exposure certainty · Quieter feedback",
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
    revealHeading: "That's the gap VOCAB explores.",
    revealBody: [
      "Seeing a word is exposure.",
      "Retrieving it later is different.",
      "Between those two moments, something interesting happens.",
    ],
  },
  learning: {
    heading: "The simple loop hides difficult questions.",
    lead: ["Bringing a word back is easy. Knowing when is harder."],
    questions: [
      {
        question: "Did you actually notice it?",
        answer: "A word can be visible without entering your attention.",
      },
      {
        question: "When should it return?",
        answer:
          "Too soon tells us little. Too late misses the useful moment.",
      },
      {
        question: "What does a response tell us?",
        answer:
          "A missed prompt might mean forgetting—or being busy. These are different signals.",
      },
    ] satisfies ResearchQuestion[],
    close: ["The goal: less attention, more learning."],
    link: "Explore the research →",
  },
  vision: {
    heading: "Today, vocabulary. The larger question is language.",
    body: [
      "VOCAB starts with English vocabulary. The broader question is whether a system can learn what's worth bringing back.",
    ],
    groups: [
      {
        status: "Current",
        items: [
          "English-first vocabulary",
          "Desktop exposure",
          "Recall prompts",
          "Feedback-driven returns",
        ],
      },
      {
        status: "Researching",
        items: [
          "Better recall timing",
          "Exposure certainty",
          "Less dependence on notifications",
        ],
      },
      {
        status: "Exploring",
        items: [
          "Multilingual learning",
          "Richer word relationships",
          "Learning beyond isolated vocabulary",
        ],
      },
    ] satisfies StatusGroup[],
    exploringNote:
      "Voice, pronunciation, and active practice are directions—not promises.",
    principle: ["More intelligence should mean less work.", "Not another dashboard."],
    trustNote:
      "Local-first and private. Connected services where genuinely useful.",
  },
  audience: {
    heading: "Which feels closest to you?",
    options: [
      "I recognize words but can't use them precisely.",
      "I understand while reading but forget later.",
      "I keep forgetting vocabulary I've seen before.",
      "I want to improve, but study doesn't fit my day.",
      "I already have a system that works.",
    ],
    followupQuestion: "How do you usually learn new words?",
    followupOptions: [
      "Reading or content",
      "Apps",
      "Flashcards",
      "Classes or tutoring",
      "Work or study",
      "I don't actively study",
    ],
    fitQuestion: "Could something like VOCAB fit into your routine?",
    fitOptions: [
      "Yes—I'd try it.",
      "Possibly—I'd want control.",
      "Possibly—I'd need evidence.",
      "Probably not.",
    ],
    controlFollowup: {
      question: "Control over what?",
      options: [
        "When it appears",
        "How often",
        "Which words",
        "How recall works",
        "Data and privacy",
        "All of the above",
      ],
    },
    evidenceFollowup: {
      question: "What evidence matters most?",
      options: [
        "Better retention",
        "Better recall",
        "Useful word selection",
        "Less time",
        "Long-term results",
      ],
    },
    microcopy: "No email collected. Your answers stay anonymous.",
  },
  participate: {
    heading: "Want to take part?",
    body: "Real users can still shape what this becomes.",
    paths: [
      {
        id: "alpha",
        title: "Try the alpha",
        body: "Use an unfinished version. Tell us what works, what interrupts, what should change.",
        cta: "Try the alpha →",
        href: "/participate",
      },
      {
        id: "research",
        title: "Take part in research",
        body: "Help us understand how people learn, forget, and use language.",
        cta: "Join the research →",
        href: "/participate",
      },
      {
        id: "discussion",
        title: "Discuss the product",
        body: "Have a perspective as a learner, educator, or researcher?",
        cta: "Start a discussion →",
        href: "/participate",
      },
      {
        id: "contribute",
        title: "Contribute",
        body: "Open source. Inspect it, challenge it, help build it.",
        cta: "View on GitHub →",
        href: "https://github.com/msaeedsaeedi/vocab",
        external: true,
      },
    ] satisfies ParticipationPath[],
  },
  trust: {
    items: [
      {
        heading: "Built in the open.",
        body: "Inspect the learning mechanics. Challenge assumptions.",
        cta: "View on GitHub →",
        href: "https://github.com/msaeedsaeedi/vocab",
        external: true,
      },
      {
        heading: "Still being figured out.",
        body: "Research-stage. Some parts work; others are being tested.",
      },
      {
        heading: "No unnecessary surveillance.",
        body: "Data collection remains deliberate and proportional.",
      },
    ] satisfies TrustItem[],
    links: [
      { label: "Explore the research →", href: "/research" },
      { label: "See the product →", href: "/product" },
      { label: "Partners →", href: "/partners" },
    ],
  },
} as const;
