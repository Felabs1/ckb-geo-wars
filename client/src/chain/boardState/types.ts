/** A CKB lock script's identifying fields — mirrors server/src/identity/LockRef.ts. */
export interface LockRef {
  codeHash: string;
  hashType: "type" | "data" | "data1" | "data2";
  args: string;
}

export interface SettledTile {
  iso: string;
  /** Owner's lock hash (0x…, 32 bytes), or null when unclaimed. */
  ownerLockHash: string | null;
  nation: string;
  /** Price in shannons. */
  price: bigint;
}

export interface LedgerEntry {
  lockHash: string;
  /** Shannons accrued, not yet swept — always 0 until the server starts
   *  replaying a round log (a later phase). */
  balance: bigint;
}

export interface SettledBoard {
  ts: number;
  tiles: SettledTile[];
  ledger: LedgerEntry[];
}
