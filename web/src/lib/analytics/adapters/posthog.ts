import type { AnalyticsEvent } from "../events";

declare global {
  interface Window {
    posthog?: {
      capture: (eventName: string, properties?: Record<string, unknown>) => void;
    };
  }
}

const isConfigured = Boolean(import.meta.env.PUBLIC_POSTHOG_PROJECT_TOKEN?.trim());

export function sendToPostHog(event: AnalyticsEvent): void {
  if (!isConfigured || typeof window === "undefined") return;

  window.posthog?.capture(event.name, event.properties);
}
