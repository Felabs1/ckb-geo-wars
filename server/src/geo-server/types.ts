import type { LockRef } from "../identity/index.js";

export interface BoardTile {
  iso: string;
  ownerId: string;
  ownerNation: string;
  price: number;
  /** The owner's full lock, when known — resolved once at join and carried
   *  onto the tile at conquest, or carried forward from a v2 backfill. Board
   *  state v2 needs this to build a payout with no transaction scanning;
   *  undefined for anonymous players (no address given) or a v1-migrated
   *  owner (unrecoverable from a bare hash — see identity/resolveLock.ts). */
  ownerLock?: LockRef;
}

export interface ClientInfo {
  id: string;
  nation?: string;
  address?: string;
  lock?: LockRef;
}

export interface ConquestContext {
  current: BoardTile | undefined;
  prevOwnerId: string;
  prevOwnerNation: string;
  listedPrice: number;
}

export type ConquestResolution =
  | { ok: true; tile: BoardTile; prevOwnerId: string; prevOwnerNation: string; listedPrice: number }
  | { ok: false; reason: string };

export interface ParsedMessage {
  t?: string;
  iso?: string;
  nation?: string;
  address?: string;
  nations?: string[];
  /** Identifies the quote a "conquer" message is paying off — see handleQuote.ts. */
  paymentHash?: string;
}
