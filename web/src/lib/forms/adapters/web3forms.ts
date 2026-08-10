import { FormSubmissionError, type SubmissionIntent, type SubmissionPayload } from "../types";

const endpoint = "https://api.web3forms.com/submit";
const accessKey = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
export const isWeb3FormsConfigured = Boolean(accessKey);

const subjects: Record<SubmissionIntent, string> = {
  alpha: "VOCAB alpha testing interest",
  research: "VOCAB research participation interest",
  discussion: "VOCAB product discussion request",
  partner: "VOCAB partnership inquiry",
};

type Web3FormsResponse = {
  success?: boolean;
  message?: string;
};

export async function submitWithWeb3Forms(
  intent: SubmissionIntent,
  payload: SubmissionPayload,
): Promise<void> {
  if (!isWeb3FormsConfigured || !accessKey) {
    throw new FormSubmissionError("Form submission is not configured.");
  }

  const body = new FormData();
  body.append("access_key", accessKey);
  body.append("subject", subjects[intent]);
  body.append("from_name", "VOCAB Website");
  body.append("participation_intent", intent);

  for (const [name, value] of Object.entries(payload)) {
    body.append(name, value);
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 15_000);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      body,
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });

    const result = await response.json().catch(() => ({})) as Web3FormsResponse;
    if (!response.ok || result.success !== true) {
      throw new FormSubmissionError("The form provider rejected the submission.");
    }
  } catch (error) {
    if (error instanceof FormSubmissionError) throw error;
    throw new FormSubmissionError("The form could not be sent.");
  } finally {
    window.clearTimeout(timeout);
  }
}
