import { useState } from "react";
import { homeContent, type ParticipationPath } from "../../../data/home";
import IntentForm from "../../forms/IntentForm";
import { track } from "../../../lib/analytics";
import styles from "./ParticipationChoice.module.css";

export default function ParticipationChoice() {
  const [selectedId, setSelectedId] = useState<ParticipationPath["id"] | null>(null);
  const paths = homeContent.participate.paths;
  const selected = paths.find((path) => path.id === selectedId);

  const selectPath = (id: ParticipationPath["id"]) => {
    if (id === selectedId) return;
    setSelectedId(id);
    track("participation_intent", { type: id });
  };

  return (
    <div>
      <div className={styles.grid} aria-label="Participation paths">
        {paths.map((path, index) => (
          <button
            key={path.id}
            className={styles.choice}
            type="button"
            aria-pressed={selectedId === path.id}
            data-selected={selectedId === path.id}
            onClick={() => selectPath(path.id)}
          >
            <p className={styles.index}>0{index + 1}</p>
            <h3>{path.title}</h3>
            <p>{path.body}</p>
          </button>
        ))}
      </div>

      {selected?.id === "contribute" ? (
        <div className={styles.action} aria-live="polite">
          <>
            <p>{selected.title}</p>
            <a
              href={selected.href}
              target={selected.external ? "_blank" : undefined}
              rel={selected.external ? "noreferrer" : undefined}
            >
              {selected.cta}
            </a>
          </>
        </div>
      ) : selected ? (
        <div className={styles.formPanel}>
          <IntentForm intent={selected.id} title={selected.title} submitLabel={selected.cta} />
        </div>
      ) : (
        <div className={styles.status} aria-live="polite" />
      )}
    </div>
  );
}
