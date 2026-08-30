import { SettledBoard } from "./types";
import { decodeSettledBoardV1 } from "./decodeSettledBoardV1";

/** v1's tile shape already matches SettledTile exactly, so this only needs
 *  to supply the empty ledger v1 never had. */
export function decodeV1AsSettledBoard(bytes: Uint8Array): SettledBoard | null {
  const v1 = decodeSettledBoardV1(bytes);
  return v1 ? { ts: v1.ts, tiles: v1.tiles, ledger: [] } : null;
}
