import { WebSocket } from "ws";
import { BoardTile, ClientInfo } from "./types.js";

/** The authoritative per-territory state. Unclaimed territories are absent from
 *  the board map and implicitly sit at BASE_PRICE / "Unclaimed". */
export const board = new Map<string, BoardTile>();
export const clients = new Map<WebSocket, ClientInfo>();
export const alive = new WeakMap<WebSocket, boolean>();

// Settlement rewrites the on-chain territory owners once per game. Guard against
// double-settle. nationNames (from clients) maps nation name -> on-chain id.
export let settlement: { txHash: string } | null = null;
export let settling = false;
export let nationNames: string[] = [];

export function setSettlement(v: { txHash: string } | null): void {
  settlement = v;
}
export function setSettling(v: boolean): void {
  settling = v;
}
export function setNationNames(v: string[]): void {
  nationNames = v;
}
