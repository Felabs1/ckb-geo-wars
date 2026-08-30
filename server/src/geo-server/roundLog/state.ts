import type { RoundEntry } from "../../replay/index.js";

/** Every conquest since the last settlement, in order — the live source for
 *  what settleBoard.ts replays and commits to the witness. */
export const entries: RoundEntry[] = [];
