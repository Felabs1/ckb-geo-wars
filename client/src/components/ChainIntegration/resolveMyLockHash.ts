import { ccc } from "@ckb-ccc/connector-react";
import { fikey } from "../../fikey/session";

/** Best-effort: match the settled board's owner column against our own lock hash. */
export async function resolveMyLockHash(client: ccc.Client): Promise<string | null> {
  const account = fikey.getAccount();
  if (!account?.address) return null;
  try {
    return (await ccc.Address.fromString(account.address, client)).script.hash();
  } catch {
    return null;
  }
}
