import { sendToPlausible } from "./adapters/plausible";
import type { AnalyticsEventMap, AnalyticsEventName } from "./events";

export function track<TName extends AnalyticsEventName>(
  name: TName,
  properties: AnalyticsEventMap[TName],
): void {
  sendToPlausible({ name, properties });
}
