import { ccc } from "@ckb-ccc/connector-react";
import { resolveLockScriptByHash, sellerOnChainPayoutCapacity } from "../resolveOwnerLock";
import { chainDebug } from "../debugLog";

export async function addSellerPayoutOutput(client: ccc.Client, tx: ccc.Transaction, victimOwnerLockHash: string, territoryTxHash: string, listedShannons: bigint): Promise<bigint> {
  const sellerLock = await resolveLockScriptByHash(client, victimOwnerLockHash, territoryTxHash);
  if (!sellerLock) {
    throw new Error("Could not resolve previous owner's JoyID lock — they must have conquered this tile on-chain at least once from a JoyID wallet");
  }
  const sellerPayoutOnChain = sellerOnChainPayoutCapacity(listedShannons);
  chainDebug.step("Conquer", "seller payout output", { victimOwnerLockHash, sellerPayoutOnChain, sellerLockHash: sellerLock.hash() });
  tx.addOutput({ capacity: sellerPayoutOnChain, lock: sellerLock });
  return sellerPayoutOnChain;
}
