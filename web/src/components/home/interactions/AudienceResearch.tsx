import { useState } from "react";
import { homeContent } from "../../../data/home";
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
  const handleProblem = (value: string) => {
    setProblem(value);
    setMethod(null);
    setFit(null);
    setFollowup(null);
  };

  const handleMethod = (value: string) => {
    setMethod(value);
    setFit(null);
    setFollowup(null);
  };

  const handleFit = (value: string) => {
    setFit(value);
    setFollowup(null);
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
          onChange={setFollowup}
        />
      )}

      <p className={styles.status} aria-live="polite">
        {completedAnswer ? `Selected: ${completedAnswer}` : ""}
      </p>
    </div>
  );
}
