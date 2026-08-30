import type { LockRef } from "../../identity/index.js";
import type { LedgerEntry } from "../types.js";
import { BoardDictionaries } from "./BoardDictionaries.js";
import { sortLockCodes } from "./sortLockCodes.js";
import { sortOwners } from "./sortOwners.js";
import { sortNations } from "./sortNations.js";
import { MAX_LOCK_CODES, MAX_OWNERS, MAX_NATIONS } from "./constants.js";

/**
 * Every dictionary a board needs, built together because the owner ledger's
 * sort order depends on the lock-code dictionary already existing (each
 * owner entry sorts by its code_idx — see sortOwners.ts). Owners come from
 * the ledger, not the tiles — an owner can hold a balance with no tile at
 * all (see boardState/types.ts LedgerEntry).
 */
export function buildDictionaries(ledger: LedgerEntry[], nations: string[], protocolLock: LockRef): BoardDictionaries {
  const ownerLocks = ledger.map((e) => e.lock);
  const lockCodes = sortLockCodes([protocolLock, ...ownerLocks]);
  const owners = sortOwners(ownerLocks, lockCodes);
  const sortedNations = sortNations(nations);

  if (lockCodes.length > MAX_LOCK_CODES) throw new Error("board state v2: too many distinct lock codes");
  if (owners.length > MAX_OWNERS) throw new Error("board state v2: too many distinct owners");
  if (sortedNations.length > MAX_NATIONS) throw new Error("board state v2: too many distinct nations");

  return { lockCodes, owners, nations: sortedNations };
}
