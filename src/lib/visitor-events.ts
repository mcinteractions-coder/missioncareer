/** Interaction and heartbeat events are activity, not page views. */
export function isPageview(event: { event_type: string | null }): boolean {
  return event.event_type === "pageview";
}