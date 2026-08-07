import { ccc } from "@ckb-ccc/core";

/** occupied = 8 (capacity) + lock(32 code_hash + 1 hash_type + args) + data. */
export function computeNeededCapacity(lock: ccc.Script, dataLength: number): bigint {
  const lockBytes = 32 + 1 + lock.args.replace(/^0x/, "").length / 2;
  const neededCkb = BigInt(8 + lockBytes + dataLength + 2);
  return ccc.fixedPointFrom(neededCkb.toString());
}
