import { useEffect, useRef, useState, type ReactNode, type SyntheticEvent } from "react";
import { homeContent } from "../../data/home";
import { track } from "../../lib/analytics";
import { isFormSubmissionConfigured, submitParticipationForm, type SubmissionIntent } from "../../lib/forms";
import styles from "./IntentForm.module.css";

type Props = {
  intent: SubmissionIntent;
  title: string;
  submitLabel: string;
};

type FieldProps = {
  label: string;
  name: string;
  children?: ReactNode;
  full?: boolean;
  optional?: boolean;
};

function Field({ label, name, children, full = false, optional = false }: FieldProps) {
  return (
    <div className={`${styles.field} ${full ? styles.fieldFull : ""}`}>
      <label htmlFor={name}>
        {label} {optional && <span className={styles.optional}>(optional)</span>}
      </label>
      {children}
    </div>
  );
}

const AlphaFields = () => (
  <>
    <Field label="Platform / device" name="platform"><input id="platform" name="platform" required maxLength={120} autoComplete="off" placeholder="Windows laptop" /></Field>
    <Field label="Primary language" name="primary_language"><input id="primary_language" name="primary_language" required maxLength={120} autoComplete="language" placeholder="Your primary language" /></Field>
    <Field label="Language being learned" name="language_being_learned"><input id="language_being_learned" name="language_being_learned" required maxLength={120} autoComplete="off" placeholder="Language being learned" /></Field>
    <fieldset className={styles.fieldset}>
      <legend>Are you willing to use experimental software?</legend>
      <div className={styles.radioGroup}>
        <label className={styles.radio}><input type="radio" name="experimental_software" value="yes" required /> Yes</label>
        <label className={styles.radio}><input type="radio" name="experimental_software" value="no" /> No</label>
      </div>
    </fieldset>
    <Field label="Email" name="email" full><input id="email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" /></Field>
  </>
);

