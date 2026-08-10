import { useState } from "react";
import { participateContent, type ParticipatePath } from "../../data/participate";
import styles from "./ParticipatePaths.module.css";

export default function ParticipatePaths() {
  const [selectedId, setSelectedId] = useState<ParticipatePath["id"] | null>(null);
  const selected = participateContent.paths.find((path) => path.id === selectedId);

  return (
    <div>
      <div className={styles.grid} aria-label="Participation paths">
        {participateContent.paths.map((path, index) => (
          <button key={path.id} className={styles.choice} type="button" aria-pressed={selectedId === path.id} data-selected={selectedId === path.id} onClick={() => setSelectedId(path.id)}>
            <p className={styles.index}>0{index + 1}</p>
            <h3>{path.title}</h3>
            <p>{path.body}</p>
          </button>
        ))}
      </div>

      <div className={selected ? styles.panel : styles.status} aria-live="polite">
        {selected && (
          <>
            <p>{participateContent.context.noWaitlist}</p>
            {selected.href ? (
              <a href={selected.href} target={selected.external ? "_blank" : undefined} rel={selected.external ? "noreferrer" : undefined}>{selected.cta}</a>
            ) : (
              <strong>{selected.cta}</strong>
            )}
          </>
        )}
      </div>
    </div>
  );
}
