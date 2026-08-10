export const researchContent = {
  hero: {
    heading: "Learning is easy to show. Harder to understand.",
    question: "Can language learning fit into everyday digital routines without losing the benefits of meaningful recall?",
    body: "Exposure and recall are simple to demonstrate. Deciding what they mean—and what should happen next—is not.",
    cta: "Take part in the research →",
  },
  knowing: {
    heading: "What does it mean to know a word?",
    body: "A learner may recognize a word while reading, recall its meaning without help, or use it precisely in context. These are different states. VOCAB is researching how those differences should influence what comes next.",
    close: "\"Known\" is not a very useful final state. It is a changing estimate.",
  },
  timing: {
    heading: "When should recall happen?",
    body: "Recall too early and the answer may tell us little. Recall too late and the previous exposure may have faded. The useful interval may depend on the learner, the word, earlier familiarity, and previous responses. VOCAB schedules words over time, but its timing strategy remains an active research area.",
  },
  exposure: {
    heading: "Was the word actually seen?",
    body: "A word may be visible while the learner works in another window, looks away, ignores the background, or notices it several times. Those situations should not count as equivalent exposure.",
    close: "Time on screen is not the same as attention.",
    body2: "The challenge is to estimate exposure without demanding constant interaction or turning the system into surveillance.",
  },
  interruption: {
    heading: "Feedback is useful. Interruption is expensive.",
    body: "Recall currently happens through notifications. They are direct, but they disappear, interrupt unrelated work, and can be ignored for reasons that have nothing to do with learning.",
    close: "The absence of a response is not evidence of forgetting.",
    body2: "VOCAB is researching better timing, quieter interaction surfaces, and fewer explicit prompts. The solution is not settled.",
  },
  belief: {
    heading: "What should the system believe?",
    body: "An ignored prompt could mean the learner forgot, was concentrating elsewhere, never saw it, or found the timing inappropriate. Treating these as one signal would distort future decisions. The system needs to account for uncertainty in its evidence.",
  },
  attention: {
    heading: "How much learning is worth an interruption?",
    body: "A system could increase the number of learning opportunities simply by appearing more often. That does not mean the product is getting better. VOCAB has to balance two competing outcomes: learning gained / attention demanded. A useful learning system should not maximize interaction by default. It should learn when interaction is worth the interruption.",
    no: "Not: how do we increase engagement?",
    yes: "Instead: how little attention can still create useful learning?",
  },
  evidence: {
    heading: "One learner, incomplete evidence.",
    body: "VOCAB keeps a continuing history of learning interactions. That history can become more useful over time. But it should never be confused with perfect knowledge of the learner. The model only knows what the available evidence supports.",
    quote: "The available evidence suggests this learner is likely to recall this word under these conditions.",
    correction: "not \"VOCAB knows this word is learned.\"",
  },
  testing: {
    items: [
      { title: "Recall timing", body: "How spacing should respond to previous interactions." },
      { title: "Adaptive pacing", body: "How much vocabulary should enter the learning loop over time." },
      { title: "Exposure quality", body: "How confidently we can infer that a word was actually encountered." },
      { title: "Feedback reliability", body: "How useful different learner responses are for future decisions." },
      { title: "Interruption cost", body: "How often VOCAB can interact before it begins to work against the learner's routine." },
    ],
    note: "Methods, observations, limitations, and results will be published when the evidence supports them.",
  },
  recruit: {
    heading: "Help us investigate the problem.",
    body: "We do not only need people who already believe in the idea. Useful research includes: learners who struggle with vocabulary; learners whose current system works well; people who dislike interruptions; students; professionals; educators; parents; multilingual speakers; researchers and practitioners studying learning or language.",
    note: "Negative feedback is useful. A product hypothesis becomes stronger when people have a real opportunity to challenge it.",
    cta: "Take part in research →",
  },
} as const;
