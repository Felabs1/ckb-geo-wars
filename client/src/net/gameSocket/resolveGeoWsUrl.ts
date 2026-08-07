/**
 * Where the authoritative game server lives.
 *
 * - Explicit override wins (REACT_APP_GEO_WS_URL).
 * - Served over HTTPS (deployed): use wss:// on the SAME origin under /geo-ws,
 *   so a reverse proxy (Caddy) can terminate TLS and forward to the server. A
 *   plain ws:// URL would be blocked by the browser as mixed content.
 * - Local dev over http: talk to the server directly on :8792.
 */
export function resolveGeoWsUrl(): string {
  const override = process.env.REACT_APP_GEO_WS_URL;
  if (override) return override;
  if (window.location.protocol === "https:") return `wss://${window.location.host}/geo-ws`;
  return `ws://${window.location.hostname}:8792`;
}
