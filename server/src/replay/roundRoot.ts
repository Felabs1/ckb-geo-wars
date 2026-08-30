import { ccc } from "@ckb-ccc/core";

/** blake2b256 of the encoded round log — this is what board state v2's
 *  header.round_root commits to, binding the log into the cell forever even
 *  after the witness itself scrolls out of anyone's cache. */
export function roundRoot(logBytes: Uint8Array): string {
  return ccc.hashCkb(logBytes);
}
