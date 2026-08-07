/**
 * Client transport to the authoritative Geo-Wars game server (server/geo-server.ts).
 *
 * During a live session, conquests are sent here and the server broadcasts the
 * resulting board deltas to every player in real time — this is what replaces the
 * old cell-polling "sync" and the local bots. Game state (board) is authoritative
 * on the server; the client renders it and derives the display economy locally.
 *
 * Money is handled separately by Fikey (@fikey/connect): each conquest is a Fiber
 * micro-payment, and final ownership settles on CKB at close. This module is only
 * the game-state wire.
 */
export type { ServerTile, DeltaContext, GameSocketEvents, GameSocket } from "./types";
export { wakeGameServer } from "./wakeGameServer";
export { openGameSocket } from "./openGameSocket";
