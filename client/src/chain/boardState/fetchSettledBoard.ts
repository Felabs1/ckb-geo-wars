import { ccc } from "@ckb-ccc/connector-react";
import { SettledBoard } from "./types";
import { resolveStateTypeArgs } from "./resolveStateTypeArgs";
import { findSettledBoardByType } from "./findSettledBoardByType";
import { findLegacySettledBoard } from "./findLegacySettledBoard";

/**
 * Fetch the latest settled board from CKB, most trustworthy source first:
 * by Type ID args when they are known, else the pre-migration AlwaysSuccess
 * cell. Returns null when nothing has been settled yet.
 */
export async function fetchSettledBoard(client: ccc.Client): Promise<SettledBoard | null> {
  const typeArgs = await resolveStateTypeArgs();
  if (typeArgs) return findSettledBoardByType(client, typeArgs);
  return findLegacySettledBoard(client);
}
