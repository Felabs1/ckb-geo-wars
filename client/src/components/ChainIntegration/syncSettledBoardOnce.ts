import { ccc } from "@ckb-ccc/connector-react";
import type { SettledTile } from "../../chain/boardState";
import { fetchSettledBoard } from "../../chain/boardState";
import { chainDebug } from "../../chain";
import { resolveMyLockHash } from "./resolveMyLockHash";

type ApplySettledBoardFn = (tiles: SettledTile[], myLockHash: string | null) => void;

/**
 * Bounded exception (see refactor plan): try/catch around a multi-await async
 * flow that must re-check the `isCancelled` guard after every await (the
 * effect can unmount mid-fetch) — splitting the try apart risks losing a
 * cancellation check between steps and applying a stale board post-unmount.
 */
// eslint-disable-next-line max-lines-per-function -- documented bounded exception above
export async function syncSettledBoardOnce(client: ccc.Client, applySettledBoard: ApplySettledBoardFn, isCancelled: () => boolean): Promise<void> {
  try {
    const settled = await fetchSettledBoard(client);
    if (isCancelled() || !settled) {
      chainDebug.step("Settled", settled ? "cancelled" : "no settled board on chain yet");
      return;
    }
    const myLockHash = await resolveMyLockHash(client);
    if (isCancelled()) return;
    chainDebug.step("Settled", `applying ${settled.tiles.length} settled tiles`, { settledAt: new Date(settled.ts).toISOString() });
    applySettledBoard(settled.tiles, myLockHash);
  } catch (err) {
    chainDebug.error("Settled", "failed to read settled board", err);
  }
}
