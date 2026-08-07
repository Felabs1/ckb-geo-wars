import { BoardState, findStateCell } from "../boardState/index.js";
import { client } from "./client.js";

/** Read the currently settled board from CKB (used on server boot + by clients). */
export async function readSettledBoard(): Promise<BoardState | null> {
  const found = await findStateCell(client());
  return found?.state ?? null;
}
