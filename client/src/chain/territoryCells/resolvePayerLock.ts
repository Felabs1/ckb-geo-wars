import { ccc } from "@ckb-ccc/connector-react";
import { cacheUserLockScript } from "../resolveOwnerLock";

export async function resolvePayerLock(signer: ccc.Signer): Promise<ccc.Script> {
  const payerLock = (await signer.getRecommendedAddressObj()).script;
  const payerHash = payerLock.hash();
  cacheUserLockScript(typeof payerHash === "string" ? payerHash : String(payerHash), payerLock);
  return payerLock;
}
