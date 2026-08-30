/**
 * CKB Geo-Wars — authoritative real-time game server.
 *
 * During a live session, conquests happen here (off-chain, instant) instead of
 * as per-move CKB L1 transactions. The server owns the CONTENDED state: which
 * player owns each territory and its current price. Everything else the client
 * shows (nation superpowers, Imperial Tribute splits, citizen yields) is derived
 * locally from the board snapshots this server broadcasts, so the game's rich
 * economy stays in the client while the authority for the shared board lives here.
 *
 * Money is out of scope for this layer: in the Fikey model, each conquest is paid
 * as a Fiber micro-payment (player -> game) via @fikey/connect, and final
 * ownership + payouts settle on CKB at session close (server-signed). This file
 * is purely the fast, authoritative game loop.
 *
 * Run: npm --prefix server run dev   (listens on :8792)
 */
import { WebSocketServer } from "ws";
import { createServer } from "node:http";
import { PORT } from "./geo-server/constants.js";
import { handleHttpRequest } from "./geo-server/handleHttpRequest.js";
import { registerSocketHandlers } from "./geo-server/registerSocketHandlers.js";
import { reapDeadConnections } from "./geo-server/reapDeadConnections.js";
import { bootstrapBoardFromChain } from "./geo-server/bootstrapBoardFromChain.js";
import { expireQuotes } from "./geo-server/quotes/index.js";

/**
 * Bounded exception (see refactor plan): this file is deliberately kept as a
 * flat module rather than converted to geo-server/index.ts. package.json's
 * start/dev scripts and DEPLOY.md's Render "Start Command" hard-code the
 * compiled path `dist/geo-server.js`; converting this file to a directory
 * would move the compiled entrypoint to `dist/geo-server/index.js` and
 * silently break those external references — including Render's dashboard
 * config, which lives outside this repo and cannot be fixed by this refactor.
 * All logic has been decomposed into ./geo-server/*.ts; this file only wires
 * the already-built pieces together in the required boot order (listen first,
 * then backfill the board asynchronously — do not reorder).
 */
const httpServer = createServer(handleHttpRequest);
const wss = new WebSocketServer({ server: httpServer });
wss.on("connection", registerSocketHandlers);

// Reap dead connections so a vanished player is dropped promptly.
setInterval(() => reapDeadConnections(wss), 15_000);

// Drop reservations abandoned by a player who quoted and never paid.
setInterval(expireQuotes, 15_000);

// Bind 0.0.0.0 so it is reachable inside a container (Render/Fly/Docker).
httpServer.listen(PORT, "0.0.0.0", () => {
  console.log(`geo-wars game server listening on :${PORT} (http health + ws)`);
});

bootstrapBoardFromChain();
