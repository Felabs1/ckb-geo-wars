import { GEO_WS_URL } from "./GEO_WS_URL";

/** The game server's HTTP origin+path — same place as the WebSocket, minus the
 *  ws scheme. `/healthz` hangs off this (see server/handleHttpRequest.ts). */
export const GEO_HTTP_URL = GEO_WS_URL.replace(/^ws/, "http").replace(/\/$/, "");
