import { ccc } from "@ckb-ccc/core";

export interface StateTile {
  iso: string;
  /** Owner's lock hash (0x…, 32 bytes), or null when unclaimed. */
  ownerLockHash: string | null;
  nation: string;
  /** Price in shannons. */
  price: bigint;
}

export interface BoardState {
  ts: number;
  tiles: StateTile[];
}

export interface FoundStateCell {
  outPoint: ccc.OutPoint;
  capacity: bigint;
  state: BoardState;
}
