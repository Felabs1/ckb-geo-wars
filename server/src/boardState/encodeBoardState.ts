import { BoardState } from "./types.js";
import { STATE_MAGIC, STATE_VERSION } from "./constants.js";
import { buildDictionaries } from "./buildDictionaries.js";
import { encodeTimestamp } from "./encodeTimestamp.js";
import { encodeNations } from "./encodeNations.js";
import { encodeOwners } from "./encodeOwners.js";
import { encodeTiles } from "./encodeTiles.js";

export function encodeBoardState(state: BoardState): Uint8Array {
  const { owners, nations } = buildDictionaries(state.tiles);
  return new Uint8Array([
    ...STATE_MAGIC, STATE_VERSION,
    ...encodeTimestamp(state.ts),
    ...encodeNations(nations),
    ...encodeOwners(owners),
    ...encodeTiles(state.tiles, owners, nations),
  ]);
}
