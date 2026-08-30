import type { LockRef } from "../../identity/index.js";

export function ownerIndexOf(owner: LockRef, owners: LockRef[]): number {
  const idx = owners.findIndex(
    (o) => o.codeHash.toLowerCase() === owner.codeHash.toLowerCase() && o.hashType === owner.hashType && o.args.toLowerCase() === owner.args.toLowerCase()
  );
  if (idx === -1) throw new Error(`board state v2: owner not in ledger (${owner.codeHash} ${owner.args})`);
  return idx;
}
