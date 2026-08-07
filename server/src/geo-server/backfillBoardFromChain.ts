import { BoardState } from "../boardState/index.js";
import { board } from "./state.js";

export function backfillBoardFromChain(state: BoardState): void {
  for (const t of state.tiles) {
    if (!t.ownerLockHash) continue;
    // Owner identity on-chain is a lock hash; live players are matched by it.
    board.set(t.iso, { iso: t.iso, ownerId: t.ownerLockHash, ownerNation: t.nation, price: Number(t.price) / 100_000_000 });
  }
  console.log(`[boot] loaded settled board from CKB: ${board.size} territories (settled ${new Date(state.ts).toISOString()})`);
}
