import { chainDebug } from "../debugLog";

export async function throwInsufficientCkb(required: bigint, balance: bigint): Promise<never> {
  const { formatShannonsAsCkb } = await import("../territoryData");
  const msg = `Need at least ${formatShannonsAsCkb(required)} on testnet (have ${formatShannonsAsCkb(balance)})`;
  chainDebug.error("Tx", msg);
  throw new Error(msg);
}
