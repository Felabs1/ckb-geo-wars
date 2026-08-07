import { ccc } from "@ckb-ccc/connector-react";
import { lockHashHexToOwnerId } from "../territoryData";
import { cacheUserLockScript } from "../resolveOwnerLock";
import { chainDebug } from "../debugLog";

export interface BuyerIdentity {
  buyerLock: ccc.Script;
  buyerLockHashStr: string;
  buyerOwnerId: Uint8Array;
}

export async function resolveBuyerIdentity(signer: ccc.Signer): Promise<BuyerIdentity> {
  const buyerLock = (await signer.getRecommendedAddressObj()).script;
  const buyerLockHash = buyerLock.hash();
  const buyerLockHashStr = typeof buyerLockHash === "string" ? buyerLockHash : String(buyerLockHash);
  cacheUserLockScript(buyerLockHashStr, buyerLock);
  const buyerOwnerId = lockHashHexToOwnerId(buyerLockHashStr);
  chainDebug.step("Conquer", "buyer owner id", { lockHash: buyerLockHashStr, ownerIdLen: buyerOwnerId.length });
  return { buyerLock, buyerLockHashStr, buyerOwnerId };
}
