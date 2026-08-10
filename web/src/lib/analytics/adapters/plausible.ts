import type { AnalyticsEvent } from "../events";

const domain = import.meta.env.PUBLIC_PLAUSIBLE_DOMAIN?.trim();
const endpoint = "https://plausible.io/api/event";
const isConfigured = Boolean(domain && /^[a-z0-9.-]+(?::\d+)?$/i.test(domain));

const toProperties = (properties: AnalyticsEvent["properties"]) =>
  Object.fromEntries(Object.entries(properties).map(([key, value]) => [key, String(value)]));

export function sendToPlausible(event: AnalyticsEvent): void {
  if (!isConfigured || !domain || typeof window === "undefined") return;

  const pageUrl = `${window.location.origin}${window.location.pathname}`;

  const payload = JSON.stringify({
    domain,
    name: event.name,
    url: pageUrl,
    props: toProperties(event.properties),
  });

  try {
    if (navigator.sendBeacon?.(endpoint, new Blob([payload], { type: "text/plain" }))) {
      return;
    }
  } catch {
    // Fall through to the non-blocking fetch adapter.
  }

  void fetch(endpoint, {
    method: "POST",
    body: payload,
    headers: { "Content-Type": "text/plain" },
    keepalive: true,
  }).catch(() => {
    // Analytics must never interrupt the visitor's task.
  });
}
