import { sendToPostHog } from "./adapters/posthog";
import type { AnalyticsEventMap, AnalyticsEventName } from "./events";

export function track<TName extends AnalyticsEventName>(
  name: TName,
  properties: AnalyticsEventMap[TName],
): void {
  sendToPostHog({ name, properties });
}
