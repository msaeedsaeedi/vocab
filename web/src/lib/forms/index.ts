import { submitWithWeb3Forms } from "./adapters/web3forms";
export { isWeb3FormsConfigured as isFormSubmissionConfigured } from "./adapters/web3forms";
import type { SubmissionIntent, SubmissionPayload } from "./types";

export function submitParticipationForm(
  intent: SubmissionIntent,
  payload: SubmissionPayload,
): Promise<void> {
  return submitWithWeb3Forms(intent, payload);
}

export type { SubmissionIntent } from "./types";
