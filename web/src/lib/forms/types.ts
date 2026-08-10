export type SubmissionIntent = "alpha" | "research" | "discussion" | "partner";

export type SubmissionPayload = Record<string, string>;

export class FormSubmissionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FormSubmissionError";
  }
}
