import { useState } from "react";
import { participateContent, type ParticipatePath } from "../../data/participate";
import IntentForm from "../forms/IntentForm";
import { track } from "../../lib/analytics";
import styles from "./ParticipatePaths.module.css";

export default function ParticipatePaths() {
  const [selectedId, setSelectedId] = useState<ParticipatePath["id"] | null>(null);
  const selected = participateContent.paths.find((path) => path.id === selectedId);

  const selectPath = (id: ParticipatePath["id"]) => {
    if (id === selectedId) return;
    setSelectedId(id);
    track("participation_intent", { type: id });
  };

  return (
    <div>
      <div className={styles.grid} aria-label="Participation paths">
        {participateContent.paths.map((path, index) => (
          <button key={path.id} className={styles.choice} type="button" aria-pressed={selectedId === path.id} data-selected={selectedId === path.id} onClick={() => selectPath(path.id)}>
            <p className={styles.index}>0{index + 1}</p>
            <h3>{path.title}</h3>
            <p>{path.body}</p>
          </button>
        ))}
      </div>

      <p className={styles.status} aria-live="polite">
        {selected ? `${selected.title} selected. ${selected.id === "contribute" ? "Contribution link available below." : "Participation form available below."}` : ""}
      </p>

      {selected?.id === "contribute" ? (
        <div className={styles.panel}>
          <>
            <p>{participateContent.context.noWaitlist}</p>
            <a href={selected.href} rel="external">{selected.cta}</a>
          </>
        </div>
      ) : selected ? (
        <div className={styles.formPanel}>
          <IntentForm intent={selected.id} title={selected.title} submitLabel={selected.cta} />
        </div>
      ) : null}
    </div>
  );
}
