import { BoardState, findStateCell } from "../boardState/index.js";
import { client, withRetry } from "../ckb/index.js";

/** Read the currently settled board from CKB (used on server boot + by clients). */
export async function readSettledBoard(): Promise<BoardState | null> {
  const found = await withRetry(() => findStateCell(client()), { attempts: 3, baseDelayMs: 1000 });
  return found?.state ?? null;
}
