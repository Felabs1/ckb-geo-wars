import { GEO_WS_URL } from "./GEO_WS_URL";

/**
 * Nudge the server awake over HTTP before opening the socket. Free PaaS tiers
 * (Render) spin a service down when idle and take ~30-60s to cold start; without
 * this the first WebSocket attempt just fails and the player sees an error.
 */
export function wakeGameServer(): void {
  const httpUrl = GEO_WS_URL.replace(/^ws/, "http");
  void fetch(`${httpUrl.replace(/\/$/, "")}/healthz`, { mode: "no-cors" }).catch(() => {});
}
