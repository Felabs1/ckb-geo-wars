import { ccc } from "@ckb-ccc/core";
import { BoardState } from "../boardState/index.js";
import { board } from "./state.js";

export function backfillBoardFromChain(state: BoardState): void {
  for (const t of state.tiles) {
    if (!t.owner) continue;
    // Live "already own" comparisons use the hash; ownerLock carries the full
    // lock forward so the next settlement can still pay this owner directly.
    const ownerId = ccc.Script.from(t.owner).hash();
    board.set(t.iso, { iso: t.iso, ownerId, ownerNation: t.nation, price: Number(t.price) / 100_000_000, ownerLock: t.owner });
  }
  console.log(`[boot] loaded settled board from CKB: ${board.size} territories (settled ${new Date(state.ts).toISOString()})`);
}
