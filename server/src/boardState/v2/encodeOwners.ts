import type { LockRef } from "../../identity/index.js";
import type { LedgerEntry } from "../types.js";
import { LockCode } from "./LockCode.js";
import { encodeOneOwner } from "./encodeOneOwner.js";
import { lockHashKey } from "./lockHashKey.js";
import { u16le } from "./u16le.js";

export function encodeOwners(owners: LockRef[], ledger: LedgerEntry[], lockCodes: LockCode[]): number[] {
  const balanceByHash = new Map(ledger.map((e) => [lockHashKey(e.lock), e.balance]));
  const out: number[] = [...u16le(owners.length)];
  for (const o of owners) out.push(...encodeOneOwner(o, balanceByHash.get(lockHashKey(o)) ?? 0n, lockCodes));
  return out;
}