function ResearchFields() {
  const [problem, setProblem] = useState("");

  useEffect(() => {
    try {
      setProblem(sessionStorage.getItem("vocab:problem-type") ?? "");
    } catch {
      // Prefill is optional and local to this browser session.
    }
  }, []);

  return (
    <>
      <Field label="Your perspective" name="participant_role">
        <select id="participant_role" name="participant_role" required defaultValue="">
          <option value="" disabled>Select one</option>
          <option value="learner">Learner</option>
          <option value="educator">Educator</option>
          <option value="parent">Parent</option>
        </select>
      </Field>
      <Field label="Which problem do you experience?" name="problem_type">
        <select id="problem_type" name="problem_type" required value={problem} onChange={(event) => setProblem(event.target.value)}>
          <option value="" disabled>Select one</option>
          {homeContent.audience.options.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </Field>
      <Field label="Language context" name="language_context" full><input id="language_context" name="language_context" required maxLength={240} autoComplete="off" placeholder="Languages you use or are learning" /></Field>
      <fieldset className={`${styles.fieldset} ${styles.fieldFull}`}>
        <legend>Would you be open to an interview?</legend>
        <div className={styles.radioGroup}>
          <label className={styles.radio}><input type="radio" name="open_to_interview" value="yes" required /> Yes</label>
          <label className={styles.radio}><input type="radio" name="open_to_interview" value="no" /> No</label>
        </div>
      </fieldset>
      <Field label="Email" name="email" full><input id="email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" /></Field>
    </>
  );
}

const DiscussionFields = () => (
  <>
    <Field label="Your perspective" name="perspective" full>
      <select id="perspective" name="perspective" required defaultValue="">
        <option value="" disabled>Select one</option>
        {['Learner', 'Educator', 'Parent', 'Researcher', 'Language professional', 'Product builder', 'Other'].map((option) => <option key={option} value={option.toLowerCase().replaceAll(' ', '_')}>{option}</option>)}
      </select>
    </Field>
    <Field label="What would you like to discuss?" name="discussion_context" full><textarea id="discussion_context" name="discussion_context" required maxLength={800} placeholder="A short description" /></Field>
    <Field label="Email" name="email" full><input id="email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" /></Field>
  </>
);

const PartnerFields = () => (
  <>
    <Field label="Name" name="name"><input id="name" name="name" required maxLength={160} autoComplete="name" placeholder="Your name" /></Field>
    <Field label="Organization" name="organization" optional><input id="organization" name="organization" maxLength={200} autoComplete="organization" placeholder="Organization" /></Field>
    <Field label="Email" name="email" full><input id="email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" /></Field>
    <Field label="Collaboration type" name="collaboration_type" full>
      <select id="collaboration_type" name="collaboration_type" required defaultValue="">
        <option value="" disabled>Select one</option>
        <option value="research">Research</option>
        <option value="education">Education</option>
        <option value="technical">Technical</option>
        <option value="support-sponsorship">Support / sponsorship</option>
        <option value="strategic-investment">Strategic investment</option>
        <option value="other">Other</option>
      </select>
    </Field>
    <Field label="Short context" name="context" full><textarea id="context" name="context" required maxLength={1000} placeholder="What kind of collaboration do you have in mind?" /></Field>
    <Field label="Link / background" name="background_link" full optional><input id="background_link" name="background_link" type="url" maxLength={500} autoComplete="url" placeholder="https://" /></Field>
  </>
);

const fieldsByIntent: Record<SubmissionIntent, () => ReactNode> = {
  alpha: AlphaFields,
  research: ResearchFields,
  discussion: DiscussionFields,
  partner: PartnerFields,
};

export default function IntentForm({ intent, title, submitLabel }: Props) {
  const [status, setStatus] = useState<"idle" | "validation" | "loading" | "success" | "error">("idle");
  const started = useRef(false);
  const successRef = useRef<HTMLDivElement>(null);
  const Fields = fieldsByIntent[intent];
  const headingId = `${intent}-form-heading`;
  const messageId = `${intent}-form-message`;

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    if (intent === "partner") track("participation_intent", { type: "partner" });
    track("participation_form_started", {});
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    event.preventDefault();
    if (status === "loading") return;
    markStarted();

    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) {
      setStatus("success");
      return;
    }

    const payload = Object.fromEntries(
      [...data.entries()]
        .filter(([name, value]) => name !== "botcheck" && typeof value === "string")
        .map(([name, value]) => [name, String(value).trim()]),
    );

    setStatus("loading");
    try {
      await submitParticipationForm(intent, payload);
      setStatus("success");
      track("participation_form_submitted", {});
    } catch {
      setStatus("error");
    }
  };

  if (!isFormSubmissionConfigured) {
    return (
      <div className={styles.unavailable} role="status">
        <h3>Form temporarily unavailable.</h3>
        <p>This participation route is not configured yet. No information has been collected. You can still <a href="/open-source">inspect the open-source project</a>.</p>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div ref={successRef} className={styles.success} role="status" tabIndex={-1}>
        <h3>Thank you.</h3>
        <p>Your response has been sent. We’ll use it only for the participation path you chose.</p>
      </div>
    );
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      onFocusCapture={markStarted}
      onInvalidCapture={() => setStatus("validation")}
      onInputCapture={() => status === "validation" && setStatus("idle")}
      aria-busy={status === "loading"}
      aria-labelledby={headingId}
    >
      <h3 id={headingId} className={styles.heading}>{title}</h3>
      <input className={styles.honeypot} type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className={styles.fields}><Fields /></div>
      <div className={styles.actions}>
        <button className={styles.submit} type="submit" disabled={status === "loading"} aria-describedby={messageId}>
          {status === "loading" ? "Sending…" : submitLabel}
        </button>
        <p id={messageId} className={`${styles.message} ${status === "error" || status === "validation" ? styles.error : ""}`} role={status === "error" || status === "validation" ? "alert" : "status"}>
          {status === "error"
            ? "We couldn’t send this right now. Please check your connection and try again."
            : status === "validation"
              ? "Please complete the required fields and check their format."
              : status === "loading"
                ? "Sending your response…"
                : <>Only the information in this form is submitted with your identity. <a href="/privacy">Privacy details</a>.</>}
        </p>
      </div>
    </form>
  );
}
