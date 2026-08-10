import { useEffect, useRef, useState } from "react";
import { homeContent } from "../../../data/home";
import styles from "./RecallDemo.module.css";

type RecallResult = "correct" | "incorrect" | "unsure";

const feedback: Record<RecallResult, string> = {
  correct: "You remembered it.",
  incorrect: "Not this time.",
  unsure: "That's useful too.",
};

const resultForAnswer = (index: number): RecallResult => {
  if (index === 0) return "correct";
  if (index === 3) return "unsure";
  return "incorrect";
};

export default function RecallDemo() {
  const content = homeContent.recall;
  const cardRef = useRef<HTMLDivElement>(null);
  const [hasReturned, setHasReturned] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const returnWord = () => {
      try {
        if (!sessionStorage.getItem("vocab:homepage-exposure")) {
          sessionStorage.setItem("vocab:homepage-exposure", String(Date.now()));
        }
      } catch {
        // Storage is an enhancement; recall remains available without it.
      }

      setHasReturned(true);
    };

    if (!("IntersectionObserver" in window)) {
      returnWord();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          returnWord();
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  const result =
    selectedAnswer === null ? null : resultForAnswer(selectedAnswer);

  return (
    <div className={styles.root}>
      <div
        ref={cardRef}
        className={`${styles.card} ${hasReturned ? styles.returning : ""}`}
        aria-label="Recall interaction"
      >
        <p className={styles.word}>meticulous</p>
        <p className={styles.question}>{content.question}</p>
        <div className={styles.answers} role="group" aria-label="Recall answers">
          {content.answers.map((answer, index) => {
            const answerResult = resultForAnswer(index);
            const isSelected = selectedAnswer === index;

            return (
              <button
                key={answer}
                className={styles.answer}
                type="button"
                aria-pressed={isSelected}
                data-selected={isSelected}
                data-result={answerResult}
                onClick={() => setSelectedAnswer(index)}
              >
                {answer}
              </button>
            );
          })}
        </div>
        <p className={styles.feedback} data-result={result ?? undefined} aria-live="polite">
          {result ? feedback[result] : ""}
        </p>
      </div>

      {result && (
        <div className={styles.reveal}>
          <p className={styles.revealHeading}>{content.revealHeading}</p>
          <div className={styles.revealBody}>
            {content.revealBody.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      )}
    </div>
  );
}
