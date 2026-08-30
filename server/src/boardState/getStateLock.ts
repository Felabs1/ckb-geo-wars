import { ccc } from "@ckb-ccc/core";
import { SETTLE_KEY } from "../settlement/settleKey.js";

/**
 * The lock that owns the state cell: the settlement key's own secp256k1 lock.
 * This is what makes the board tamper-proof — only the settler can spend it.
 *
 * Returns null when no settlement key is configured, in which case the server
 * can still READ a board (see findStateCell) but cannot write one.
 */
export async function getStateLock(client: ccc.Client): Promise<ccc.Script | null> {
  if (!SETTLE_KEY) return null;
  const signer = new ccc.SignerCkbPrivateKey(client, SETTLE_KEY);
  return (await signer.getRecommendedAddressObj()).script;
}
