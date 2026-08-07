import { ccc } from "@ckb-ccc/connector-react";

export async function resolveUserAddress(signer: ccc.Signer): Promise<string | null> {
  try {
    return await signer.getRecommendedAddress();
  } catch {
    return null;
  }
}
