export const researchContent = {
  hero: {
    heading: "Learning is easy to show. Harder to understand.",
    question: "Can language learning fit into everyday digital routines without losing the benefits of meaningful recall?",
    body: "The product already creates exposure, recall, feedback, and adaptation. The research begins where those mechanisms stop being obvious.",
    cta: "Take part in the research →",
  },
  knowing: {
    heading: "What does it mean to know a word?",
    body: "Vocabulary is not simply known or unknown. A learner might: recognize a word while reading; remember its general meaning; recall it without help; understand multiple senses; pronounce it confidently; choose it naturally while speaking or writing; use it precisely in context. Those are different states. VOCAB is researching how those differences should influence what comes next. A word that is easy to recognize may still be difficult to retrieve. A word that can be retrieved may still be difficult to use precisely.",
    close: "\"Known\" is not a very useful final state. It is a changing estimate.",
  },
  timing: {
    heading: "When should recall happen?",
    body: "Forgetting is not unusual. The difficult part is deciding when another retrieval attempt becomes useful. Recall too early and the answer may tell us very little. Recall too late and much of the previous exposure may have faded. The right interval may depend on: the learner; the word; previous familiarity; past retrieval attempts; the type of exposure; the strength of earlier responses; how much interference happened in between. VOCAB currently schedules words over time, but the timing strategy remains an active research area.",
    items: ["Recall timing", "Spacing", "Learner-specific intervals", "How previous outcomes should change future recall"],
  },
  exposure: {
    heading: "Was the word actually seen?",
    body: "Exposure is one of the hardest signals in an ambient system. A word might technically be visible for several minutes while the learner: works in another window; looks away; ignores the background; notices the word only briefly; reads it several times. Those situations should not necessarily count as equivalent exposure.",
    close: "Time on screen is not the same as attention.",
    body2: "VOCAB is exploring what combination of signals can estimate exposure without demanding constant interaction from the learner. The challenge is to improve certainty without turning the system into surveillance.",
    items: ["Exposure estimation", "Attention proxies", "Signal confidence", "Privacy-preserving measurement"],
  },
  interruption: {
    heading: "Feedback is useful. Interruption is expensive.",
    body: "Today, recall can happen through notifications. That gives VOCAB a direct opportunity to ask the learner what they remember. But notifications have weaknesses. They disappear. They interrupt unrelated work. They can be ignored for reasons that have nothing to do with learning. And frequent prompts can make an ambient system feel like another demanding app.",
    close: "The absence of a response is not evidence of forgetting.",
    body2: "VOCAB is researching how to collect stronger learning signals while asking for less attention. That could mean better timing, different interaction surfaces, or fewer explicit prompts. The solution is not settled.",
  },
  belief: {
    heading: "What should the system believe?",
    body: "Every interaction contains uncertainty. Imagine that a learner ignores a recall prompt. Possible explanations include: they forgot the word; they were concentrating on something else; they never saw the notification; they already knew the word and did not bother responding; the timing was inappropriate; they no longer wanted to interact. Treating all of these as the same signal would make personalization worse. VOCAB therefore needs to reason not only about learner knowledge, but also about confidence in the evidence used to estimate that knowledge. That is one of the deeper problems behind the product.",
  },
  attention: {
    heading: "How much learning is worth an interruption?",
    body: "A system could increase the number of learning opportunities simply by appearing more often. That does not mean the product is getting better. VOCAB has to balance two competing outcomes: learning gained / attention demanded. A useful learning system should not maximize interaction by default. It should learn when interaction is worth the interruption.",
    no: "How do we increase engagement? → NO",
    yes: "How little attention can the product ask for while still creating useful learning? → YES",
  },
  selection: {
    heading: "What should appear next?",
    body: "Timing is only one decision. The system also needs to choose what is worth showing. Today, the vocabulary source is still early. Longer term, word selection could potentially consider: learner familiarity; previous recall history; usefulness; difficulty; semantic relationships; context; related words and meanings; the language the learner already knows. But richer selection depends on better models of both language and the learner.",
    groups: [
      { status: "Current", items: ["English-first vocabulary source"] },
      { status: "Researching", items: ["Better use of learner history", "Improved word selection", "Familiarity estimation"] },
      { status: "Exploring", items: ["Richer semantic relationships", "Multilingual relationships", "Context-aware selection", "A broader language graph"] },
    ],
  },
  evidence: {
    heading: "One learner, incomplete evidence.",
    body: "VOCAB keeps a continuing history of learning interactions. That history can become more useful over time. But it should never be confused with perfect knowledge of the learner. The model only knows what the available evidence supports.",
    quote: "The available evidence suggests this learner is likely to recall this word under these conditions.",
    correction: "not \"VOCAB knows this word is learned.\"",
  },
  broader: {
    heading: "Some questions are larger than vocabulary.",
    body: "VOCAB also sits inside a broader change in how people interact with language. We increasingly read, skim, search, autocomplete, summarize, and consume language through digital systems. At the same time, some forms of active retrieval and expression may happen less frequently.",
    questions: ["Does increased language consumption translate into usable vocabulary?", "Where does recognition stop and retrieval begin?", "How does generated language change the amount of language people produce themselves?", "Can learning fit into digital routines without adding another deliberate habit?"],
    note: "These are hypotheses and research questions. They should not be read as established conclusions.",
  },
  testing: {
    items: [
      { title: "Recall timing", body: "How spacing should respond to previous interactions." },
      { title: "Adaptive pacing", body: "How much vocabulary should enter the learning loop over time." },
      { title: "Exposure quality", body: "How confidently we can infer that a word was actually encountered." },
      { title: "Feedback reliability", body: "How useful different learner responses are for future decisions." },
      { title: "Interruption cost", body: "How often VOCAB can interact before it begins to work against the learner's routine." },
    ],
    note: "As experiments become more mature, this page can publish methods, observations, limitations, and results. No result should be presented as established until the evidence supports it.",
  },
  visible: {
    heading: "What we learn should be visible.",
    body: "VOCAB's core is open source. Over time, we also want the reasoning behind important learning decisions to be understandable rather than hidden behind phrases like \"AI-powered personalization.\" Research notes, experiments, assumptions, and limitations should become part of the public project where practical.",
    cta: "Explore the open-source project →",
  },
  recruit: {
    heading: "Help us investigate the problem.",
    body: "We do not only need people who already believe in the idea. Useful research includes: learners who struggle with vocabulary; learners whose current system works well; people who dislike interruptions; students; professionals; educators; parents; multilingual speakers; researchers and practitioners studying learning or language.",
    note: "Negative feedback is useful. A product hypothesis becomes stronger when people have a real opportunity to challenge it.",
    cta: "Take part in research →",
  },
} as const;
