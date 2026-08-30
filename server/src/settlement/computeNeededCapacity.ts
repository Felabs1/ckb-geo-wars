import { ccc } from "@ckb-ccc/core";

/** Bytes a script occupies in a cell: 32 code_hash + 1 hash_type + args. */
function scriptBytes(script: ccc.Script): number {
  return 32 + 1 + script.args.replace(/^0x/, "").length / 2;
}

/**
 * occupied = 8 (capacity) + lock + type + data.
 *
 * The Type ID script is sized from its args (always 32 bytes), so pass a script
 * with real args — or omit it only for a cell that genuinely carries no type.
 */
export function computeNeededCapacity(lock: ccc.Script, dataLength: number, type?: ccc.Script): bigint {
  const typeBytes = type ? scriptBytes(type) : 0;
  const neededCkb = BigInt(8 + scriptBytes(lock) + typeBytes + dataLength + 2);
  return ccc.fixedPointFrom(neededCkb.toString());
}
