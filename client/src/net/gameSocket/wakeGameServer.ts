import { GEO_HTTP_URL } from "./GEO_HTTP_URL";

/**
 * Nudge the server awake over HTTP before opening the socket. Free PaaS tiers
 * (Render) spin a service down when idle and take ~30-60s to cold start; without
 * this the first WebSocket attempt just fails and the player sees an error.
 */
export function wakeGameServer(): void {
  void fetch(`${GEO_HTTP_URL}/healthz`, { mode: "no-cors" }).catch(() => {});
}
