import { ccc } from "@ckb-ccc/connector-react";
import type { LockRef } from "../types";
import { NONE_OWNER } from "./constants";

export function tileOwnerLockHash(ownerIdx: number, owners: LockRef[]): string | null {
  const owner = ownerIdx === NONE_OWNER ? null : owners[ownerIdx] ?? null;
  return owner ? ccc.Script.from(owner).hash() : null;
}
