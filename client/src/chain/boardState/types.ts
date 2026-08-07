export interface SettledTile {
  iso: string;
  /** Owner's lock hash (0x…, 32 bytes), or null when unclaimed. */
  ownerLockHash: string | null;
  nation: string;
  /** Price in shannons. */
  price: bigint;
}

export interface SettledBoard {
  ts: number;
  tiles: SettledTile[];
}
