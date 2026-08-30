/** One territory's authoritative state, as the server sees it. */
export interface ServerTile {
  iso: string;
  ownerId: string;
  ownerNation: string;
  price: number;
}

export interface DeltaContext {
  buyerId: string;
  prevOwnerId: string;
  prevOwnerNation: string;
  listedPrice: number;
}

/** A server-computed price + real Fiber invoice, held for this player alone
 *  for a short window (see server/src/geo-server/quotes/). Pay it, then send
 *  `conquer` with this exact `paymentHash` — a bare conquer with no matching
 *  quote is rejected. */
export interface Quote {
  iso: string;
  priceShannons: bigint;
  invoice: string;
  paymentHash: string;
  expiresAt: number;
}

export interface GameSocketEvents {
  /** Connected to the game server. */
  open(): void;
  /** Retrying while the server cold-starts (free PaaS spin-up). */
  connecting(attempt: number, max: number): void;
  /** The server assigned/confirmed our player id (address in a Fikey session). */
  welcome(myId: string): void;
  /** Full authoritative board on join. */
  board(tiles: ServerTile[]): void;
  /** A single territory changed (someone conquered it). */
  delta(tile: ServerTile, ctx: DeltaContext): void;
  /** Live player count. */
  players(count: number): void;
  /** Our conquest was rejected (e.g. we already own it). */
  rejected(iso: string, reason: string): void;
  /** The board settled on CKB (server-signed anchor cell). */
  settled(txHash: string, url: string): void;
  /** Settlement failed (e.g. no server key configured). */
  settleError(reason: string): void;
  /** Progress note during settlement. */
  settleInfo(message: string): void;
  /** Socket-level failure (server down, dropped). */
  error(message: string): void;
}

export interface GameSocket {
  join(nation: string, address?: string, nations?: string[]): void;
  /** Ask the server to price + reserve a tile and mint a real invoice. Rejects
   *  if the server refuses (tile contested, invalid request) or times out. */
  requestQuote(iso: string, nation: string): Promise<Quote>;
  /** Claim a tile paid for under `quote.paymentHash`. */
  conquer(iso: string, nation: string, paymentHash: string): void;
  /** Request the once-per-game on-chain settlement of the final board. */
  settle(): void;
  close(): void;
}
