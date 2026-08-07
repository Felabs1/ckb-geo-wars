import { ccc } from "@ckb-ccc/connector-react";

export async function getUserLockHash(signer: ccc.Signer): Promise<string> {
  const addr = await signer.getRecommendedAddressObj();
  return addr.script.hash();
}
