import { useState } from "react";
import { homeContent } from "../../../data/home";
import { track } from "../../../lib/analytics";
import styles from "./AudienceResearch.module.css";

type OptionGroupProps = {
  name: string;
  options: readonly string[];
  value: string | null;
  onChange: (value: string) => void;
};

function OptionGroup({ name, options, value, onChange }: OptionGroupProps) {
  return (
    <div className={styles.options}>
      {options.map((option) => (
        <label className={styles.option} key={option}>
          <input
            type="radio"
            name={name}
            value={option}
            checked={value === option}
            onChange={() => onChange(option)}
          />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
}

type QuestionProps = OptionGroupProps & {
  number: number;
  question: string;
};

function Question({ number, question, ...options }: QuestionProps) {
  return (
    <fieldset className={`${styles.question} ${number > 1 ? styles.revealed : ""}`}>
      <legend className={styles.legend}>{question}</legend>
      <p className={styles.number}>Question {number}</p>
      <OptionGroup {...options} />
    </fieldset>
  );
}

export default function AudienceResearch() {
  const content = homeContent.audience;
  const [problem, setProblem] = useState<string | null>(null);
  const [method, setMethod] = useState<string | null>(null);
  const [fit, setFit] = useState<string | null>(null);
  const [followup, setFollowup] = useState<string | null>(null);

  const slugs = {
    problem: ["recognize_not_use", "read_not_recall", "keep_forgetting", "no_study_time", "system_works"],
    method: ["reading_content", "language_apps", "flashcards", "classes_tutoring", "work_study", "not_active"],
    fit: ["yes", "need_control", "need_evidence", "no"],
    control: ["when_appears", "how_often", "which_words", "how_recall_happens", "data_privacy", "all", "other"],
    evidence: ["better_retention", "better_recall", "useful_vocabulary_selection", "less_study_time", "long_term_improvement"],
  } as const;
  const handleProblem = (value: string) => {
    setProblem(value);
    setMethod(null);
    setFit(null);
    setFollowup(null);
    const index = content.options.indexOf(value as typeof content.options[number]);
    if (index >= 0) track("research_response", { question: "problem_type", answer: slugs.problem[index] });
    try { sessionStorage.setItem("vocab:problem-type", value); } catch { /* Local prefill is optional. */ }
  };

  const handleMethod = (value: string) => {
    setMethod(value);
    setFit(null);
    setFollowup(null);
    const index = content.followupOptions.indexOf(value as typeof content.followupOptions[number]);
    if (index >= 0) track("research_response", { question: "current_method", answer: slugs.method[index] });
  };

  const handleFit = (value: string) => {
    setFit(value);
    setFollowup(null);
    const index = content.fitOptions.indexOf(value as typeof content.fitOptions[number]);
    if (index >= 0) track("research_response", { question: "routine_fit", answer: slugs.fit[index] });
  };

  const handleFollowup = (value: string) => {
    setFollowup(value);
    if (!followupContent) return;
    const options = followupContent.options as readonly string[];
    const index = options.indexOf(value);
    if (index < 0) return;
    if (fit === content.fitOptions[1]) {
      track("research_response", { question: "control_concern", answer: slugs.control[index] });
    } else {
      track("research_response", { question: "evidence_wanted", answer: slugs.evidence[index] });
    }
  };

  const followupContent = fit === content.fitOptions[1]
    ? content.controlFollowup
    : fit === content.fitOptions[2]
      ? content.evidenceFollowup
      : null;

  const completedAnswer = followupContent ? followup : fit;

  return (
    <div className={styles.root}>
      <Question
        number={1}
        question={content.heading}
        name="problem-type"
        options={content.options}
        value={problem}
        onChange={handleProblem}
      />

      {problem && (
        <Question
          number={2}
          question={content.followupQuestion}
          name="current-method"
          options={content.followupOptions}
          value={method}
          onChange={handleMethod}
        />
      )}

      {method && (
        <Question
          number={3}
          question={content.fitQuestion}
          name="routine-fit"
          options={content.fitOptions}
          value={fit}
          onChange={handleFit}
        />
      )}

      {followupContent && (
        <Question
          number={4}
          question={followupContent.question}
          name="routine-followup"
          options={followupContent.options}
          value={followup}
          onChange={handleFollowup}
        />
      )}

      <p className={styles.status} aria-live="polite">
        {completedAnswer ? `Selected: ${completedAnswer}` : ""}
      </p>
    </div>
  );
}
