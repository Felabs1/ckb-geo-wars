/** The exact v1 shape, kept only so upconvertV1 has something to type-check
 *  against — v1 encoding/decoding itself lives in the parent directory. */
export interface V1Tile {
  iso: string;
  ownerLockHash: string | null;
  nation: string;
  price: bigint;
}

export interface V1BoardState {
  ts: number;
  tiles: V1Tile[];
}
