import { IncomingMessage, ServerResponse } from "node:http";
import { buildHealthzResponse } from "./buildHealthzResponse.js";

// HTTP + WebSocket share one port: PaaS hosts (Render, Fly, Railway) expose a
// single port and health-check it over plain HTTP. A WebSocket-only server would
// answer those checks with 426 Upgrade Required and be marked unhealthy.
export function handleHttpRequest(req: IncomingMessage, res: ServerResponse): void {
  if (req.url === "/healthz" || req.url === "/") {
    // CORS: the browser reads stateTypeArgs from here to locate the settled
    // board cell, and the client is served from a different origin (Vercel).
    res.writeHead(200, { "content-type": "application/json", "access-control-allow-origin": "*" });
    res.end(JSON.stringify(buildHealthzResponse()));
    return;
  }
  res.writeHead(404).end();
}
