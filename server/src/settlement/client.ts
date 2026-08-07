import { ccc } from "@ckb-ccc/core";
import { CKB_RPC_URL } from "./config.js";

export function client(): ccc.Client {
  return new ccc.ClientPublicTestnet({ url: CKB_RPC_URL });
}
